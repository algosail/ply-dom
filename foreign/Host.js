// The document that creates nodes, and the writes a place applies to them.
// putBackend swaps the factory. Nothing here remembers a cursor or a listener map.

import { Nothing, Just } from "@plylang/maybe";

const BOOL_PROPS = new Set(["checked", "selected", "muted"]);

function page() {
  const doc = globalThis.document;
  if (doc == null) throw new Error("no document backend");
  return doc;
}

let backend = {
  element(tag) {
    return page().createElement(tag);
  },
  elementNS(ns, tag) {
    return page().createElementNS(ns, tag);
  },
  text(data) {
    return page().createTextNode(data);
  },
  comment() {
    return page().createComment("");
  },
  view() {
    const doc = page();
    return doc.defaultView == null ? globalThis : doc.defaultView;
  },
};

export function takeBackend() {
  return backend;
}

export function putBackend(next) {
  const previous = backend;
  backend = next;
  return previous;
}

export function makeElement(tag) {
  return backend.element(tag);
}

export function makeElementNS(ns, tag) {
  return backend.elementNS(ns, tag);
}

export function make(ns, tag) {
  if (ns === "") return backend.element(tag);
  return backend.elementNS(ns, tag);
}

export function makeText(data) {
  return backend.text(data);
}

export function makeComment() {
  return backend.comment();
}

export function insertCommentAt(parent, at) {
  const comment = backend.comment();
  const next = parent.childNodes[at];
  if (next == null) parent.appendChild(comment);
  else parent.insertBefore(comment, next);
  return comment;
}

function hasEmptyAttr(node, name) {
  return node.hasAttribute(name) && node.getAttribute(name) === "";
}

export function writeAttr(node, name, value) {
  if (node.getAttribute(name) === value) return;
  node.setAttribute(name, value);
}

export function attrOf(node, name) {
  const value = node.getAttribute(name);
  return value == null ? "" : value;
}

export function lookupAttr(node, name) {
  if (node == null || typeof node.getAttribute !== "function") return Nothing;
  const value = node.getAttribute(name);
  return value == null ? Nothing : Just(value);
}

export function setBoolAttr(node, name, on) {
  if (on === hasEmptyAttr(node, name)) return;
  if (on) node.setAttribute(name, "");
  else node.removeAttribute(name);
}

export function writeValue(node, text) {
  if (node.value !== text) node.value = text;
  if (node.getAttribute("value") !== text) node.setAttribute("value", text);
}

export function setBoolProp(node, name, on) {
  if (node[name] === on && on === hasEmptyAttr(node, name)) return;
  node[name] = on;
  if (on) node.setAttribute(name, "");
  else node.removeAttribute(name);
}

export function writeField(node, name, value) {
  if (node[name] === value) return;
  node[name] = value;
}

export function writeCss(node, name, value) {
  if (node.style[name] === value) return;
  node.style[name] = value;
}

export function writeClass(node, name, on) {
  node.classList.toggle(name, on === true);
}

export function focusNode(node) {
  if (typeof node.focus === "function") node.focus();
}

export function removeAttribute(node, name) {
  const isProp = BOOL_PROPS.has(name);
  const had = node.hasAttribute(name);
  if (!had && !isProp && name !== "value") return;
  if (!had && isProp && node[name] === false) return;
  if (!had && name === "value" && node.value === "") return;
  if (had) node.removeAttribute(name);
  if (isProp) node[name] = false;
  if (name === "value") node.value = "";
}

export function removeStyle(node, name) {
  if (node.style[name] === "") return;
  node.style[name] = "";
}

export function setData(node, data) {
  node.data = data;
}

export function appendChild(parent, child) {
  parent.appendChild(child);
}

export function insertBefore(parent, child, before) {
  parent.insertBefore(child, before);
}

// Indexes into seq whose values rise. A negative value is a node that leaves.
function rising(seq) {
  const piles = [];
  const previous = new Array(seq.length).fill(-1);
  for (let i = 0; i < seq.length; i += 1) {
    const value = seq[i];
    if (value < 0) continue;
    let lo = 0;
    let hi = piles.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (seq[piles[mid]] < value) lo = mid + 1;
      else hi = mid;
    }
    previous[i] = lo > 0 ? piles[lo - 1] : -1;
    if (lo === piles.length) piles.push(i);
    else piles[lo] = i;
  }
  const chosen = [];
  for (let i = piles.length === 0 ? -1 : piles[piles.length - 1]; i >= 0; i = previous[i]) {
    chosen.push(i);
  }
  chosen.reverse();
  return chosen;
}

