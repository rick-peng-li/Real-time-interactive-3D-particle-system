<script setup>
import { onMounted, onUnmounted, ref, shallowRef, computed } from 'vue';
import * as THREE from 'three';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import {
  createPlaceholderTexture,
  computeTransitionOffset,
  computeHaloScale,
  extractImageUrlsFromDoc,
  initThreeSetup,
  createParticles as populateParticles,
  addPhotoToScene as addPhotoUtil,
  computeGestureFlags,
  randomTransitionParams,
  showToast,
  DEFAULT_PHOTOS,
  EMOJIS,
  SHAPE_TYPES,
} from '../utils/utils';

// --- Configuration & State ---
const container = ref(null);
const videoElement = ref(null);
const cameraError = ref(false);
const sceneLoading = ref(true);
const visionLoading = ref(true);
const loading = computed(() => sceneLoading.value || (visionLoading.value && !cameraError.value));
const activePhotos = shallowRef([]); // Stores 3D photo objects in the scene
const isFullscreen = ref(false);
const showDocModal = ref(false);
const docContent = ref('');
const docFileInput = ref(null);
const isHandClosedRef = ref(true);
const isHandOpenRef = ref(false);
const isPinchingRef = ref(false);
const gestureStatus = computed(() => isPinchingRef.value ? '捏合' : (isHandClosedRef.value ? '握拳' : (isHandOpenRef.value ? '张手' : '中性')));
const particleStatus = computed(() => {
  if (isPinchingRef.value) return '粒子扩散（捏合）';
  if (isHandClosedRef.value) return '圣诞树聚合';
  if (isHandOpenRef.value) return '粒子扩散';
  return '圣诞树聚合';
});

// Three.js Core
let scene, camera, renderer, controls;

// Logic State
let handLandmarker = null;
let lastVideoTime = -1;
let animationFrameId = null;
let isHandClosed = true; // internal cache for animate
let isHandOpen = false;
let isPinching = false;
let rotationSpeed = 0.002;
let particleSystemGroup = new THREE.Group();
let webcamStream = null;
let visionFrameId = null;
let predictionLoopStarted = false;

// Interaction State
let zoomedPhoto = null; // Currently zoomed photo object

// Constants
const PARTICLE_COUNT = 2000;
const TREE_HEIGHT = 70;
const TREE_RADIUS = 25;
const SCATTER_RADIUS = 60;

// Particle Data
const particleData = []; 

async function initVision() {
  visionLoading.value = true;
  cameraError.value = false;
  try {
    const vision = await FilesetResolver.forVisionTasks(
      "https://unpkg.com/@mediapipe/tasks-vision@0.10.0/wasm"
    );
    handLandmarker = await HandLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
        delegate: "GPU"
      },
      runningMode: "VIDEO",
      numHands: 1
    });
    await startWebcam();
    visionLoading.value = false;
  } catch (e) {
    cameraError.value = true;
    visionLoading.value = false;
  }
}

async function startWebcam() {
  cameraError.value = false;
  visionLoading.value = true;

  if (webcamStream) {
    webcamStream.getTracks().forEach(t => t.stop());
    webcamStream = null;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    const el = videoElement.value;
    if (!el) {
      stream.getTracks().forEach(t => t.stop());
      visionLoading.value = false;
      return;
    }
    webcamStream = stream;
    el.srcObject = stream;
    el.play?.().catch(() => {});

    await new Promise((resolve) => {
      if (el.readyState >= 2) {
        resolve();
        return;
      }
      const timer = setTimeout(resolve, 2000);
      el.addEventListener(
        "loadeddata",
        () => {
          clearTimeout(timer);
          resolve();
        },
        { once: true }
      );
    });
    if (!predictionLoopStarted) {
      predictionLoopStarted = true;
      predictWebcam();
    }
    visionLoading.value = false;
  } catch (e) {
    cameraError.value = true;
    visionLoading.value = false;
  }
}

async function predictWebcam() {
  if (videoElement.value && handLandmarker) {
    let startTimeMs = performance.now();
    if (videoElement.value.currentTime !== lastVideoTime) {
      lastVideoTime = videoElement.value.currentTime;
      const results = handLandmarker.detectForVideo(videoElement.value, startTimeMs);
      handleGestures(results);
    }
  }
  visionFrameId = requestAnimationFrame(predictWebcam);
}

