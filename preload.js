// VideoEditPro — Preload Script (Context Bridge)
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // File operations
  saveFile: (data) => ipcRenderer.invoke('save-file', data),
  readFile: (path) => ipcRenderer.invoke('read-file', path),
  getLibraryFiles: () => ipcRenderer.invoke('get-library-files'),

  // Menu events from main process
  onMenuAction: (callback) => ipcRenderer.on('menu-action', (_, action) => callback(action)),
  onImportFiles: (callback) => ipcRenderer.on('import-files', (_, paths) => callback(paths)),
  onLoadProject: (callback) => ipcRenderer.on('load-project', (_, data) => callback(data)),

  // Platform info
  platform: process.platform,
  isElectron: true
});
