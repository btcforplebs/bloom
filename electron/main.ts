import { app, BrowserWindow, shell } from 'electron';
import path from 'path';


let mainWindow: BrowserWindow | null = null;

const createWindow = () => {
    // Create the browser window.
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: true, // For now, to allow access to Node APIs if needed, or stick to contextIsolation
            contextIsolation: false, // Easier for migration, but cleaner to fix later
            webSecurity: false,
        },
    });

    // Check if we are in dev mode
    const isDev = !app.isPackaged; // or process.env.NODE_ENV === 'development';

    if (isDev) {
        mainWindow.loadURL('http://localhost:4175');
        mainWindow.webContents.openDevTools();
    } else {
        mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
    }

    // Open external links in default browser
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: 'deny' };
    });
};

app.on('ready', createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});