function handleGestures(results) {
  if (results.landmarks && results.landmarks.length > 0) {
    const landmarks = results.landmarks[0];
    const flags = computeGestureFlags(landmarks, isPinching);
    // update reactive states first
    isPinchingRef.value = flags.isPinching;
    isHandClosedRef.value = flags.isHandClosed;
    isHandOpenRef.value = flags.isHandOpen;
    // update internal cache for animate
    isPinching = flags.isPinching;
    isHandClosed = flags.isHandClosed;
    isHandOpen = flags.isHandOpen;
    // then fire transitions based on updated state
    if (flags.pinchStart) handlePinchStart();
    if (flags.pinchEnd) handlePinchEnd();
  } else {
    isHandClosedRef.value = true;
    isHandOpenRef.value = false;
    isPinchingRef.value = false;
    isHandClosed = true;
    isHandOpen = false;
    isPinching = false;
    if (isPinching) {
      handlePinchEnd();
    }
  }
}

function handlePinchStart() {
  if (isHandClosedRef.value) return;
  // Logic: Grab a photo and zoom it
  if (activePhotos.value.length > 0) {
    // Find a photo to zoom. Ideally the one "closest" to interaction, but random is fine for now.
    // Or cycle through them.
    if (!zoomedPhoto) {
      // Pick random photo
      const photo = activePhotos.value[Math.floor(Math.random() * activePhotos.value.length)];
      zoomedPhoto = photo;
      if (!zoomedPhoto.transitionParams) zoomedPhoto.transitionParams = randomTransitionParams();
      if (zoomedPhoto.transitionType === undefined || zoomedPhoto.transitionType === null) {
        zoomedPhoto.transitionType = 1 + Math.floor(Math.random() * 6);
      }
      zoomedPhoto.transitionDuration = zoomedPhoto.transitionDuration || zoomedPhoto.transitionParams?.duration || 1.0;
      
      // Store original state
      zoomedPhoto.originalPos = photo.mesh.position.clone();
      
      // Calculate Target Position: Directly in front of camera
      const distance = 40; // Increased distance to avoid clipping and allow context
      const vector = new THREE.Vector3(0, 0, -distance);
      vector.applyQuaternion(camera.quaternion);
      vector.add(camera.position);
      
      zoomedPhoto.targetPos = vector;
      // Also store target Quaternion (align with camera)
      zoomedPhoto.targetQuat = camera.quaternion.clone();
      
      // Calculate Target Scale to fill ~70% of screen height
      // vFOV = 75 degrees
      const vFOV = camera.fov * Math.PI / 180;
      const visibleHeight = 2 * distance * Math.tan(vFOV / 2);
      const visibleWidth = visibleHeight * camera.aspect;
      const targetHeight = visibleHeight * 0.7;
      const targetWidth = visibleWidth * 0.7;
      const baseH = zoomedPhoto.baseHeight || 5;
      const baseW = zoomedPhoto.baseWidth || 5;
      const scale = Math.min(targetHeight / baseH, targetWidth / baseW);
      
      zoomedPhoto.targetScale = scale;
      zoomedPhoto.zoomStartTime = Date.now(); // Mark start time for transition effects

      // Bring to front
      zoomedPhoto.mesh.renderOrder = 9999;
      zoomedPhoto.mesh.material.depthTest = false;
      if (zoomedPhoto.halo) {
          zoomedPhoto.halo.renderOrder = 9998;
          zoomedPhoto.halo.material.depthTest = false;
          zoomedPhoto.halo.material.opacity = 0.8; // Make visible
      }
    }
  }
}

function handlePinchEnd() {
  // Logic: Restore zoomed photo
  if (zoomedPhoto) {
    // Reset render order
    zoomedPhoto.mesh.renderOrder = 0;
    zoomedPhoto.mesh.material.depthTest = true;
    if (zoomedPhoto.halo) {
        zoomedPhoto.halo.renderOrder = 0;
        zoomedPhoto.halo.material.depthTest = true;
        zoomedPhoto.halo.material.opacity = 0.0; // Hide
    }

    // Restore target to original tree position
    zoomedPhoto.targetPos = zoomedPhoto.treePos.clone(); // We stored treePos on creation
    zoomedPhoto.targetScale = 0.4; // Restore to small size
    zoomedPhoto.targetQuat = null; // Stop enforcing specific rotation
    zoomedPhoto = null;
  }
}

