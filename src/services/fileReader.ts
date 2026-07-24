import { App, TFile, TFolder } from "obsidian";
import { ExportDocument } from "../models/exportDocument";

export async function readFiles(
    app: App,
    sourceFolder: TFolder,
    files: readonly TFile[],
): Promise<ExportDocument> {

    const document: ExportDocument = {
        sourceFolder,
        files: [],
    };

    for (const file of files) {
        document.files.push({
            file,
            content: await app.vault.read(file),
        });
    }

    return document;
}