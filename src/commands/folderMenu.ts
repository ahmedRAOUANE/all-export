import { Menu, Plugin, TFile, TFolder } from "obsidian";
import { MarkdownExporter } from "../exporters/mdExporter";
import { PDFExporter } from "../exporters/pdfExporter";
import { exportFile, exportFolder } from "../services/exportService";
import { TextExporter } from "../exporters/txtExporter";
import { HtmlExporter } from "../exporters/htmlExporter";

const addItem = (callback: () => void | Promise<void>, menu: Menu, metadata: { title: string, icon: string }) => {
    menu.addItem(item => {
        item
            .setTitle(metadata.title)
            .setIcon(metadata.icon)
            .onClick(callback)
    })
}

export function registerFolderMenu(plugin: Plugin) {
    plugin.registerEvent(
        plugin.app.workspace.on("file-menu", (menu, file) => {

            const pdfExporter = new PDFExporter();
            const mdExporter = new MarkdownExporter();
            const txtExporter = new TextExporter();
            const htmlExporter = new HtmlExporter()

            if (file instanceof TFile) {
                addItem(
                    async () => {await exportFile(plugin, file, pdfExporter);},
                    menu,
                    {
                        title: "Export as PDF",
                        icon: "download"
                    }
                )

            } else if (file instanceof TFolder) {
                addItem(
                    async () => {await exportFolder(plugin, file, mdExporter)},
                    menu,
                    {
                        title: "Export as Markdown",
                        icon: "download"
                    }
                )

                addItem(
                    async () => {await exportFolder(plugin, file, pdfExporter)},
                    menu,
                    {
                        title: "Export as PDF",
                        icon: "download"
                    }
                )
                
                addItem(
                    async () => {await exportFolder(plugin, file, htmlExporter)},
                    menu,
                    {
                        title: "Export as HTML",
                        icon: "download"
                    }
                )
                
                addItem(
                    async () => {await exportFolder(plugin, file, txtExporter)},
                    menu,
                    {
                        title: "Export as TEXT",
                        icon: "download"
                    }
                )
            }

        })
    );
}