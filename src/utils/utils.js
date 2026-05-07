import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

export const DEFAULT_PHOTOS = [
  { color: '#D32F2F', text: '圣诞快乐' },
  { color: '#1976D2', text: '新年快乐' },
  { color: '#388E3C', text: '平安喜乐' },
  { color: '#FBC02D', text: '节日礼物' },
  { color: '#7B1FA2', text: '假期愉快' }
];

export const EMOJIS = ['🎁', '🧦', '🔔', '👔', '🎅'];
export const SHAPE_TYPES = ['sphere', 'cube', 'triangle'];

export function createPlaceholderTexture(color, text) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'white';
  ctx.font = '40px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export function createEmojiTexture(emoji) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.font = '48px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, 32, 32);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255, 255, 200, 1)');
  gradient.addColorStop(0.4, 'rgba(255, 200, 50, 0.6)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export function getTreePosition(i, PARTICLE_COUNT, TREE_HEIGHT, TREE_RADIUS) {
  const angle = (i * 0.5) + (i / PARTICLE_COUNT) * Math.PI * 20;
  const y = (i / PARTICLE_COUNT) * TREE_HEIGHT - (TREE_HEIGHT / 2);
  const radius = ((TREE_HEIGHT / 2 - y) / TREE_HEIGHT) * TREE_RADIUS;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  return new THREE.Vector3(x, y, z);
}

