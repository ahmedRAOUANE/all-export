import { BuiltDocument } from "../models/builtDocument";
import { markdownToHtml } from "../services/mdToHtml";   
import { createHtmlDocument } from "../utils/htmlWrapper";
import { MarkdownRenderer } from "./mdRenderer";
import { Renderer } from "./renderer";

export class HtmlRenderer implements Renderer {

    private markdown = new MarkdownRenderer();

    async render(document: BuiltDocument): Promise<string> {

        const markdown = await this.markdown.render(document);

        const body = await markdownToHtml(markdown);

        return createHtmlDocument(body);

    }

}