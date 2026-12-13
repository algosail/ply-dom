// hydrate claims the nodes render wrote. plylang test has no document.
import assert from "node:assert/strict";
import { Window } from "happy-dom";
import { read } from "@plylang/refs";
import { perform } from "@plylang/effect";
import { sampleAt } from "@plylang/reactive/Behavior";
import { clock } from "@plylang/reactive/Now";
import { occurrences } from "@plylang/reactive/Stream";
import { putBackend } from "../foreign/Host.js";
import { events } from "../dist/Core/Element.js";
import { event, keyOf, pageCoords } from "../dist/Internal/EventRegistry.js";
import { windowMouseMoves } from "../dist/Runtime/Events.js";
import { hydrateComponent, hydrateHtml, renderComponent, renderHtml } from "../dist/Core/Component.js";
import { acted, box as eventBox, branched, changeFirst, checkFirst, clockFace, enterField, gate, keyedField, logged, other, posted, shelf, stateFirst, streamFirst, swapped } from "../dist/Test/Probe.js";
import { field, heardRows, shown } from "../dist/Test/Sample.js";

function render(value) {
  if (value.$$tag === "Component") return renderComponent(value);
  return renderHtml(value);
}

function hydrate(node, value) {
  if (value.$$tag === "Component") return hydrateComponent(node, value);
  return hydrateHtml(node, value);
}

const win = new Window();
const document = win.document;
putBackend({
  element(tag) {
    return document.createElement(tag);
  },
  elementNS(ns, tag) {
    return document.createElementNS(ns, tag);
  },
  text(data) {
    return document.createTextNode(data);
  },
  comment() {
    return document.createComment("");
  },
  view() {
    return win;
  },
});

function mount(component) {
  const host = document.createElement("div");
  document.body.appendChild(host);
  host.innerHTML = render(component);
  const node = host.firstChild;
  perform(hydrate(node, component));
  return node;
}

const plus = shown();
const plusNode = mount(plus);
const plusButtons = plusNode.querySelectorAll("button");
plusButtons[0].click();
plusButtons[0].click();
assert.equal(plusNode.childNodes[1].data, "2");
assert.equal(sampleAt(plus.out.count, clock()), 2);

const both = shown();
const bothNode = mount(both);
const bothButtons = bothNode.querySelectorAll("button");
bothButtons[0].click();
bothButtons[1].click();
assert.equal(bothNode.childNodes[1].data, "0");
assert.equal(sampleAt(both.out.count, clock()), 0);

const box = field();
const input = mount(box);
input.value = "a@b.c";
input.dispatchEvent(new win.Event("input", { bubbles: true }));
assert.equal(sampleAt(box.out.value, clock()), "a@b.c");

function fill(paired, text) {
  assert.equal(paired.edits, paired.again);
  const node = mount(paired.view);
  node.value = text;
  node.dispatchEvent(new win.Event("input", { bubbles: true }));
  assert.equal(sampleAt(paired.text, clock()), text);
  const hits = occurrences(paired.edits);
  assert.equal(hits.length, 1);
  assert.equal(hits[0].value, text);
  assert.equal(occurrences(paired.again).length, 1);
}

fill(stateFirst(), "a@b.c");
fill(streamFirst(), "z");

function mark(flagged) {
  assert.equal(flagged.changes, flagged.again);
  const node = mount(flagged.view);
  node.checked = true;
  node.value = "yes";
  node.dispatchEvent(new win.Event("change", { bubbles: true }));
  assert.equal(sampleAt(flagged.flag, clock()), true);
  const hits = occurrences(flagged.changes);
  assert.equal(hits.length, 1);
  assert.equal(hits[0].value, "yes");
  assert.equal(occurrences(flagged.again).length, 1);
}

mark(checkFirst());
mark(changeFirst());

const sent = posted();
assert.equal(sent.sends, sent.again);
const form = mount(sent.view);
form.dispatchEvent(new win.Event("submit", { bubbles: true, cancelable: true }));
assert.equal(occurrences(sent.sends).length, 1);

const fieldKeys = keyedField();
assert.equal(fieldKeys.keys, fieldKeys.again);
const keyNode = mount(fieldKeys.view);
keyNode.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
const keyHits = occurrences(fieldKeys.keys);
assert.equal(keyHits.length, 1);
assert.equal(keyHits[0].value, "Enter");

const rows = heardRows();
const listHost = document.createElement("ul");
document.body.appendChild(listHost);
listHost.innerHTML = render(rows.view);
const kept = listHost.children[1];
const dropped = listHost.children[0];
perform(hydrate(listHost, rows.view));
rows.push([1]);
assert.equal(listHost.children.length, 1);
assert.equal(listHost.children[0], kept);
assert.notEqual(listHost.children[0], dropped);

const heard = heardRows();
const goneHost = document.createElement("ul");
document.body.appendChild(goneHost);
goneHost.innerHTML = render(heard.view);
perform(hydrate(goneHost, heard.view));
goneHost.children[1].querySelectorAll("button")[2].click();
const hits = occurrences(heard.gone);
assert.equal(hits.length, 1);
assert.equal(hits[0].value, 1);

const surface = eventBox();
const dbl = event(events(surface), "dblclick");
const blur = event(events(surface), "blur");
const down = event(events(surface), "mousedown");
const up = event(events(surface), "mouseup");
const keys = event(events(surface), "keydown");
const surfaceNode = mount(surface);
surfaceNode.dispatchEvent(new win.MouseEvent("dblclick", { bubbles: true }));
surfaceNode.dispatchEvent(new win.FocusEvent("blur", { bubbles: true }));
surfaceNode.dispatchEvent(new win.MouseEvent("mousedown", { bubbles: true }));
surfaceNode.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true }));
surfaceNode.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
assert.equal(occurrences(dbl).length, 1);
assert.equal(occurrences(blur).length, 1);
assert.equal(occurrences(down).length, 1);
assert.equal(occurrences(up).length, 1);
assert.equal(keyOf(occurrences(keys)[0].value), "Enter");

