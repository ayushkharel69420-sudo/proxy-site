const { app, BrowserWindow, ipcMain } = require("electron");

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: __dirname + "/preload.js",
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true
    }
  });

  win.loadFile("index.html");
}

/* fullscreen toggle */
ipcMain.on("toggle-fullscreen", () => {
  win.setFullScreen(!win.isFullScreen());
});

app.whenReady().then(createWindow);