function initThree() {
  const setup = initThreeSetup(container.value, TREE_HEIGHT);
  scene = setup.scene;
  camera = setup.camera;
  renderer = setup.renderer;
  controls = setup.controls;
  particleSystemGroup = setup.group;
  createParticles();
  addDefaultPhotos();
  animate();
  window.addEventListener('resize', onWindowResize);
  sceneLoading.value = false;
}

function createParticles() {
  populateParticles(particleSystemGroup, particleData, PARTICLE_COUNT, TREE_HEIGHT, TREE_RADIUS, SCATTER_RADIUS, EMOJIS, SHAPE_TYPES);
}

function addDefaultPhotos() {
  DEFAULT_PHOTOS.forEach(data => {
    addPhotoUtil(createPlaceholderTexture(data.color, data.text), TREE_HEIGHT, TREE_RADIUS, SCATTER_RADIUS, particleSystemGroup, activePhotos.value);
  });
}

function addPhotoToScene(texture) {
  addPhotoUtil(texture, TREE_HEIGHT, TREE_RADIUS, SCATTER_RADIUS, particleSystemGroup, activePhotos.value);
}

function animate() {
  animationFrameId = requestAnimationFrame(animate);
  const time = Date.now() * 0.001;

  // 1. Update Particle Targets
  if (isHandClosedRef.value && !isPinchingRef.value) {
    // Form Tree
    particleData.forEach(p => p.target = p.treePos);
    // Smooth Rotation
    particleSystemGroup.rotation.y += 0.005;
  } else if (isHandOpenRef.value && !isPinchingRef.value) {
    // Scatter
    particleData.forEach(p => p.target = p.scatterPos);
    // Fast Rotation
    particleSystemGroup.rotation.y += rotationSpeed * 5; 
  } else if (isPinchingRef.value) {
     // If Pinching, keep particles scattered
     particleData.forEach(p => p.target = p.scatterPos);
  }

  // 2. Move Particles
  particleData.forEach(p => {
    p.mesh.position.lerp(p.target, 0.05);
    if ((isHandOpenRef.value && !isHandClosedRef.value) || isPinchingRef.value) {
       p.mesh.position.y += Math.sin(time + p.mesh.position.x) * 0.02;
    }
    
    // Rotate Shapes continuously
    if (p.isShape) {
        p.mesh.rotation.x += 0.01;
        p.mesh.rotation.y += 0.01;
    }
    // Sprites automatically face camera, no need to rotate manually
  });
  
  // 3. Update Photos
  // Calculate camera position in local space of the group to ensure correct lookAt behavior
  particleSystemGroup.updateMatrixWorld(); 
  const localCameraPos = camera.position.clone();
  particleSystemGroup.worldToLocal(localCameraPos);

  activePhotos.value.forEach((photoObj) => {
    // If this is the zoomed photo, force its target to be center of screen (relative to camera)
    if (photoObj === zoomedPhoto) {
        const distance = 40;
        const vector = new THREE.Vector3(0, 0, -distance);
        vector.applyQuaternion(camera.quaternion);
        vector.add(camera.position);
        
        // --- Transition Effects ---
        const elapsed = (Date.now() - photoObj.zoomStartTime) / 1000;
        const duration = photoObj.transitionDuration || 1.0;
        const t = Math.min(elapsed / duration, 1.0);
        const off = computeTransitionOffset(photoObj.transitionType, t, photoObj.mesh.id, photoObj.transitionParams || {});
        const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
        const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
        const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
        vector.addScaledVector(right, off.x);
        vector.addScaledVector(up, off.y);
        vector.addScaledVector(forward, off.z);

        // Convert World Space position to Local Space of the group
        // This fixes the rotation issue where the photo would drift if the tree rotates
        particleSystemGroup.worldToLocal(vector);
        
        photoObj.targetPos.copy(vector);
        photoObj.targetQuat.copy(camera.quaternion);
    }
    else {
      // Non-zoomed photos follow hand state like particles
      if (isHandOpenRef.value || isPinchingRef.value) {
        photoObj.targetPos.copy(photoObj.scatterPos);
      } else {
        photoObj.targetPos.copy(photoObj.treePos);
      }
    }

    // Lerp Position
    const posLerp = photoObj === zoomedPhoto ? 0.12 : 0.05;
    photoObj.mesh.position.lerp(photoObj.targetPos, posLerp);
    
    // Lerp Scale
    const currentScale = photoObj.mesh.scale.x;
    let targetScale = photoObj.targetScale || 1.0;
    if (photoObj === zoomedPhoto && photoObj.transitionParams) {
      const elapsed = (Date.now() - photoObj.zoomStartTime) / 1000;
      const duration = photoObj.transitionDuration || 1.0;
      const t = Math.min(elapsed / duration, 1.0);
      const overshoot = photoObj.transitionParams.scaleOvershoot || 0;
      const oscFreq = photoObj.transitionParams.oscFreq || 0;
      targetScale = targetScale * (1 + overshoot * (1 - t) * Math.sin(t * Math.PI * oscFreq));
    }
    const scaleLerp = photoObj === zoomedPhoto ? 0.12 : 0.05;
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, scaleLerp);
    photoObj.mesh.scale.set(newScale, newScale, newScale);

    // Rotation / Orientation
    if (photoObj.targetQuat) {
        // If we have a target quaternion (Zoomed), slerp towards it
        // Note: photoObj is in particleSystemGroup, which might be rotating.
        // We want the photo to appear "flat" to the camera.
        // The camera's quaternion is in World Space.
        // We need to convert that World Space quaternion to Local Space for the mesh.
        
        // World Quaternion needed = photoObj.targetQuat (which is camera.quaternion)
        // Mesh World Quat = Parent World Quat * Mesh Local Quat
        // => Mesh Local Quat = (Parent World Quat)^-1 * World Quaternion needed
        
        const parentWorldQuat = new THREE.Quaternion();
        particleSystemGroup.getWorldQuaternion(parentWorldQuat);
        
        const targetLocalQuat = parentWorldQuat.clone().invert().multiply(photoObj.targetQuat);
        if (photoObj === zoomedPhoto && photoObj.transitionParams) {
          const elapsed = (Date.now() - photoObj.zoomStartTime) / 1000;
          const duration = photoObj.transitionDuration || 1.0;
          const t = Math.min(elapsed / duration, 1.0);
          const k = (1 - t);
          const euler = new THREE.Euler(
            (photoObj.transitionParams.tiltX || 0) * k,
            (photoObj.transitionParams.tiltY || 0) * k,
            (photoObj.transitionParams.roll || 0) * k
          );
          const q = new THREE.Quaternion().setFromEuler(euler);
          targetLocalQuat.multiply(q);
        }
        
        photoObj.mesh.quaternion.slerp(targetLocalQuat, 0.1);
    } else {
        // Default Behavior (Tree Mode): Billboard to Camera
        // But we want a smooth transition back to billboard mode.
        // lookAt is instantaneous. We should probably use a target quaternion here too.
        // For simplicity, let's just stick to lookAt for normal mode, 
        // but maybe we can just let it snap back once zoom ends? 
        // Or better: manually calculate the "lookAt" quaternion and slerp to it.
        
        const dummy = new THREE.Object3D();
        dummy.position.copy(photoObj.mesh.position);
        dummy.lookAt(localCameraPos);
        photoObj.mesh.quaternion.slerp(dummy.quaternion, 0.1);
    }

    // Halo effect
    if (photoObj.halo) {
      const scale = computeHaloScale(time);
      photoObj.halo.scale.set(scale, scale, 1);
    }
    if (photoObj === zoomedPhoto && photoObj.mesh.material && 'opacity' in photoObj.mesh.material) {
      const elapsed = (Date.now() - photoObj.zoomStartTime) / 1000;
      const duration = photoObj.transitionDuration || 1.0;
      const t = Math.min(elapsed / duration, 1.0);
      photoObj.mesh.material.opacity = THREE.MathUtils.lerp(photoObj.mesh.material.opacity ?? 1, 0.25 + t * 0.75, 0.2);
    }
    // Bobbing when scattered (similar to particles)
    if ((isHandOpenRef.value || isPinchingRef.value) && photoObj !== zoomedPhoto) {
      photoObj.mesh.position.y += Math.sin(time + photoObj.mesh.position.x) * 0.02;
    }
  });

  controls.update();
  renderer.render(scene, camera);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function handleFileUpload(event) {
  const files = event.target.files;
  if (!files || files.length === 0) {
    console.log("No files selected");
    return;
  }
  
  console.log(`Processing ${files.length} files...`);

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const loader = new THREE.TextureLoader();
      loader.load(
        dataUrl,
        (texture) => {
          console.log("Texture loaded successfully");
          texture.colorSpace = THREE.SRGBColorSpace;
          addPhotoUtil(texture, TREE_HEIGHT, TREE_RADIUS, SCATTER_RADIUS, particleSystemGroup, activePhotos.value);
          // showToast('success', '图片上传成功');
        },undefined,
        (err) => {
          console.error("Error loading texture:", err);
        }
      );
    };
    reader.readAsDataURL(file);
  }
}

