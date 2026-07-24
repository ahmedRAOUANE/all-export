import { TFile, TFolder } from "obsidian";

export interface FileCollectorOptions {
    /**
     * Include files in nested folders.
     */
    recursive: boolean;
}

export function collectMarkdownFiles(
    folder: TFolder,
    options: FileCollectorOptions,
): ReadonlyArray<TFile> {
    const files: TFile[] = [];

    collect(folder, options, files);

    return files;
}

function collect(
    folder: TFolder,
    options: FileCollectorOptions,
    files: TFile[],
): void {
    for (const child of folder.children) {
        if (child instanceof TFile) {
            if (child.extension === "md") {
                files.push(child);
            }
            continue;
        }

        if (child instanceof TFolder && options.recursive) {
            collect(child, options, files);
        }
    }
}