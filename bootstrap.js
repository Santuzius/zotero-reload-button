// Adds a "Reload file from disk" button to the reader toolbar of linked-file attachments.
const SVG_NS = "http://www.w3.org/2000/svg";

function createIcon(doc) {
  const svg = doc.createElementNS(SVG_NS, "svg");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("viewBox", "0 0 20 20");
  const path = doc.createElementNS(SVG_NS, "path");
  // circular arrow, open at the top right, with an arrow head
  path.setAttribute("d", "M15.5 10a5.5 5.5 0 1 1-1.6-3.9M14.5 3v3.5H11");
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "1.5");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  svg.append(path);
  return svg;
}

function onRenderToolbar({ reader, doc, append }) {
  const item = Zotero.Items.get(reader.itemID);
  if (item?.attachmentLinkMode !== Zotero.Attachments.LINK_MODE_LINKED_FILE) return;
  const button = doc.createElement("button");
  button.className = "toolbar-button";
  button.title = "Reload file from disk";
  button.append(createIcon(doc));
  button.addEventListener("click", () => {
    reader.reload().catch(e => Zotero.logError(e));
  });
  append(button);
}

function startup({ id }) {
  // Zotero unregisters listeners tagged with the plugin ID when the plugin shuts down
  Zotero.Reader.registerEventListener("renderToolbar", onRenderToolbar, id);
}

function shutdown() {}
function install() {}
function uninstall() {}