function openDocModal() {
  showDocModal.value = true;
  docContent.value = '';
}

function closeDocModal() {
  showDocModal.value = false;
}

function openDocFilePicker() {
  if (docFileInput.value) {
    docFileInput.value.value = '';
    docFileInput.value.click();
  }
}

function onDocFileSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const text = ev.target.result;
    docContent.value = typeof text === 'string' ? text : '';
  };
  reader.readAsText(file, 'utf-8');
}

function processDocImport() {
  if (!docContent.value.trim()) return;
  
  let urls = extractImageUrlsFromDoc(docContent.value);

  if (urls.length > 0) {
    console.log(`Importing ${urls.length} images...`);
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    
    urls.forEach(url => {
      loader.load(url, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        addPhotoToScene(texture);
        // showToast('success', '图片导入成功');
      }, undefined, (err) => {
        console.error("Failed to load image:", url, err);
        showToast('error', '图片加载失败');
      });
    });
    showDocModal.value = false;
  } else {
    showToast('error', '未找到有效的图片链接，请检查 TXT/JSON 格式');
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
    isFullscreen.value = true;
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
      isFullscreen.value = false;
    }
  }
}

// Lifecycle
onMounted(() => {
  initThree();
  initVision();
});

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId);
  if (visionFrameId) cancelAnimationFrame(visionFrameId);
  visionFrameId = null;
  predictionLoopStarted = false;
  window.removeEventListener('resize', onWindowResize);
  const el = videoElement.value;
  if (webcamStream) {
    webcamStream.getTracks().forEach(t => t.stop());
    webcamStream = null;
  }
  if (el) el.srcObject = null;
});

