#!/usr/bin/env bash
# Zips the plugin into zotero-reload-button.xpi next to this script.
set -euo pipefail
cd "$(dirname "$0")"
rm -f zotero-reload-button.xpi
python3 -c 'import zipfile; z = zipfile.ZipFile("zotero-reload-button.xpi", "w", zipfile.ZIP_DEFLATED); [z.write(f) for f in ("manifest.json", "bootstrap.js")]'
echo "Built $(pwd)/zotero-reload-button.xpi"
