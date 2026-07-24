import { ExportResult } from "./exportResult";

export interface WriteRequest {

    destination: string;

    result: ExportResult;

}