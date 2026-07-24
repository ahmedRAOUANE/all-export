# All Export

Export Obsidian notes and folders into multiple formats with a single click.

All Export adds convenient **right-click context menu actions** to notes and folders, allowing you to export your content as **Markdown**, **Plain Text**, or **PDF** without leaving Obsidian.

Designed to be simple, fast, and produce clean, readable output.

---

## Features

### Folder Export

Export an entire folder into a single document.

* Merge all Markdown notes into one file
* Optional recursive export of nested folders
* Preserve note order
* Optional note title headings
* Automatic output filename based on the folder name

### Note Export

Export a single note directly from the file context menu.

### Export Formats

Currently supported:

* Markdown (`.md`)
* Plain Text (`.txt`)
* PDF (`.pdf`)

### Smart File Handling

When exporting to an existing destination, the plugin can:

* Skip identical files
* Overwrite existing files
* Create versioned copies

This prevents accidental data loss while avoiding duplicate exports when nothing has changed.

### Clean PDF Output

PDF exports include a print-friendly layout with:

* Proper heading hierarchy
* Readable typography
* Tables
* Code blocks
* Blockquotes
* Images
* Page-break friendly formatting

---

## Installation

### Community Plugins *(coming soon)*

1. Open **Settings → Community Plugins**
2. Browse for **All Export**
3. Install and enable the plugin

### Manual Installation

1. Download the latest release.
2. Copy the following files into:

```
<Your Vault>/.obsidian/plugins/all-export/
```

```
main.js
manifest.json
styles.css
```

3. Restart Obsidian or reload community plugins.
4. Enable **All Export** in **Settings → Community Plugins**.

---

## Usage

### Export a Folder

1. Right-click any folder.
2. Choose one of:

```
Export as Markdown
Export as Text
Export as PDF
```

The exported file will be created inside the configured output folder.

---

### Export a Note

Right-click a note and choose:

```
Export as PDF
```

---

## Default Behaviour

Current defaults:

| Setting                | Default   |
| ---------------------- | --------- |
| Include subfolders     | Yes       |
| Include note headings  | No        |
| Output folder          | `output/` |
| Existing file strategy | Overwrite |

These options will become configurable in a future release.

---

## Roadmap

Planned features include:

* Plugin settings page
* Export options dialog
* DOCX export
* HTML export
* EPUB export
* Custom PDF themes
* Custom CSS support
* Choose export destination
* Export selected notes
* Preserve internal links
* Export attachments
* Mobile-friendly PDF generation

---

## Development

Clone the repository:

```bash
git clone https://github.com/<your-username>/all-export.git
```

Install dependencies:

```bash
npm install
```

Development mode:

```bash
npm run dev
```

Production build:

```bash
npm run build
```

The generated plugin files can then be copied into:

```
<Vault>/.obsidian/plugins/all-export/
```

---

## Project Structure

```
src/
├── commands/
├── config/
├── exporters/
├── models/
├── renderers/
├── services/
├── utils/
└── writers/
```

The export pipeline is intentionally modular:

```
Vault
    ↓
Collect Files
    ↓
Read Files
    ↓
Build Document
    ↓
Render
    ↓
Export
    ↓
Write
```

This architecture makes it easy to add new export formats without changing the rest of the pipeline.

---

## Compatibility

* Desktop ✔
* Mobile ✔ *(Markdown and Text)*
* PDF export currently relies on Electron and is therefore available on desktop.

---

## Contributing

Bug reports, feature requests, and pull requests are welcome.

If you encounter an issue, please open an issue describing:

* Obsidian version
* Plugin version
* Operating system
* Steps to reproduce

---

## License

MIT License
