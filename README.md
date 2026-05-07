# 🎄 圣诞粒子交互系统 (Christmas Particle Interaction System)

这是一个基于 Vue 3 + Three.js + MediaPipe 的实时手势交互 3D 粒子系统。

## 🛠 技术栈
- **前端 (Frontend)**: Vue 3, Vite, Three.js, MediaPipe Tasks Vision, Tailwind CSS
- **容器化 (Containerization)**: Docker, Nginx

## ✨ 功能特性
- **手势控制**:
  - ✊ **握拳**: 粒子聚合成旋转的圣诞树
  - 🖐 **张手**: 粒子扩散并加速旋转
  - 👌 **捏合 (拇指+食指)**: 抓取照片并放大查看 (带光晕特效)
- **视觉效果**: 
  - 包含礼物🎁、圣诞袜🧦、铃铛🔔、领带👔、圣诞老人🎅及多种几何图形粒子。
  - 照片放大时伴随独特的过渡动效 (螺旋、弹性弹出、侧滑)。
  - 增强的光晕背景效果。
- **自定义内容**: 
  - 支持上传本地照片。
  - **[新增] 文档导入**: 支持粘贴 JSON 数组或包含图片链接的文本批量导入网络图片。

## 📖 文档导入指南
点击界面右上角的 "📄 导入" 按钮，在弹窗中粘贴如下格式的内容：

**JSON 格式示例**:
```json
[
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&w=600",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&w=600"
]
```

**文本格式示例**:
直接粘贴一段包含 `https://...` 图片链接的文本即可自动提取。

## � 示例文件使用说明
项目根目录下提供了两个示例文件，您可以直接使用它们来测试文档导入功能：
1. **sample-images.json**: 包含一组风景图片的 JSON 数组格式。打开文件复制全部内容，粘贴到导入框中即可。
2. **sample-images.txt**: 包含相同图片的纯文本链接列表。同样复制内容并粘贴即可测试文本解析功能。

## �🚀 启动指南

### NPM 命令启动
1. 确保已安装 Node.js (建议 v18+)。
2. 进入前端目录并安装依赖：
   ```bash
   npm install
   ```
3. 启动开发服务器：
   ```bash
   npm run dev
   ```
4. 访问终端输出的地址 (通常为 http://localhost:3000)

## 🔗 服务地址
- **应用访问**: http://localhost:3000