export function getScatterPosition(SCATTER_RADIUS) {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  const r = 10 + Math.random() * SCATTER_RADIUS;
  const x = r * Math.sin(phi) * Math.cos(theta);
  const y = r * Math.sin(phi) * Math.sin(theta);
  const z = r * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export function computeTransitionOffset(transitionType, t, meshId, params = {}) {
  const ease = 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
  const r = 1 - ease;
  const offset = new THREE.Vector3(0, 0, 0);
  const phase = params.phase ?? 0;
  if (transitionType === 1) {
    const turns = params.turns ?? 5;
    const radiusAmp = params.radiusAmp ?? 70;
    const zAmp = params.zAmp ?? 55;
    const angle = r * Math.PI * 2 * turns + phase;
    const rad = r * radiusAmp;
    offset.x += Math.cos(angle) * rad;
    offset.y += Math.sin(angle) * rad * 0.85;
    offset.z += -r * zAmp;
  } else if (transitionType === 2) {
    const freq = params.elasticFreq ?? 5;
    const amp = params.elasticAmp ?? 40;
    const zAmp = params.zAmp ?? 55;
    const elastic = Math.sin(ease * Math.PI * freq + phase) * r * amp;
    offset.y += elastic;
    offset.z += -r * zAmp + Math.cos(ease * Math.PI * (freq * 0.5) + phase) * r * (zAmp * 0.25);
  } else if (transitionType === 3) {
    const side = params.sideDist ?? 120;
    const zAmp = params.zAmp ?? 65;
    const dir = (meshId % 2 === 0 ? 1 : -1);
    offset.x += r * side * dir;
    offset.y += Math.sin(ease * Math.PI * 2 + phase) * (params.verticalAmp ?? 28) * r;
    offset.z += -r * zAmp;
  } else if (transitionType === 4) {
    const f1 = params.freq1 ?? 2.2;
    const f2 = params.freq2 ?? 3.3;
    const f3 = params.freq3 ?? 1.7;
    const a1 = params.amp1 ?? 55;
    const a2 = params.amp2 ?? 45;
    const a3 = params.amp3 ?? 55;
    offset.x += Math.sin(ease * Math.PI * f1 + phase) * r * a1;
    offset.y += Math.cos(ease * Math.PI * f2 + phase) * r * a2;
    offset.z += -r * a3 + Math.sin(ease * Math.PI * f3 + phase) * r * (a3 * 0.25);
  } else if (transitionType === 5) {
    const drop = params.dropAmp ?? 160;
    const zAmp = params.zAmp ?? 55;
    const wobble = params.wobbleAmp ?? 30;
    offset.y += r * drop;
    offset.x += Math.sin(ease * Math.PI * 2 + phase) * r * wobble;
    offset.z += -r * zAmp;
  } else if (transitionType === 6) {
    const zAmp = params.zAmp ?? 110;
    const burst = params.burstAmp ?? 75;
    const angle = phase + (meshId % 7) * 0.35;
    offset.x += Math.cos(angle) * r * burst;
    offset.y += Math.sin(angle) * r * burst * 0.7;
    offset.z += -r * zAmp;
  } else {
    const jitter = (params.jitterAmp ?? 18) * r;
    offset.x += Math.sin(ease * Math.PI * 2 + phase) * jitter;
    offset.y += Math.cos(ease * Math.PI * 2.7 + phase) * jitter * 0.7;
    offset.z += -r * (params.zAmp ?? 40);
  }
  return offset;
}

export function randomTransitionParams() {
  return {
    phase: Math.random() * Math.PI * 2,
    turns: 4 + Math.random() * 4,
    radiusAmp: 55 + Math.random() * 60,
    elasticFreq: 4 + Math.random() * 4,
    elasticAmp: 28 + Math.random() * 45,
    sideDist: 80 + Math.random() * 120,
    verticalAmp: 18 + Math.random() * 35,
    freq1: 1.8 + Math.random() * 2.6,
    freq2: 2.6 + Math.random() * 3.4,
    freq3: 1.2 + Math.random() * 2.2,
    amp1: 35 + Math.random() * 55,
    amp2: 25 + Math.random() * 45,
    amp3: 40 + Math.random() * 70,
    zAmp: 45 + Math.random() * 95,
    dropAmp: 110 + Math.random() * 150,
    wobbleAmp: 18 + Math.random() * 35,
    burstAmp: 45 + Math.random() * 85,
    jitterAmp: 10 + Math.random() * 18,
    tiltX: (Math.random() - 0.5) * 0.9,
    tiltY: (Math.random() - 0.5) * 0.9,
    roll: (Math.random() - 0.5) * 0.7,
    scaleOvershoot: 0.18 + Math.random() * 0.22,
    oscFreq: 2 + Math.random() * 3,
    duration: 0.5 + Math.random() * 1.4
  };
}

export function pickTransitionType() {
  const r = Math.random();
  if (r < 0.18) return 1;
  if (r < 0.36) return 2;
  if (r < 0.54) return 3;
  if (r < 0.72) return 4;
  if (r < 0.88) return 5;
  return 6;
}

export function showToast(type, message, duration = 3000) {
  let container = document.getElementById('global-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'global-toast-container';
    container.style.position = 'fixed';
    container.style.top = '16px';
    container.style.right = '16px';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '8px';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.style.minWidth = '240px';
  toast.style.maxWidth = '360px';
  toast.style.background = '#ffffff';
  toast.style.color = '#111827';
  toast.style.border = '1px solid #e5e7eb';
  toast.style.borderRadius = '6px';
  toast.style.boxShadow = '0 8px 16px rgba(0,0,0,0.12)';
  toast.style.display = 'flex';
  toast.style.alignItems = 'center';
  toast.style.padding = '8px 12px';
  const icon = document.createElement('span');
  icon.style.marginRight = '8px';
  icon.textContent = type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️';
  const text = document.createElement('span');
  text.style.flex = '1';
  text.style.fontSize = '14px';
  text.textContent = message;
  const close = document.createElement('button');
  close.textContent = '✕';
  close.style.marginLeft = '12px';
  close.style.color = '#6b7280';
  close.style.background = 'transparent';
  close.style.border = 'none';
  close.style.cursor = 'pointer';
  close.addEventListener('click', () => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  });
  toast.appendChild(icon);
  toast.appendChild(text);
  toast.appendChild(close);
  container.appendChild(toast);
  setTimeout(() => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, duration);
}

export function computeHaloScale(time) {
  return 15 + Math.sin(time * 3) * 2;
}

export function extractImageUrlsFromDoc(content) {
  let urls = [];
  const text = content.trim();
  if (!text) return urls;
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      urls = parsed;
    }
  } catch {
    const lineUrls = [];
    const lines = text.split(/[\r\n]+/).map(s => s.trim()).filter(Boolean);
    for (const line of lines) {
      const m = line.match(/(https?:\/\/[^\s"']+)/gi);
      if (m) lineUrls.push(...m);
    }
    if (lineUrls.length) urls = lineUrls;
    else {
      const regex = /(https?:\/\/[^\s"']+\.(?:jpg|jpeg|png|webp|gif))/gi;
      const matches = text.match(regex);
      if (matches) urls = matches;
    }
  }
  return urls;
}

export function initThreeSetup(containerEl, treeHeight) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050510);
  scene.fog = new THREE.FogExp2(0x050510, 0.002);
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 0, 80);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  containerEl.appendChild(renderer.domElement);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const pointLight = new THREE.PointLight(0xffd700, 2, 100);
  pointLight.position.set(0, 20, 20);
  scene.add(pointLight);
  const group = new THREE.Group();
  const starLight = new THREE.PointLight(0xffffff, 2, 50);
  starLight.position.set(0, treeHeight / 2 + 2, 0);
  group.add(starLight);
  const bulbGeo = new THREE.SphereGeometry(2, 32, 32);
  const bulbMat = new THREE.MeshStandardMaterial({
    emissive: 0xffff00,
    emissiveIntensity: 2,
    color: 0xffff00,
    roughness: 0.2,
    metalness: 0.8
  });
  const bulb = new THREE.Mesh(bulbGeo, bulbMat);
  bulb.position.set(0, treeHeight / 2 + 2, 0);
  group.add(bulb);
  scene.add(group);
  return { scene, camera, renderer, controls, group };
}

export function computeGestureFlags(landmarks, isPinchingPrev) {
  const dist = (p1, p2) => Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2 + (p1.z - p2.z) ** 2);
  const thumbTip = landmarks[4];
  const indexTip = landmarks[8];
  const middleTip = landmarks[12];
  const ringTip = landmarks[16];
  const pinkyTip = landmarks[20];
  const indexMCP = landmarks[5];
  const middleMCP = landmarks[9];
  const ringMCP = landmarks[13];
  const pinkyMCP = landmarks[17];
  const wrist = landmarks[0];
  const curlThreshold = 0.12;
  const extendThreshold = 0.16;
  const fullExtendThreshold = 0.18;

  const isIndexCurled = dist(indexTip, indexMCP) < curlThreshold;
  const isMiddleCurled = dist(middleTip, middleMCP) < curlThreshold;
  const isRingCurled = dist(ringTip, ringMCP) < curlThreshold;
  const isPinkyCurled = dist(pinkyTip, pinkyMCP) < curlThreshold;

  const isIndexExtended = dist(indexTip, indexMCP) > extendThreshold;
  const isMiddleExtended = dist(middleTip, middleMCP) > extendThreshold;
  const isRingExtended = dist(ringTip, ringMCP) > extendThreshold;
  const isPinkyExtended = dist(pinkyTip, pinkyMCP) > extendThreshold;

  const isIndexFullyExtended = dist(indexTip, indexMCP) > fullExtendThreshold;
  const isMiddleFullyExtended = dist(middleTip, middleMCP) > fullExtendThreshold;
  const isRingFullyExtended = dist(ringTip, ringMCP) > fullExtendThreshold;
  const isPinkyFullyExtended = dist(pinkyTip, pinkyMCP) > fullExtendThreshold;

  const otherExtendedCount = [isMiddleExtended, isRingExtended, isPinkyExtended].filter(Boolean).length;
  const otherCurledCount = [isMiddleCurled, isRingCurled, isPinkyCurled].filter(Boolean).length;
  const fullExtendedCount = [isIndexFullyExtended, isMiddleFullyExtended, isRingFullyExtended, isPinkyFullyExtended].filter(Boolean).length;
  const pinchDistance = dist(thumbTip, indexTip);
  const palmWidth = Math.max(dist(indexMCP, pinkyMCP), dist(wrist, middleMCP));
  const normPinch = palmWidth > 0 ? pinchDistance / palmWidth : pinchDistance;
  const PINCH_ENTER_THRESHOLD = 0.28;
  const PINCH_EXIT_THRESHOLD = 0.36;
  const OPEN_SPREAD_THRESHOLD = 0.42;
  const OPEN_ADJ_SPREAD_MIN = 0.25;
  const OPEN_THUMB_SEP_MIN = 0.40;
  const adjSpreadIM = palmWidth > 0 ? dist(indexTip, middleTip) / palmWidth : dist(indexTip, middleTip);
  const adjSpreadMR = palmWidth > 0 ? dist(middleTip, ringTip) / palmWidth : dist(middleTip, ringTip);
  const adjSpreadRP = palmWidth > 0 ? dist(ringTip, pinkyTip) / palmWidth : dist(ringTip, pinkyTip);
  const minAdjSpread = Math.min(adjSpreadIM, adjSpreadMR, adjSpreadRP);

  let isPinching = isPinchingPrev;
  let pinchStart = false;
  let pinchEnd = false;
  if (isPinching) {
    if (normPinch > PINCH_EXIT_THRESHOLD || otherCurledCount >= 2) {
      isPinching = false;
      pinchEnd = true;
    }
  } else {
    if (otherExtendedCount === 3 && normPinch < PINCH_ENTER_THRESHOLD) {
      isPinching = true;
      pinchStart = true;
    }
  }
  const isHandOpen = !isPinching 
    && fullExtendedCount === 4 
    && normPinch > OPEN_SPREAD_THRESHOLD 
    && minAdjSpread > OPEN_ADJ_SPREAD_MIN 
    && normPinch > OPEN_THUMB_SEP_MIN;
  const isHandClosed = !isPinching && !isHandOpen;
  return { isPinching, pinchStart, pinchEnd, isHandClosed, isHandOpen };
}

