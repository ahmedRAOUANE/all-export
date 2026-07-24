import { BuiltFile } from "./builtFile";

export interface BuiltDocument {
    files: ReadonlyArray<BuiltFile>;
}