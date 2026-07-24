import { BuildOptions } from "../models/buildOptions";
import { BuiltDocument } from "../models/builtDocument";
import { BuiltFile } from "../models/builtFile";
import { ExportDocument } from "../models/exportDocument";
import { ExportFile } from "../models/exportFile";

export function buildDocument(
    document: ExportDocument,
    options: BuildOptions,
): BuiltDocument {

    const files: BuiltFile[] = [];

    for (const exportFile of document.files) {

        files.push(buildFile(exportFile, options));

    }

    return {
        files,
    };

}

export function buildFile(
    file: ExportFile,
    options: BuildOptions,
): BuiltFile {

    const parts: string[] = [];

    if (options.fileName.enabled) {

        parts.push(
            `${"#".repeat(options.fileName.headingLevel)} ${file.file.basename}`
        );

        parts.push("");

    }

    parts.push(file.content);

    return {
        content: parts.join("\n")
    };

}