export function createParticles(group, particleData, PARTICLE_COUNT, TREE_HEIGHT, TREE_RADIUS, SCATTER_RADIUS, EMOJIS, SHAPE_TYPES) {
  const shapeMaterials = [
    new THREE.MeshStandardMaterial({ color: 0xff0000, roughness: 0.2, metalness: 0.8 }),
    new THREE.MeshStandardMaterial({ color: 0x00ff00, roughness: 0.2, metalness: 0.8 }),
    new THREE.MeshStandardMaterial({ color: 0xffd700, roughness: 0.2, metalness: 0.9 }),
    new THREE.MeshStandardMaterial({ color: 0xc0c0c0, roughness: 0.2, metalness: 0.9 }),
    new THREE.MeshStandardMaterial({ color: 0x0000ff, roughness: 0.2, metalness: 0.8 })
  ];
  const emojiMaterials = EMOJIS.map(emoji => {
    return new THREE.SpriteMaterial({
      map: createEmojiTexture(emoji),
      transparent: true,
      opacity: 0.9
    });
  });
  const geometries = {
    sphere: new THREE.SphereGeometry(0.5, 16, 16),
    cube: new THREE.BoxGeometry(0.8, 0.8, 0.8),
    triangle: new THREE.TetrahedronGeometry(0.6)
  };
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const angle = (i * 0.5) + (i / PARTICLE_COUNT) * Math.PI * 20;
    const y = (i / PARTICLE_COUNT) * TREE_HEIGHT - (TREE_HEIGHT / 2);
    const radius = ((TREE_HEIGHT / 2 - y) / TREE_HEIGHT) * TREE_RADIUS;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const treePos = new THREE.Vector3(x, y, z);
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const r = 10 + Math.random() * SCATTER_RADIUS;
    const xs = r * Math.sin(phi) * Math.cos(theta);
    const ys = r * Math.sin(phi) * Math.sin(theta);
    const zs = r * Math.cos(phi);
    const scatterPos = new THREE.Vector3(xs, ys, zs);
    const isShape = Math.random() < 0.33;
    const pData = {
      currentPos: scatterPos.clone(),
      treePos,
      scatterPos,
      velocity: new THREE.Vector3(0, 0, 0),
      target: scatterPos,
      phase: Math.random() * Math.PI * 2,
      isShape
    };
    let mesh;
    if (pData.isShape) {
      const shapeType = SHAPE_TYPES[Math.floor(Math.random() * SHAPE_TYPES.length)];
      const material = shapeMaterials[Math.floor(Math.random() * shapeMaterials.length)];
      mesh = new THREE.Mesh(geometries[shapeType], material);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    } else {
      const material = emojiMaterials[Math.floor(Math.random() * emojiMaterials.length)];
      mesh = new THREE.Sprite(material);
    }
    const size = 0.8 + Math.random() * 0.8;
    mesh.scale.set(size, size, size);
    mesh.position.copy(pData.treePos);
    group.add(mesh);
    pData.mesh = mesh;
    particleData.push(pData);
  }
}