export function reconcileChildren(parent, nodes) {
  const prev = parent.childNodes;
  const prevLen = prev.length;
  const nextLen = nodes.length;
  let start = 0;
  const prefix = prevLen < nextLen ? prevLen : nextLen;
  while (start < prefix && prev[start] === nodes[start]) start += 1;
  if (start === prevLen && start === nextLen) return;

  const old = new Array(prevLen);
  for (let i = 0; i < prevLen; i += 1) old[i] = prev[i];

  const at = new Map();
  for (let i = 0; i < nextLen; i += 1) at.set(nodes[i], i);

  const seq = new Array(prevLen);
  for (let i = 0; i < prevLen; i += 1) {
    const hit = at.get(old[i]);
    seq[i] = hit === undefined ? -1 : hit;
  }

  const stable = [];
  for (const index of rising(seq)) stable.push(old[index]);
  if (stable.length === 0) {
    parent.replaceChildren(...nodes);
    return;
  }

  const staying = new Set(stable);
  for (let i = prevLen - 1; i >= 0; i -= 1) {
    if (!staying.has(old[i])) parent.removeChild(old[i]);
  }

  let nextStable = 0;
  for (let i = 0; i < nextLen; i += 1) {
    const node = nodes[i];
    if (nextStable < stable.length && node === stable[nextStable]) {
      nextStable += 1;
      continue;
    }
    const anchor = nextStable < stable.length ? stable[nextStable] : null;
    parent.insertBefore(node, anchor);
  }
}

export function removeChild(parent, child) {
  if (child.parentNode === parent) parent.removeChild(child);
}

export function clearChildren(parent) {
  parent.replaceChildren();
}

export function refEqual(left, right) {
  return Object.is(left, right);
}

const eventSnapshots = new WeakMap();

function captureEventSnapshot(event) {
  if (event == null || typeof event !== "object" || eventSnapshots.has(event)) return;
  const target = event.target;
  if (target == null) return;
  eventSnapshots.set(event, {
    value: target.value == null ? "" : String(target.value),
    checked: target.checked === true,
  });
}

export function listen(node, name, act) {
  node.addEventListener(name, (event) => {
    captureEventSnapshot(event);
    act(event);
  });
}

export function addEventListener(node, name, act) {
  const fn = (event) => {
    captureEventSnapshot(event);
    act(event);
  };
  node.addEventListener(name, fn);
  return () => {
    node.removeEventListener(name, fn);
  };
}

export function targetValue(event) {
  const snap = event != null && typeof event === "object" ? eventSnapshots.get(event) : undefined;
  if (snap !== undefined) return snap.value;
  const target = event.target;
  if (target == null || target.value == null) return "";
  return String(target.value);
}

export function eventKey(event) {
  if (event.key == null) return "";
  return String(event.key);
}

export function preventDefault(event) {
  if (event != null && typeof event.preventDefault === "function") event.preventDefault();
}

export function isComposing(event) {
  return event != null && event.isComposing === true;
}

export function cursorOf(node) {
  if (node == null) return 0;
  const at = node.selectionStart;
  if (typeof at === "number" && Number.isFinite(at)) return at;
  const value = node.value;
  return typeof value === "string" ? value.length : 0;
}

export function setInputValue(node, text, at) {
  if (node == null) return;
  const next = String(text ?? "");
  node.value = next;
  if (typeof node.setSelectionRange !== "function") return;
  const place = typeof at === "number" && at >= 0 && at <= next.length ? at : next.length;
  node.setSelectionRange(place, place);
}

export function scrollIntoView(node) {
  if (node != null && typeof node.scrollIntoView === "function") {
    node.scrollIntoView({ block: "nearest" });
  }
}

export function formField(node, name) {
  if (node == null || name === "" || typeof node.closest !== "function") return "";
  const form = node.closest("form");
  if (form == null || form.elements == null) return "";
  const found = form.elements.namedItem(name);
  if (found != null && typeof found.value === "string") return found.value;
  return "";
}

