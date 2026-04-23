// VideoEditPro — Electron Main Process
const { app, BrowserWindow, Menu, dialog, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 1000,
    minWidth: 1200,
    minHeight: 700,
    title: 'VideoEditPro',
    backgroundColor: '#0a0a0f',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: false // Allow local file loading
    },
    icon: path.join(__dirname, 'assets', 'icon.png'),
    show: false,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default'
  });

  mainWindow.loadFile('index.html');

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.maximize();
  });

  mainWindow.on('closed', () => { mainWindow = null; });

  // Dev tools in development
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }
}

// ─── MENU ─────────────────────────────────────────────────
function buildMenu() {
  const template = [
    {
      label: 'Fichier',
      submenu: [
        {
          label: 'Nouveau Projet',
          accelerator: 'CmdOrCtrl+N',
          click: () => mainWindow.webContents.send('menu-action', 'new-project')
        },
        {
          label: 'Ouvrir Projet',
          accelerator: 'CmdOrCtrl+O',
          click: async () => {
            const result = await dialog.showOpenDialog(mainWindow, {
              filters: [{ name: 'Projet VideoEditPro', extensions: ['vep', 'json'] }],
              properties: ['openFile']
            });
            if (!result.canceled) {
              const data = fs.readFileSync(result.filePaths[0], 'utf8');
              mainWindow.webContents.send('load-project', JSON.parse(data));
            }
          }
        },
        {
          label: 'Sauvegarder',
          accelerator: 'CmdOrCtrl+S',
          click: () => mainWindow.webContents.send('menu-action', 'save')
        },
        {
          label: 'Sauvegarder sous...',
          accelerator: 'CmdOrCtrl+Shift+S',
          click: () => mainWindow.webContents.send('menu-action', 'save-as')
        },
        { type: 'separator' },
        {
          label: 'Importer des médias...',
          accelerator: 'CmdOrCtrl+I',
          click: async () => {
            const result = await dialog.showOpenDialog(mainWindow, {
              filters: [
                { name: 'Médias', extensions: ['mp4','mov','avi','mkv','webm','mp3','wav','aac','ogg','png','jpg','jpeg','gif','webp'] },
                { name: 'Vidéos', extensions: ['mp4','mov','avi','mkv','webm'] },
                { name: 'Audio', extensions: ['mp3','wav','aac','ogg'] },
                { name: 'Images', extensions: ['png','jpg','jpeg','gif','webp'] }
              ],
              properties: ['openFile', 'multiSelections']
            });
            if (!result.canceled) {
              mainWindow.webContents.send('import-files', result.filePaths);
            }
          }
        },
        { type: 'separator' },
        {
          label: 'Exporter',
          accelerator: 'CmdOrCtrl+E',
          click: () => mainWindow.webContents.send('menu-action', 'export')
        },
        { type: 'separator' },
        { role: 'quit', label: 'Quitter' }
      ]
    },
    {
      label: 'Édition',
      submenu: [
        { label: 'Annuler', accelerator: 'CmdOrCtrl+Z', role: 'undo' },
        { label: 'Refaire', accelerator: 'CmdOrCtrl+Shift+Z', role: 'redo' },
        { type: 'separator' },
        { label: 'Copier', accelerator: 'CmdOrCtrl+C', click: () => mainWindow.webContents.send('menu-action','copy') },
        { label: 'Coller', accelerator: 'CmdOrCtrl+V', click: () => mainWindow.webContents.send('menu-action','paste') },
        { label: 'Couper', accelerator: 'CmdOrCtrl+X', click: () => mainWindow.webContents.send('menu-action','split') },
        { label: 'Supprimer', accelerator: 'Delete', click: () => mainWindow.webContents.send('menu-action','delete') },
        { label: 'Dupliquer', accelerator: 'CmdOrCtrl+D', click: () => mainWindow.webContents.send('menu-action','duplicate') },
        { type: 'separator' },
        { label: 'Tout sélectionner', accelerator: 'CmdOrCtrl+A', click: () => mainWindow.webContents.send('menu-action','select-all') }
      ]
    },
    {
      label: 'Affichage',
      submenu: [
        { label: 'Plein écran', accelerator: 'F11', role: 'togglefullscreen' },
        { type: 'separator' },
        { label: 'Zoom avant', accelerator: 'CmdOrCtrl+Plus', click: () => mainWindow.webContents.send('menu-action','zoom-in') },
        { label: 'Zoom arrière', accelerator: 'CmdOrCtrl+-', click: () => mainWindow.webContents.send('menu-action','zoom-out') },
        { label: 'Ajuster', accelerator: 'CmdOrCtrl+0', click: () => mainWindow.webContents.send('menu-action','fit') },
        { type: 'separator' },
        { label: 'Outils développeur', accelerator: 'F12', click: () => mainWindow.webContents.toggleDevTools() }
      ]
    },
    {
      label: 'Pistes',
      submenu: [
        { label: '+ Piste Vidéo', click: () => mainWindow.webContents.send('menu-action','add-video-track') },
        { label: '+ Piste Audio', click: () => mainWindow.webContents.send('menu-action','add-audio-track') },
        { label: '+ Piste Texte', click: () => mainWindow.webContents.send('menu-action','add-text-track') }
      ]
    },
    {
      label: 'Aide',
      submenu: [
        { label: 'Documentation', click: () => shell.openExternal('https://github.com') },
        { label: 'Raccourcis clavier', click: () => mainWindow.webContents.send('menu-action','shortcuts') },
        { type: 'separator' },
        { label: 'À propos de VideoEditPro', click: () => {
            dialog.showMessageBox(mainWindow, {
              title: 'À propos de VideoEditPro',
              message: 'VideoEditPro v1.0',
              detail: 'Logiciel de montage vidéo professionnel\nCréé avec Electron & Web APIs\n\n© 2025 VideoEditPro',
              buttons: ['OK']
            });
        }}
      ]
    }
  ];
  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// ─── IPC HANDLERS ─────────────────────────────────────────
ipcMain.handle('save-file', async (event, { content, filename, mimeType }) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: filename,
    filters: [
      { name: 'Tous les fichiers', extensions: ['*'] }
    ]
  });
  if (!result.canceled) {
    fs.writeFileSync(result.filePath, content, 'utf8');
    return { success: true, path: result.filePath };
  }
  return { success: false };
});

ipcMain.handle('read-file', async (event, filePath) => {
  try {
    const content = fs.readFileSync(filePath);
    return { success: true, data: content.toString('base64') };
  } catch(e) {
    return { success: false, error: e.message };
  }
});

ipcMain.handle('get-library-files', async () => {
  const libPath = path.join(__dirname, 'assets', 'library');
  try {
    const files = {};
    const dirs = ['audio', 'images', 'videos', 'transitions', 'effects'];
    dirs.forEach(dir => {
      const dirPath = path.join(libPath, dir);
      if (fs.existsSync(dirPath)) {
        files[dir] = fs.readdirSync(dirPath).map(f => ({
          name: f,
          path: path.join(dirPath, f)
        }));
      } else {
        files[dir] = [];
      }
    });
    return files;
  } catch(e) {
    return {};
  }
});

// ─── APP EVENTS ───────────────────────────────────────────
app.whenReady().then(() => {
  createWindow();
  buildMenu();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Handle file drops on the app
app.on('will-finish-launching', () => {
  app.on('open-file', (event, filePath) => {
    event.preventDefault();
    if (mainWindow) {
      mainWindow.webContents.send('import-files', [filePath]);
    }
  });
});
