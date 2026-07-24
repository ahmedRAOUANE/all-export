import { BuiltDocument } from "../models/builtDocument";
import { Renderer } from "./renderer";

export class MarkdownRenderer implements Renderer {
    async render(document: BuiltDocument): Promise<string> {
        return document.files.map(file => file.content).join("\n\n");
    }
}