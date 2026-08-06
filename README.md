# Digital Clock App
 
A cozy pixel-art desktop clock built with HTML, CSS, and JavaScript, wrapped as a native Windows app with Electron. The background shifts between morning, evening, and night scenes based on your system's actual clock time.

## Screenshot

![Digital Clock App](assets/pikapika.png)
![Digital Clock App](assets/digiclock.png)


## Features

- Live digital clock display
- Date display with weekday, month, and day
- Time-based themed background for morning, evening, and night
- Lightweight Electron desktop app
- Animated Pikachu-style character on the screen

## Tech Stack
 
- **HTML / CSS / JavaScript** — core app logic and UI, built and tested in-browser first for fast iteration
- **Electron** — wraps the web app in a native desktop window
- **electron-builder** — packages the app into a distributable Windows installer
## Running Locally
 
```bash
npm install
npx electron .
```
 
## Building the Installer
 
```bash
npm run build
```
 
The installer will be generated in the `dist/` folder.
 
## Project Structure
 
```
timer_app/
├── assets/          # background images, icon
├── index.html       # markup
├── style.css         # styling and layout
├── script.js         # time/date logic, period detection
├── main.js           # Electron entry point (window creation)
└── package.json       # project config + build settings
```
