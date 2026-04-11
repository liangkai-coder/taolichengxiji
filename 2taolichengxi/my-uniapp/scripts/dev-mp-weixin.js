const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const appWxssPath = path.join(projectRoot, 'dist', 'dev', 'mp-weixin', 'app.wxss');
const cleanScriptPath = path.join(__dirname, 'clean-wxss.js');
const uniBin = path.join(projectRoot, 'node_modules', '.bin', process.platform === 'win32' ? 'uni.cmd' : 'uni');

let cleanTimer = null;

function runClean() {
  if (!fs.existsSync(appWxssPath)) {
    return;
  }

  const clean = spawn(process.execPath, [cleanScriptPath], {
    cwd: projectRoot,
    stdio: 'inherit',
  });

  clean.on('error', (error) => {
    console.error('Failed to run clean-wxss:', error.message);
  });
}

function scheduleClean() {
  clearTimeout(cleanTimer);
  cleanTimer = setTimeout(runClean, 120);
}

function watchAppWxss() {
  const distDir = path.dirname(appWxssPath);

  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
  }

  fs.watch(distDir, (eventType, filename) => {
    if (!filename) {
      return;
    }

    if (filename.toLowerCase() === 'app.wxss') {
      scheduleClean();
    }
  });

  if (fs.existsSync(appWxssPath)) {
    scheduleClean();
  }
}

watchAppWxss();

const child = process.platform === 'win32'
  ? spawn('cmd.exe', ['/c', uniBin, '-p', 'mp-weixin'], {
      cwd: projectRoot,
      stdio: 'inherit',
    })
  : spawn(uniBin, ['-p', 'mp-weixin'], {
      cwd: projectRoot,
      stdio: 'inherit',
    });

child.on('error', (error) => {
  console.error('Failed to start uni dev server:', error.message);
  process.exit(1);
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
