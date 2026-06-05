const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

// === 自定义数据目录（必须在 app ready 之前执行）===
// 便携版优先用 PORTABLE_EXECUTABLE_DIR；安装版用 exe 所在目录
const baseDir = process.env.PORTABLE_EXECUTABLE_DIR || path.dirname(app.getPath('exe'));
const dataDir = path.join(baseDir, 'data');
// 想固定到某个盘，改成下面这行（注意双反斜杠）：
// const dataDir = 'D:\\CSData';

try { fs.mkdirSync(dataDir, { recursive: true }); } catch (e) {}
app.setPath('userData', dataDir);

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    title: '计算机科研全流程助手',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true }
  });
  win.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});