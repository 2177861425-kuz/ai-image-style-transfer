// 读取参数
const styleStrength = document.getElementById('styleStrength');
const strengthValue = document.getElementById('strengthValue');
styleStrength.addEventListener('input', () => {
  strengthValue.innerText = styleStrength.value;
});

// 图片预览
const imageUpload = document.getElementById('imageUpload');
const preview = document.getElementById('preview');
imageUpload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) preview.src = URL.createObjectURL(file);
});

// AI 风格迁移主逻辑
document.getElementById('generateBtn').addEventListener('click', async () => {
  if (!imageUpload.files[0]) return alert('请先上传图片');
  alert('AI 处理中……（演示版本，可接入真实 ONNX 模型）');
  
  // ==========================
  // 真实项目可在这里替换：
  // 1. Stable Diffusion 轻量模型
  // 2. ONNX 格式风格迁移模型
  // 3. 调参：strength、resolution、steps
  // ==========================
});