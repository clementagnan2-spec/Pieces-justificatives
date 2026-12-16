const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');
const { ipcMain } = require('electron');
const { ask } = require('./claude');

ipcMain.handle('claude', async (_e, prompt, images) => {
  try { return { data: await ask(prompt, images) }; }
  catch (e) { return { error: e.message }; }
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 950,
    minWidth: 1000,
    minHeight: 700,
    title: 'Compta SYSCOHADA / US GAAP',
    backgroundColor: '#f3f5f4',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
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