const entry = enterField();
const entryNode = mount(entry);
entryNode.value = "abc";
entryNode.blur();
entryNode.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
assert.equal(entryNode.value, "");
assert.equal(document.activeElement, entryNode);

const cursor = windowMouseMoves();
occurrences(cursor);
const move = new win.MouseEvent("mousemove", { bubbles: true });
move.pageX = 12;
move.pageY = 34;
win.dispatchEvent(move);
const moved = occurrences(cursor);
assert.equal(moved.length, 1);
const point = pageCoords(moved[0].value);
assert.equal(point.x, move.pageX);
assert.equal(point.y, move.pageY);
assert.equal(point.x, 12);
assert.equal(point.y, 34);

const board = shelf();
const boardHost = document.createElement("div");
document.body.appendChild(boardHost);
boardHost.innerHTML = render(board.view);
const boardNode = boardHost.firstChild;
const boardStop = perform(hydrate(boardNode, board.view));
const boardButton = boardNode.querySelector("button");
board.push(["a"]);
assert.equal(boardButton.isConnected, true);
assert.equal(boardNode.querySelectorAll("span").length, 1);
board.push(["a", "c"]);
const spans = boardNode.querySelectorAll("span");
assert.equal(spans.length, 2);
const anchor = [...boardNode.childNodes].find((node) => node.nodeType === 8);
assert.equal(spans[1].nextSibling, anchor);
assert.equal(boardNode.firstChild, boardButton);
perform(boardStop);
board.push(["a", "c", "d"]);
assert.equal(boardNode.querySelectorAll("span").length, 2);

const replaced = swapped();
const swapHost = document.createElement("div");
document.body.appendChild(swapHost);
swapHost.innerHTML = render(replaced.view);
const oldButton = swapHost.firstChild;
perform(hydrate(oldButton, replaced.view));
oldButton.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
assert.equal(occurrences(replaced.clicks).length, 1);
replaced.push(other());
assert.equal(oldButton.isConnected, false);
oldButton.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
assert.equal(occurrences(replaced.clicks).length, 1);
assert.equal(swapHost.querySelector("button").textContent, "two");

function tick() {
  return new Promise((resolve) => setImmediate(resolve));
}

const face = clockFace();
const faceHost = document.createElement("div");
document.body.appendChild(faceHost);
faceHost.innerHTML = render(face);
const faceNode = faceHost.firstChild;
const before = faceNode.textContent;
const stop = perform(hydrate(faceNode, face));
let mid = before;
for (let i = 0; i < 8 && mid === before; i += 1) {
  await tick();
  mid = faceNode.textContent;
}
assert.notEqual(mid, before);
perform(stop);
await tick();
await tick();
assert.equal(faceNode.textContent, mid);

const gated = gate();
assert.equal(render(gated.view), "<div></div>");
const gateHost = mount(gated.view);
assert.equal(gateHost.querySelector("button"), null);
gated.push(true);
assert.equal(render(gated.view), "<div><button>Save</button></div>");
const save = gateHost.querySelector("button");
assert.equal(save.textContent, "Save");
save.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
assert.equal(occurrences(gated.clicks).length, 1);
gated.push(false);
assert.equal(save.isConnected, false);
save.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
assert.equal(occurrences(gated.clicks).length, 1);
assert.equal(gateHost.querySelector("button"), null);
gated.push(true);
const again = gateHost.querySelector("button");
again.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
assert.equal(occurrences(gated.clicks).length, 2);

const mode = branched();
assert.equal(render(mode.view), "<button>idle</button>");
const modeHost = document.createElement("div");
document.body.appendChild(modeHost);
modeHost.innerHTML = render(mode.view);
const idleButton = modeHost.firstChild;
perform(hydrate(idleButton, mode.view));
idleButton.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
assert.equal(occurrences(mode.said)[0].value, "idle");
mode.push({ $$tag: "Busy", value: 4 });
assert.equal(idleButton.isConnected, false);
assert.equal(render(mode.view), "<button>4</button>");
const busyButton = modeHost.querySelector("button");
assert.equal(busyButton.textContent, "4");
idleButton.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
assert.equal(occurrences(mode.said).length, 1);
busyButton.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
assert.equal(occurrences(mode.said)[1].value, "4");
mode.push({ $$tag: "Idle" });
const idleAgain = modeHost.querySelector("button");
assert.equal(idleAgain.textContent, "idle");
idleAgain.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
assert.equal(occurrences(mode.said)[2].value, "idle");

const log = logged();
assert.equal(render(log.view), "<button>go</button>");
const logHost = document.createElement("div");
document.body.appendChild(logHost);
logHost.innerHTML = render(log.view);
const logNode = logHost.firstChild;
const logStop = perform(hydrate(logNode, log.view));
log.push("one");
assert.equal(occurrences(log.seen)[0].value, "one");
perform(logStop);
log.push("two");
assert.equal(occurrences(log.seen).length, 1);

const actedView = acted();
assert.equal(render(actedView.view), "<button>go</button>");
assert.equal(read(actedView.node).$$tag, "Nothing");
const actHost = document.createElement("div");
document.body.appendChild(actHost);
actHost.innerHTML = render(actedView.view);
const actNode = actHost.firstChild;
const actStop = perform(hydrate(actNode, actedView.view));
assert.equal(read(actedView.node).value, actNode);
assert.equal(occurrences(actedView.seen)[0].value, "mount");
perform(actStop);
assert.equal(occurrences(actedView.seen)[1].value, "gone");