export function addPhotoToScene(texture, TREE_HEIGHT, TREE_RADIUS, SCATTER_RADIUS, group, activePhotos) {
  const baseSize = 5;
  const img = texture?.image;
  const imgW = img?.naturalWidth ?? img?.videoWidth ?? img?.width ?? 0;
  const imgH = img?.naturalHeight ?? img?.videoHeight ?? img?.height ?? 0;
  const aspect = imgW > 0 && imgH > 0 ? imgW / imgH : 1;
  const planeWidth = aspect >= 1 ? baseSize : baseSize * aspect;
  const planeHeight = aspect >= 1 ? baseSize / aspect : baseSize;
  const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight);
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    side: THREE.DoubleSide,
    transparent: true
  });
  const mesh = new THREE.Mesh(geometry, material);
  // Randomly distribute on the tree surface
  const angle = Math.random() * Math.PI * 2;
  const y = (Math.random() - 0.5) * TREE_HEIGHT;
  const radius = ((TREE_HEIGHT / 2 - y) / TREE_HEIGHT) * (TREE_RADIUS * 0.9) + 1;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const treePos = new THREE.Vector3(x, y, z);
  // Precompute a scatter target similar to particles
  const scatterPos = getScatterPosition(SCATTER_RADIUS);
  mesh.position.copy(treePos);
  mesh.scale.set(0.4, 0.4, 0.4);
  const haloMat = new THREE.SpriteMaterial({
    map: createGlowTexture(),
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const halo = new THREE.Sprite(haloMat);
  halo.scale.set(15, 15, 1);
  halo.position.set(0, 0, -0.1);
  mesh.add(halo);
  group.add(mesh);
  const transitionParams = randomTransitionParams();
  activePhotos.push({
    mesh,
    treePos,
    scatterPos,
    targetPos: treePos.clone(),
    targetScale: 0.4,
    baseWidth: planeWidth,
    baseHeight: planeHeight,
    halo,
    transitionType: pickTransitionType(),
    transitionParams,
    transitionDuration: transitionParams.duration
  });
}
