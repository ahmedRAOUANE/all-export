import { App, Plugin, TFile, TFolder } from "obsidian";
import { Exporter } from "../exporters/exporter";
import { collectMarkdownFiles } from "./fileCollector";
import { DEFAULT_OPTIONS } from "../config/defaultOptions";
import { readFiles } from "./fileReader";
import { buildDocument, buildFile } from "./documentBuilder";
import { VaultWriter } from "../writers/vaultWriter";

export async function exportFolder(
    plugin: Plugin,
    folder: TFolder,
    exporter: Exporter,
): Promise<void> {
    try {
        const markdownFiles = collectMarkdownFiles(folder, {
            recursive: DEFAULT_OPTIONS.includeSubFolders,
        });

        const exportDocument = await readFiles(
            plugin.app,
            folder,
            markdownFiles,
        );

        const builtDocument = buildDocument(
            exportDocument,
            DEFAULT_OPTIONS.buildOptions,
        );

        const result = await exporter.export(builtDocument, exportDocument.sourceFolder.name);

        const writer = new VaultWriter(plugin.app);

        await writer.write({
            destination: DEFAULT_OPTIONS.outDir,
            result,
        }, { existingFile: DEFAULT_OPTIONS.existingFileStrategy });
    } catch (error) {
        console.error("error exporting file: ", error);
    }
}

export async function exportFile(
    plugin: Plugin,
    file: TFile,
    exporter: Exporter,
): Promise<void> {
    try {

        const content = await plugin.app.vault.read(file)

        const builtDocument = buildFile({file, content}, DEFAULT_OPTIONS.buildOptions)

        const result = await exporter.export({files: [builtDocument]}, file.basename);

        const writer = new VaultWriter(plugin.app);

        await writer.write({
            destination: DEFAULT_OPTIONS.outDir,
            result,
        }, { existingFile: DEFAULT_OPTIONS.existingFileStrategy });

    } catch (error) {
        console.error("error exporting file: ", error);
    }
}