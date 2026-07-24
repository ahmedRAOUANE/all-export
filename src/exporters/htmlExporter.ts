import { BuiltDocument } from "../models/builtDocument";
import { ExportResult } from "../models/exportResult";
import { HtmlRenderer } from "../renderers/htmlRenderer";
import { MarkdownRenderer } from "../renderers/mdRenderer";
import { Exporter } from "./exporter";

export class HtmlExporter implements Exporter {
    private renderer = new HtmlRenderer();

    async export(document: BuiltDocument, fileName: string): Promise<ExportResult> {
        const content = await this.renderer.render(document);

        return {
            filename: `${fileName}.html`,
            mimeType: "text/html",
            data: content,
        };
    }
}