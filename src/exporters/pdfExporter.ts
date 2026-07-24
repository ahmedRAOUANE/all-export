import { BuiltDocument } from "../models/builtDocument";
import { ExportResult } from "../models/exportResult";
import { HtmlRenderer } from "../renderers/htmlRenderer";
import { htmlToPdf } from "../services/htmlToPdf";
import { Exporter } from "./exporter";

export class PDFExporter implements Exporter {

    private readonly renderer = new HtmlRenderer();

    async export(document: BuiltDocument, fileName: string): Promise<ExportResult> {
        const html = await this.renderer.render(document);

        const pdf = await htmlToPdf(html);
        
        return {
            filename: `${fileName}.pdf`,
            mimeType: "application/pdf",
            data: pdf,
        };
    }

}