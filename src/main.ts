import { Plugin } from "obsidian";
import { registerFolderMenu } from "./commands/folderMenu";

export default class AllExportPlugin extends Plugin {
	async onload() {
		registerFolderMenu(this);
	}

	onunload() {
		console.warn("All Export unloaded");
	}
}