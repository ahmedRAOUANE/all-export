import { TFile } from "obsidian";

export interface ExportFile {
    file: TFile;
    content: string;

    heading?: string;

    metadata?: Record<string, unknown>;
}