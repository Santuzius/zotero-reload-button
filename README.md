# Reload Button for Zotero

Adds a button to the toolbar of Zotero's reader that reloads a linked file from disk. Useful when a linked PDF is rebuilt outside Zotero, for example by LaTeX, and the open tab should show the new version without closing and reopening it.

The button appears only for linked files (attachments added with "Link to File…"), since stored files do not change behind Zotero's back.

## Installation

1. Download `zotero-reload-button.xpi` from the [latest release](https://github.com/Santuzius/zotero-reload-button/releases/latest).
2. In Zotero, open Tools → Plugins, click the gear icon and choose "Install Plugin From File…".

Works with Zotero 7 and later.

## Usage

Open a linked file in the reader and click the circular arrow in the toolbar.

## Building

```
./build.sh
```

writes `zotero-reload-button.xpi` next to the script.

## License

MIT, see [LICENSE](LICENSE).
