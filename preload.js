const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  toggleFullscreen: () => ipcRenderer.send("toggle-fullscreen")
});