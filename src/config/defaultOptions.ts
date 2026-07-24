import { BuildOptions } from "../models/buildOptions";
import { ExistingFileStrategy } from "../writers/writer";

// we might separate them if needed
export const DEFAULT_BUILD_OPTIONS: BuildOptions = {
    fileName: {
        enabled: false,
        headingLevel: 1,
    },
}

export const DEFAULT_OPTIONS = {
    includeSubFolders: true,
    buildOptions: DEFAULT_BUILD_OPTIONS,
    outDir: "output",
    existingFileStrategy: ExistingFileStrategy.Overwrite
}