import { BuiltDocument } from "../models/builtDocument";
import { ExportResult } from "../models/exportResult";
import { TextRenderer } from "../renderers/txtRenderer";
import { Exporter } from "./exporter";

export class TextExporter implements Exporter {

    private renderer = new TextRenderer(); 

    async export(document: BuiltDocument, fileName: string): Promise<ExportResult> {
        // console.warn("TextExporter.export");
        const content = await this.renderer.render(document);

        // console.warn(content);
        
        return {
            filename: `${fileName}.txt`,
            mimeType: "text/plain",
            data: content,
        };
    }

}