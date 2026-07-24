import { WriteRequest } from "../models/writeRequest";

export enum ExistingFileStrategy {
    Skip,
    Overwrite,
    Version,
}

export interface WriteOptions {

    existingFile: ExistingFileStrategy

} 

export interface Writer {
    write(result: WriteRequest, options: WriteOptions): Promise<void>;
}