// Next runs this module before React hydrates the server markup.
// Only remove these extension markers during the initial page load.
const markers = ["bis_skin_checked", "bis_register"];
const selector = markers.map((name) => "[" + name + "]").join(",");

function clean(element) {
  for (const name of markers) {
    if (element.hasAttribute(name)) element.removeAttribute(name);
  }
}

document.querySelectorAll(selector).forEach(clean);

// The parser can still be receiving streamed markup when this module runs.
const observer = new MutationObserver((records) => {
  for (const record of records) {
    if (record.type === "attributes") {
      clean(record.target);
    } else {
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        clean(node);
        node.querySelectorAll(selector).forEach(clean);
      }
    }
  }
});

observer.observe(document.documentElement, {
  subtree: true,
  childList: true,
  attributeFilter: markers,
});

function finish() {
  window.setTimeout(() => observer.disconnect(), 1500);
}
if (document.readyState === "complete") finish();
else window.addEventListener("load", finish, { once: true });
