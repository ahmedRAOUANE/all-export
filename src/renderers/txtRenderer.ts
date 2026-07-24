import { BuiltDocument } from "../models/builtDocument";
import { markdownToHtml } from "../services/mdToHtml";
import { MarkdownRenderer } from "./mdRenderer";
import { Renderer } from "./renderer";

export class TextRenderer implements Renderer {
    private readonly markdown = new MarkdownRenderer();

    async render(document: BuiltDocument): Promise<string> {

        const markdown = await this.markdown.render(document);
        const html = await markdownToHtml(markdown);
        return stripHtml(html)

    }

}

function stripHtml(html: string): string {

    return html
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/p>/gi, "\n\n")
        .replace(/<[^>]+>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .trim();

}