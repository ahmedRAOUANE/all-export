import type * as Electron from "electron";

const electron = require("electron") as {
    remote?: {
        BrowserWindow: typeof Electron.BrowserWindow;
    };
};

if (!electron.remote) {
    throw new Error("Electron remote API is not available in this environment.");
}

const remote = electron.remote;

export interface HtmlToPdfOptions {
    pageSize?: "A4" | "Letter";
    landscape?: boolean;
    printBackground?: boolean;
}

export async function htmlToPdf(
    html: string,
    options: HtmlToPdfOptions = {},
): Promise<Uint8Array> {

    const { BrowserWindow } = remote;

    const window = new BrowserWindow({
        show: false,
        webPreferences: {
            sandbox: false,
        },
    });

    try {
        await window.loadURL(
            "data:text/html;charset=utf-8," +
            encodeURIComponent(html),
        );

        await window.webContents.executeJavaScript(
            "document.fonts ? document.fonts.ready : Promise.resolve()",
        );

        const buffer = await window.webContents.printToPDF({
            printBackground: options.printBackground ?? true,
            pageSize: options.pageSize ?? "A4",
            landscape: options.landscape ?? false,
        });

        return new Uint8Array(buffer);
    } finally {
        window.destroy();
    }
}