</script>

<template>
  <div class="relative w-full h-full bg-black overflow-hidden">
    <!-- 3D Container -->
    <div ref="container" class="absolute inset-0 z-0"></div>

    <!-- Webcam (Hidden/Debug) -->
    <video ref="videoElement" class="absolute bottom-0 right-0 w-32 h-auto opacity-50 z-50 pointer-events-none m-4" autoplay playsinline muted style="transform: scaleX(-1);"></video>

    <!-- UI Overlay -->
    <div class="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 z-10">
      
      <!-- Header -->
      <div class="grid grid-cols-3 items-start">
        <div class="bg-black/30 backdrop-blur-md p-4 rounded-xl border border-white/10 text-white">
          <h1 class="text-2xl font-bold bg-gradient-to-r from-red-500 to-green-500 bg-clip-text text-transparent">🎄 圣诞粒子交互系统</h1>
          <p class="text-sm text-gray-300 mt-1">沉浸式圣诞粒子交互体验</p>
          <div class="mt-2 text-xs space-y-1 text-gray-400">
            <p>✊ 握拳：聚合圣诞树</p>
            <p>🖐 张手：粒子扩散旋转</p>
            <p>👌 捏合：放大查看照片</p>
          </div>
        </div>

        <div class="flex items-center justify-center">
          <div class="px-4 py-3 bg-black/30 backdrop-blur-md rounded-xl border border-white/10 text-white text-center">
            <div class="text-sm">
              <span class="text-gray-300">手势：</span><span class="font-bold">{{ gestureStatus }}</span>
            </div>
            <div class="text-sm mt-1">
              <span class="text-gray-300">粒子：</span><span class="font-bold">{{ particleStatus }}</span>
            </div>
          </div>
        </div>

        <div class="pointer-events-auto flex justify-end">
           <button @click="toggleFullscreen" class="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur transition-all text-white">
             <span v-if="!isFullscreen">⛶ 全屏</span>
             <span v-else>↙ 退出</span>
           </button>
        </div>
      </div>

      <!-- Footer / Controls (Bottom Left) -->
      <div class="pointer-events-auto w-full flex justify-start">
        <div class="bg-black/30 backdrop-blur-md p-4 rounded-xl border border-white/10 text-white w-full max-w-md">
           <label class="block text-sm font-medium mb-2">📄 文档导入 / 📸 上传照片</label>
           <div class="flex items-center gap-3 flex-nowrap">
             <button @click="openDocModal" class="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm whitespace-nowrap">导入文档</button>
             <input 
               type="file" 
               multiple 
               accept="image/*" 
               @change="handleFileUpload"
               class="block w-full text-sm text-gray-400
                 file:mr-4 file:py-2 file:px-4
                 file:rounded-full file:border-0
                 file:text-sm file:font-semibold
                 file:bg-red-600 file:text-white
                 hover:file:bg-red-700
                 cursor-pointer"
             />
           </div>
           <p class="text-xs text-gray-500 mt-2">支持粘贴 JSON/TXT 文档或直接上传图片。捏合手势放大查看。</p>
        </div>
      </div>
    </div>

    <!-- Document Import Modal -->
    <div v-if="showDocModal" class="absolute inset-0 flex items-center justify-center bg-black/80 z-50 p-4 pointer-events-auto">
      <div class="bg-gray-900 rounded-xl border border-white/20 p-6 w-full max-w-lg shadow-2xl relative">
        <button @click="closeDocModal" class="absolute top-4 right-4 text-gray-500 hover:text-white">✕</button>
        <h2 class="text-xl font-bold text-white mb-2">📄 从文档导入照片</h2>
        <p class="text-gray-400 text-xs mb-4">
          请粘贴包含图片链接的文本或 JSON 数组。<br/>
          示例: <code>["https://...", "https://..."]</code>
        </p>
        
        <textarea 
          v-model="docContent"
          class="w-full h-40 bg-black/50 border border-gray-700 rounded-lg p-3 text-white font-mono text-xs focus:border-red-500 outline-none resize-none mb-4"
          placeholder='在此粘贴内容...'
        ></textarea>
        
        <div class="flex justify-between items-center">
          <button @click="openDocFilePicker" class="text-xs text-blue-400 hover:text-blue-300 underline">
            选择示例文件
          </button>
          <input ref="docFileInput" type="file" accept=".json,.txt" class="hidden" @change="onDocFileSelected" />
          
          <button @click="processDocImport" class="px-6 py-2 rounded-lg bg-gradient-to-r from-red-600 to-green-600 hover:from-red-500 hover:to-green-500 text-white text-sm font-bold shadow-lg transition-transform active:scale-95">
             确认导入
          </button>
        </div>
      </div>
    </div>

    <!-- Loading Indicator -->
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center bg-black z-50">
       <div class="text-center">
         <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
         <p class="text-white">正在初始化视觉引擎...</p>
         <p class="text-xs text-gray-500">请允许摄像头权限</p>
       </div>
    </div>

    <!-- Permission Error -->
    <div v-if="cameraError" class="absolute inset-0 flex items-center justify-center bg-black z-50">
       <div class="text-center p-8 bg-gray-900/90 backdrop-blur rounded-xl border border-red-500/50 max-w-sm mx-4">
         <div class="text-4xl mb-4">📷❌</div>
         <h2 class="text-xl font-bold text-red-500 mb-2">无法访问摄像头</h2>
         <p class="text-gray-300 text-sm mb-6 leading-relaxed">
           请在浏览器地址栏点击锁图标 🔒<br/>
           允许网站访问摄像头权限，<br/>
           然后点击下方按钮重试。
         </p>
         <button 
           @click="startWebcam" 
           class="px-6 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-full text-white text-sm font-medium transition-all shadow-lg shadow-red-900/20"
         >
            重试连接
         </button>
       </div>
    </div>
  </div>
</template>

<style scoped>
</style>
