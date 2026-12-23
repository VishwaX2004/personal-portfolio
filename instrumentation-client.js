// Next runs this module before React hydrates the server markup.
// Only remove these extension markers during the initial page load.
const markers = ["bis_skin_checked", "bis_register"];
const selector = markers.map((name) => "[" + name + "]").join(",");

// The extension generates a new marker name on each load.
const processedMarker =
  /^__processed_[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}__$/i;

function cleanProcessedMarker(body, name) {
  if (processedMarker.test(name) && body.getAttribute(name) === "true") {
    body.removeAttribute(name);
  }
}

function watchBody(body) {
  // Watch dynamic names on the body only, not every animated element.
  observer.observe(body, { attributes: true });
  for (const name of body.getAttributeNames()) cleanProcessedMarker(body, name);
}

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
      if (record.target === document.body) {
        cleanProcessedMarker(record.target, record.attributeName);
      }
      if (markers.includes(record.attributeName)) clean(record.target);
    } else {
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        if (node === document.body) watchBody(node);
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

if (document.body) watchBody(document.body);

function finish() {
  window.setTimeout(() => observer.disconnect(), 1500);
}
if (document.readyState === "complete") finish();
else window.addEventListener("load", finish, { once: true });
