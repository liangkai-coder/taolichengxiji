const fs = require('fs');
const path = require('path');

// 目标文件路径
const appWxssPath = path.join(__dirname, '../dist/dev/mp-weixin/app.wxss');

// 检查文件是否存在
if (fs.existsSync(appWxssPath)) {
  // 读取文件内容
  let content = fs.readFileSync(appWxssPath, 'utf8');
  
  // 替换特殊的转义字符
  content = content.replace(/\/\*!\*\/\s*\/\*!\*\//g, '""');
  
  // 清理多余的 e"]{display: none !important;} 部分
  content = content.replace(/e"\]\{display: none !important;\}/g, '');
  
  // 清理截断的部分，确保文件以正确的方式结束
  if (content.includes('[data-c-h="tru')) {
    content = content.replace(/\[data-c-h="tru.*$/s, '[data-c-h="true"]{display: none !important;}');
  }
  
  // 写回文件
  fs.writeFileSync(appWxssPath, content, 'utf8');
  
  console.log('Cleaned app.wxss successfully!');
} else {
  console.log('app.wxss not found, skipping...');
}
