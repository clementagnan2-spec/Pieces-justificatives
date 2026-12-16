const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('bridge', {
  ask: (prompt, images) => ipcRenderer.invoke('claude', prompt, images)
});
