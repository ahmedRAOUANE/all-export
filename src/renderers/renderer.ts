import { BuiltDocument } from "../models/builtDocument";

export interface Renderer {
    render(document: BuiltDocument): Promise<string>;
}