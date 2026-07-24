import { App, Notice, TFile } from "obsidian";
import { ExistingFileStrategy, WriteOptions, Writer } from "./writer";
import { WriteRequest } from "../models/writeRequest";

export class VaultWriter implements Writer {

    constructor(
        private readonly app: App,
    ) { }

    async write(request: WriteRequest, options: WriteOptions): Promise<void> {

        await this.ensureFolderExists(request.destination);

        const originalPath =
            `${request.destination}/${request.result.filename}`;

        const existing =
            this.app.vault.getAbstractFileByPath(originalPath);

        if (!(existing instanceof TFile)) {
            await this.createFile(
                originalPath,
                request.result.data,
            );
            new Notice(`Exported to ${originalPath}`);
            return;
        }
        
        const existingContent = await this.readFile(existing, request.result.data);
        
        if (this.isSameData(existingContent, request.result.data)) {
            new Notice(`no changes applied`);
            return;
        };

        switch (options.existingFile) {

            case ExistingFileStrategy.Skip:{
                new Notice(`no action taken`);
                return;
            }

            case ExistingFileStrategy.Overwrite:{
                await this.modifyFile(existing, request.result.data);
                new Notice(`the file ${originalPath} have been updated successfully`);
                return;
            }

            case ExistingFileStrategy.Version: {
                const path = await this.getAvailablePath(
                    request.destination,
                    request.result.filename,
                );

                await this.createFile(path, request.result.data);
                new Notice(`the newes ${path} have been created successfully`);
                return;
            // Do we need default case??
            }

        }

    }

    private async ensureFolderExists(folder: string): Promise<void> {

        if (await this.app.vault.adapter.exists(folder))
            return;

        await this.app.vault.adapter.mkdir(folder);

    }

    private async getAvailablePath(
        folder: string,
        filename: string,
    ): Promise<string> {

        const dot = filename.lastIndexOf(".");

        const base =
            dot === -1 ? filename : filename.substring(0, dot);

        const extension =
            dot === -1 ? "" : filename.substring(dot);

        let index = 0;

        while (true) {

            const candidate =
                index === 0
                    ? `${folder}/${base}${extension}`
                    : `${folder}/${base} (${index})${extension}`;

            if (!(await this.app.vault.adapter.exists(candidate))) {
                return candidate;
            }

            index++;
        }

    }

    private async readFile(
        file: TFile,
        data: string | Uint8Array,
    ): Promise<string | ArrayBuffer> {

        if (typeof data === "string") {
            return this.app.vault.read(file);
        }

        return this.app.vault.readBinary(file);

    }

    private async createFile(
        path: string,
        data: string | Uint8Array,
    ): Promise<void> {

        if (typeof data === "string") {
            await this.app.vault.create(path, data);
            return;
        }

        const buffer = data.slice().buffer

        await this.app.vault.createBinary(path, buffer);

    }

    private async modifyFile(
        file: TFile,
        data: string | Uint8Array,
    ): Promise<void> {

        if (typeof data === "string") {
            await this.app.vault.modify(file, data);
            return;
        }

        await this.app.vault.modifyBinary(
            file,
            data.slice().buffer,
        );

    }

    private isSameData(
        left: string | ArrayBuffer,
        right: string | Uint8Array,
    ): boolean {

        if (typeof right === "string") {
            return left === right;
        }

        if (!(left instanceof ArrayBuffer))
            return false;

        if (left.byteLength !== right.byteLength)
            return false;

        const a = new Uint8Array(left);
        const b = right;

        for (let i = 0; i < a.length; i++) {
            if (a[i] !== b[i]) {
                return false;
            }
        }

        return true;

    }

}