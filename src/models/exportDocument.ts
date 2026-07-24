import { TFolder } from "obsidian";
import { ExportFile } from "./exportFile";

export interface ExportDocument {
    sourceFolder: TFolder;
    files: ExportFile[];
}