export function lookupFormField(node, name) {
  if (node == null || name === "" || typeof node.closest !== "function") return Nothing;
  const form = node.closest("form");
  if (form == null || form.elements == null) return Nothing;
  const found = form.elements.namedItem(name);
  if (found != null && typeof found.value === "string") return Just(found.value);
  return Nothing;
}

export function isBrowser() {
  return typeof document !== "undefined";
}

export function targetChecked(event) {
  const snap = event != null && typeof event === "object" ? eventSnapshots.get(event) : undefined;
  if (snap !== undefined) return snap.checked;
  const target = event.target;
  return target != null && target.checked === true;
}

export function childAt(node, index) {
  const child = node.childNodes[index];
  if (child == null) return Nothing;
  return Just(child);
}

export function isElementNode(node) {
  return node.nodeType === 1;
}

export function isTextNode(node) {
  return node.nodeType === 3;
}

export function tagOf(node) {
  return node.localName;
}

const HTML = "http://www.w3.org/1999/xhtml";

export function nsOf(node) {
  const ns = node.namespaceURI;
  if (ns == null || ns === HTML) return "";
  return ns;
}

export function textData(node) {
  return node.data == null ? "" : String(node.data);
}

export function splitText(node, at) {
  return node.splitText(at);
}

function opened(value) {
  if (value != null && value.$$tag === "Just") return value.value;
  return null;
}

export function parentOf(node) {
  const parent = node.parentNode;
  if (parent == null) return Nothing;
  return Just(parent);
}

export function pageX(event) {
  const x = event.pageX;
  return typeof x === "number" ? x : 0;
}

export function pageY(event) {
  const y = event.pageY;
  return typeof y === "number" ? y : 0;
}

export function arrangeBefore(parent, anchor, prior, nodes) {
  const end = opened(anchor);
  const want = new Set(nodes);
  for (const node of prior) {
    if (!want.has(node) && node.parentNode === parent) parent.removeChild(node);
  }
  if (end == null) {
    for (const node of nodes) parent.appendChild(node);
    return;
  }
  let cursor = end;
  for (let i = nodes.length - 1; i >= 0; i -= 1) {
    const node = nodes[i];
    if (node.nextSibling !== cursor) parent.insertBefore(node, cursor);
    cursor = node;
  }
}

export function insertCommentAfter(node) {
  const comment = backend.comment();
  const parent = node.parentNode;
  if (parent == null) return comment;
  parent.insertBefore(comment, node.nextSibling);
  return comment;
}

export function reconcileRange(parent, anchor, prior, nodes) {
  const end = opened(anchor);
  const owned = new Set(prior);
  for (const node of nodes) owned.add(node);
  if (end != null) owned.add(end);
  let foreign = false;
  for (const child of parent.childNodes) {
    if (!owned.has(child)) {
      foreign = true;
      break;
    }
  }
  if (!foreign) {
    reconcileChildren(parent, nodes);
    if (end != null && parent.lastChild !== end) parent.appendChild(end);
    return;
  }
  arrangeBefore(parent, anchor, prior, nodes);
}

export function onAnimationFrame(act) {
  const view = backend.view();
  let live = true;
  let last = 0;
  let ticks = 0;
  const step = (now) => {
    if (!live) return;
    ticks += 1;
    const stamp = typeof now === "number" ? now : 0;
    let delta = ticks === 1 ? 0 : stamp - last;
    if (ticks > 1 && delta <= 0) delta = 16;
    last = stamp;
    act(delta);
    if (live) view.requestAnimationFrame(step);
  };
  view.requestAnimationFrame(step);
  return () => {
    live = false;
  };
}

export function trackPointer(act) {
  const view = backend.view();
  const fn = (event) => {
    act(event);
  };
  view.addEventListener("mousemove", fn);
  return () => {
    view.removeEventListener("mousemove", fn);
  };
}

export function replaceNode(fresh, old) {
  const parent = old.parentNode;
  if (parent == null) return;
  parent.insertBefore(fresh, old);
  parent.removeChild(old);
}

export function removeMissingChildren(parent, nodes) {
  const keep = new Set(nodes);
  const kids = [...parent.childNodes];
  for (const child of kids) {
    if (!keep.has(child)) parent.removeChild(child);
  }
}
