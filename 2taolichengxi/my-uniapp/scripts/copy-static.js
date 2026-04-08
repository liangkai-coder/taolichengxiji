const fs = require('fs');
const path = require('path');

// 源目录和目标目录
const sourceDir = path.join(__dirname, '../static');
const targetDir = path.join(__dirname, '../dist/dev/mp-weixin/static');

// 复制目录函数
function copyDirectory(source, target) {
  // 创建目标目录
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }

  // 读取源目录内容
  const files = fs.readdirSync(source);

  // 遍历文件和子目录
  files.forEach(file => {
    const sourcePath = path.join(source, file);
    const targetPath = path.join(target, file);

    // 检查是否是目录
    if (fs.statSync(sourcePath).isDirectory()) {
      // 递归复制子目录
      copyDirectory(sourcePath, targetPath);
    } else {
      // 复制文件
      fs.copyFileSync(sourcePath, targetPath);
      console.log(`Copied: ${sourcePath} -> ${targetPath}`);
    }
  });
}

// 执行复制
console.log('Copying static files...');
copyDirectory(sourceDir, targetDir);
console.log('Static files copied successfully!');
