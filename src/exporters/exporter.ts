import { BuiltDocument } from "../models/builtDocument";
import { ExportResult } from "../models/exportResult";

export interface Exporter {

    export(document: BuiltDocument, fileName: string): Promise<ExportResult>;

}