const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 600,
    title: 'TransLogix — Transport, Driver Salary & Labour Manager',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.setMenuBarVisibility(false);

  const localWeb = path.join(__dirname, 'web', 'index.html');
  const parentWeb = path.join(__dirname, '..', 'web', 'index.html');
  win.loadFile(fs.existsSync(localWeb) ? localWeb : parentWeb);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
