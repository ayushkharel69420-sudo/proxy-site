const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true
    }
  });

  win.loadFile("index.html");
}

/* fullscreen toggle */
ipcMain.on("toggle-fullscreen", () => {
  if (win) {
    win.setFullScreen(!win.isFullScreen());
  }
});

app.whenReady().then(createWindow);

/* mac/windows safety */
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});