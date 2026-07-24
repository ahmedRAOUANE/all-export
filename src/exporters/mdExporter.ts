import { BuiltDocument } from "../models/builtDocument";
import { ExportResult } from "../models/exportResult";
import { MarkdownRenderer } from "../renderers/mdRenderer";
import { Exporter } from "./exporter";

export class MarkdownExporter implements Exporter {
    private renderer = new MarkdownRenderer();

    async export(document: BuiltDocument, fileName: string): Promise<ExportResult> {
        const content = await this.renderer.render(document);

        return {
            filename: `${fileName}.md`,
            mimeType: "text/markdown",
            data: content,
        };
    }
}