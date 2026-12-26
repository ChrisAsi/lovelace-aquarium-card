import assert from "node:assert/strict";
import { after, afterEach, test } from "node:test";
import { Window } from "happy-dom";

const window = new Window({ url: "http://localhost/lovelace/home" });
for (const name of ["window", "document", "customElements", "HTMLElement", "Element", "Document", "ShadowRoot", "CSSStyleSheet", "Node", "CustomEvent", "Event", "KeyboardEvent", "MutationObserver"]) {
  globalThis[name] = name === "window" ? window : window[name];
}

const observers = [];
globalThis.ResizeObserver = class {
  constructor(callback) {
    this.callback = callback;
    this.observations = 0;
    this.disconnects = 0;
    observers.push(this);
  }
  observe() { this.observations++; }
  disconnect() { this.disconnects++; }
  resize(width, height) { this.callback([{ contentRect: { width, height } }]); }
};

await import("../dist/aquarium-card.js");

const flush = async (element) => {
  await element.updateComplete;
  await new Promise((resolve) => setImmediate(resolve));
  await element.updateComplete;
};

const createCard = async (config = {}, hass = { states: {}, callService() {} }) => {
  const card = document.createElement("planted-aquarium-card");
  card.setConfig(config);
  card.hass = hass;
  document.body.append(card);
  await flush(card);
  return card;
};

afterEach(() => {
  document.body.replaceChildren();
  observers.length = 0;
  window.history.replaceState(null, "", "/lovelace/home");
});

after(() => window.happyDOM.abort());

test("renders current equipment and livestock settings and defaults to an empty tank", async () => {
  const hass = { states: { "switch.filter": { state: "on", attributes: {} } }, callService() {} };
  const card = await createCard({}, hass);
  assert.equal(card.shadowRoot.querySelector("[data-livestock]"), null);
  assert.equal(card.shadowRoot.querySelector("[data-equipment]"), null);

  card.setConfig({ livestock: [{ type: "tetra", count: 2 }], equipment: [{ type: "filter", entity: "switch.filter" }] });
  await flush(card);
  assert.equal(card.shadowRoot.querySelectorAll('[data-livestock="tetra"] .livestock-motion').length, 2);
  assert.equal(card.shadowRoot.querySelector('[data-equipment="filter"]').getAttribute("data-state"), "on");
});

test("resumes observing dimensions after reconnecting", async () => {
  const card = await createCard();
  const observer = observers[0];
  assert.equal(observer.observations, 1);
  card.remove();
  assert.equal(observer.disconnects, 1);
  document.body.append(card);
  await flush(card);
  assert.equal(observer.observations, 2);
  observer.resize(400, 300);
  await flush(card);
  assert.equal(card.cardWidth, 400);
  assert.equal(card.cardHeight, 300);
});

test("Equipment dialog shows names and icons regardless of inline label settings", async () => {
  const equipment = [
    { type: "filter", name: "Main filter", entity: "switch.filter", label: "icon" },
    { type: "heater", name: "Heater", entity: "switch.heater", label: "name" },
  ];
  const hass = { states: { "switch.filter": { state: "on", attributes: {} }, "switch.heater": { state: "off", attributes: {} } }, callService() {} };
  const card = await createCard({ equipment, controls_position: "right" }, hass);
  const dialog = card.shadowRoot.querySelector("dialog");
  assert.ok(dialog);
  assert.match(card.shadowRoot.querySelector(".more-controls").textContent, /Equipments/);
  assert.equal(dialog.querySelector("h3").textContent, "Equipments");
  const controls = [...dialog.querySelectorAll(".control")];
  assert.deepEqual(controls.map((control) => control.querySelector("strong").textContent), ["Main filter", "Heater"]);
  assert.ok(controls.every((control) => control.querySelector("ha-icon")?.icon));
});

test("equipment service failures are visible in the dialog and pending calls cannot repeat", async () => {
  let rejectCall;
  const calls = [];
  const hass = {
    states: { "switch.filter": { state: "off", attributes: {} } },
    callService: (...args) => { calls.push(args); return new Promise((resolve, reject) => { rejectCall = reject; }); },
  };
  const card = await createCard({ equipment: [{ type: "filter", name: "Filter", entity: "switch.filter" }], controls_position: "right" }, hass);
  let button = card.shadowRoot.querySelector('dialog button[role="switch"]');
  button.click();
  await flush(card);
  button = card.shadowRoot.querySelector('dialog button[role="switch"]');
  assert.equal(button.disabled, true);
  button.click();
  assert.deepEqual(calls, [["switch", "turn_on", { entity_id: "switch.filter" }]]);
  rejectCall(new Error("unavailable"));
  await flush(card);
  assert.match(card.shadowRoot.querySelector('dialog [role="alert"]').textContent, /Could not control Filter/);
  assert.equal(card.shadowRoot.querySelector('dialog button[role="switch"]').disabled, false);
  card.shadowRoot.querySelector('dialog [aria-label="Dismiss error"]').click();
  await flush(card);
  assert.equal(card.shadowRoot.querySelector('dialog [role="alert"]'), null);
});

