const { BrowserWindow, app } = require("electron");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 320,
    height: 370,
    autoHideMenuBar: true,
    roundedCorners: true
  });

  win.loadFile("index.html");
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});