test("tank toggle failures are visible and successful retries clear the error", async () => {
  let fail = true;
  const calls = [];
  const hass = { states: {}, callService: async (...args) => { calls.push(args); if (fail) throw new Error("failed"); } };
  const card = await createCard({ tank_click_action: "toggle", tank_click_entity: "switch.tank" }, hass);
  card.shadowRoot.querySelector(".scene svg").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  await flush(card);
  assert.match(card.shadowRoot.querySelector('[role="alert"]').textContent, /Could not control switch.tank/);
  fail = false;
  card.shadowRoot.querySelector(".scene svg").dispatchEvent(new Event("click", { bubbles: true }));
  await flush(card);
  assert.equal(card.shadowRoot.querySelector('[role="alert"]'), null);
  assert.deepEqual(calls[1], ["homeassistant", "toggle", { entity_id: "switch.tank" }]);
});

test("tank actions open more info and navigate only within Home Assistant", async () => {
  const card = await createCard({ tank_click_action: "more_info", tank_click_entity: "sensor.tank" });
  let entityId;
  card.addEventListener("hass-more-info", (event) => { entityId = event.detail.entityId; });
  card.shadowRoot.querySelector(".scene svg").dispatchEvent(new Event("click", { bubbles: true }));
  assert.equal(entityId, "sensor.tank");
  let navigationEvents = 0;
  const onNavigation = () => { navigationEvents++; };
  window.addEventListener("location-changed", onNavigation);
  card.setConfig({ tank_click_action: "navigate", tank_click_path: "/lovelace/aquarium" });
  await flush(card);
  card.shadowRoot.querySelector(".scene svg").dispatchEvent(new Event("click", { bubbles: true }));
  assert.equal(window.location.pathname, "/lovelace/aquarium");
  assert.equal(navigationEvents, 1);
  card.setConfig({ tank_click_action: "navigate", tank_click_path: "https://example.com/" });
  await flush(card);
  card.shadowRoot.querySelector(".scene svg").dispatchEvent(new Event("click", { bubbles: true }));
  assert.equal(navigationEvents, 1);
  window.removeEventListener("location-changed", onNavigation);
});

test("maintenance status uses the helper date, placement and reset service", async () => {
  const today = new Date().toISOString().slice(0, 10);
  const twoDaysAgo = new Date(Date.parse(`${today}T00:00:00Z`) - 2 * 86400000).toISOString().slice(0, 10);
  const calls = [];
  const hass = { config: { time_zone: "UTC" }, states: { "input_datetime.tank": { state: twoDaysAgo, attributes: { has_date: true } } }, callService: (...args) => { calls.push(args); } };
  const card = await createCard({}, hass);
  assert.equal(card.shadowRoot.querySelector(".maintenance"), null);
  card.setConfig({ show_maintenance: true, maintenance_entity: "input_datetime.tank", maintenance_position: "bottom" });
  await flush(card);
  assert.match(card.shadowRoot.querySelector(".maintenance").textContent, /2 days since last maintenance/);
  assert.ok(card.shadowRoot.querySelector(".content").nextElementSibling.classList.contains("maintenance"));
  card.shadowRoot.querySelector(".maintenance button").click();
  await flush(card);
  assert.deepEqual(calls[0], ["input_datetime", "set_datetime", { entity_id: "input_datetime.tank", date: today }]);
  card.hass = { ...hass, states: { "input_datetime.tank": { state: "unavailable", attributes: { has_date: true } } } };
  await flush(card);
  assert.match(card.shadowRoot.querySelector(".maintenance").textContent, /unavailable/);
  assert.equal(card.shadowRoot.querySelector(".maintenance button").disabled, true);
});

test("maintenance reports reset failures and rejects time-only helpers", async () => {
  const hass = { config: { time_zone: "UTC" }, states: { "input_datetime.tank": { state: "unknown", attributes: { has_date: true } } }, callService: async () => { throw new Error("failed"); } };
  const card = await createCard({ show_maintenance: true, maintenance_entity: "input_datetime.tank" }, hass);
  assert.match(card.shadowRoot.querySelector(".maintenance").textContent, /not set/);
  card.shadowRoot.querySelector(".maintenance button").click();
  await flush(card);
  assert.match(card.shadowRoot.querySelector(".maintenance").textContent, /Could not reset maintenance date/);
  card.hass = { ...hass, states: { "input_datetime.tank": { state: "12:00:00", attributes: { has_date: false } } } };
  await flush(card);
  assert.equal(card.shadowRoot.querySelector(".maintenance button").disabled, true);
});

test("editor updates current equipment and tank settings", async () => {
  const editor = document.createElement("planted-aquarium-card-editor");
  editor.setConfig({ equipment: [], livestock: [] });
  document.body.append(editor);
  await flush(editor);
  let config;
  editor.addEventListener("config-changed", (event) => { config = event.detail.config; });
  const action = editor.shadowRoot.querySelector("#tank-click-action");
  assert.equal(action.value, "none");
  action.value = "more_info";
  action.dispatchEvent(new Event("change", { bubbles: true }));
  await flush(editor);
  assert.equal(config.tank_click_action, "more_info");
  assert.ok(editor.shadowRoot.querySelector("ha-entity-picker"));
  editor.shadowRoot.querySelector("#add-equipment").click();
  await flush(editor);
  assert.equal(config.equipment.length, 1);
  assert.ok(editor.shadowRoot.querySelector("#equipment-type-0"));
});