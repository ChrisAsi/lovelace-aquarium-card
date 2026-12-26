import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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

test("distribution bundle matches the current build", () => {
  const built = readFileSync(new URL("../dist/aquarium-card.js", import.meta.url));
  const shipped = readFileSync(new URL("../aquarium-card.js", import.meta.url));
  assert.ok(built.equals(shipped), "The distribution bundle is outdated; run npm run build.");
});

test("invalid equipment configurations produce clear errors in the card and editor", () => {
  for (const tag of ["planted-aquarium-card", "planted-aquarium-card-editor"]) {
    const element = document.createElement(tag);
    assert.throws(() => element.setConfig({ equipment: [{ type: "filtre" }] }), /Invalid equipment type "filtre" at index 0/);
    assert.throws(() => element.setConfig({ equipment: [{ type: "constructor" }] }), /Invalid equipment type/);
    assert.throws(() => element.setConfig({ equipment: [null] }), /Invalid equipment entry at index 0/);
    assert.throws(() => element.setConfig({ equipment: {} }), /Equipment must be a list/);
    assert.doesNotThrow(() => element.setConfig({ equipment: [{}, { type: "" }, { type: "filter" }] }));
  }
});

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

test("all snail species have routes up both walls in every tank shape", async () => {
  for (const tankShape of ["rectangle", "square", "bowl"]) {
    for (const size of [50, 100, 150]) {
      const livestock = ["nerite_snail", "mystery_snail", "assassin_snail"].map((type) => ({ type, count: 2, size }));
      const card = await createCard({ tank_shape: tankShape, livestock });
      const styles = card.constructor.styles.cssText;
      assert.match(styles, /@keyframes snail-wall-crawl/);
      assert.match(styles, /animation: snail-wall-crawl 600s linear infinite/);
      assert.match(styles, /transform: var\(--left-top-up\)/);
      assert.match(styles, /transform: var\(--right-top-up\)/);
      assert.match(styles, /\.snail-motion \{ animation: none !important; \}/);
      for (const [groupIndex, { type }] of livestock.entries()) {
        const snails = [...card.shadowRoot.querySelectorAll(`[data-livestock="${type}"] .snail-motion`)];
        assert.equal(snails.length, 2);
        assert.deepEqual(snails.map((snail) => parseFloat(snail.style.getPropertyValue("animation-delay"))), [groupIndex === 0 ? 0 : -groupIndex * 95, -groupIndex * 95 - 300]);
        const position = (name) => {
          const value = snails[0].style.getPropertyValue(name);
          const match = /translate\(([-\d.]+)px, ([-\d.]+)px\) rotate\(([-\d.]+)deg\)/.exec(value);
          assert.ok(match, `${tankShape} ${type} ${name}`);
          return match.slice(1).map(Number);
        };
        const [leftTopX, leftTopY, leftTopAngle] = position("--left-top-up");
        const [leftBottomX, leftBottomY] = position("--left-bottom-up");
        const [rightTopX, rightTopY, rightTopAngle] = position("--right-top-up");
        const [rightBottomX, rightBottomY] = position("--right-bottom-up");
        assert.ok(leftTopX < rightTopX && leftBottomX < rightBottomX);
        assert.ok(leftTopY < leftBottomY && rightTopY < rightBottomY);
        assert.ok(leftTopAngle > 0 && rightTopAngle < 0);
        if (tankShape === "bowl") {
          assert.ok(leftTopX < leftBottomX && rightTopX > rightBottomX);
        } else {
          assert.equal(leftTopX, leftBottomX);
          assert.equal(rightTopX, rightBottomX);
        }
      }
      card.remove();
    }
  }
});

test("tank illustration defaults to visible and can be hidden without hiding controls", async () => {
  const calls = [];
  const hass = { states: { "switch.filter": { state: "on", attributes: {} } }, callService: (...args) => { calls.push(args); } };
  const equipment = [{ type: "filter", entity: "switch.filter" }];
  const card = await createCard({ equipment, controls_position: "right", livestock: [{ type: "tetra" }] }, hass);
  observers.at(-1).resize(400, 170);
  await flush(card);
  assert.ok(card.shadowRoot.querySelector(".scene svg"));
  card.setConfig({ equipment, controls_position: "right", livestock: [{ type: "tetra" }], show_tank: false });
  await flush(card);
  assert.equal(card.shadowRoot.querySelector(".scene"), null);
  assert.ok(card.shadowRoot.querySelector(".content.controls-bottom"));
  const control = card.shadowRoot.querySelector('.controls button[role="switch"]');
  assert.ok(control);
  control.click();
  await flush(card);
  assert.deepEqual(calls[0], ["switch", "turn_off", { entity_id: "switch.filter" }]);
  card.setConfig({ equipment, show_tank: true });
  await flush(card);
  assert.ok(card.shadowRoot.querySelector(".scene svg"));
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
  assert.equal(card.shadowRoot.querySelector(".more-controls").textContent, "Equipment (2)");
  assert.equal(dialog.querySelector("h3").textContent, "Equipments");
  const controls = [...dialog.querySelectorAll(".control")];
  assert.deepEqual(controls.map((control) => control.querySelector("strong").textContent), ["Main filter", "Heater"]);
  assert.ok(controls.every((control) => control.querySelector("ha-icon")?.icon));
});

test("unavailable equipment replaces each control with a visible status and recovers", async () => {
  for (const controlType of ["allow", "view", "more_info"]) {
    const calls = [];
    const hass = { states: { "switch.filter": { state: "on", attributes: {} } }, callService: (...args) => { calls.push(args); } };
    const card = await createCard({ equipment: [{ type: "filter", name: "Filter", entity: "switch.filter", label: "icon", control_type: controlType }], controls_position: "right" }, hass);
    observers.at(-1).resize(500, 500);
    await flush(card);
    assert.ok(card.shadowRoot.querySelector(".controls .control"));
    for (const state of ["unavailable", "unknown", undefined]) {
      card.hass = { ...hass, states: state ? { "switch.filter": { state, attributes: {} } } : {} };
      await flush(card);
      const control = card.shadowRoot.querySelector(".controls .control");
      const status = control.querySelector(".control-status.unavailable");
      assert.equal(status.textContent, "Unavailable");
      assert.equal(status.getAttribute("aria-label"), "Filter: Unavailable");
      assert.equal(control.querySelector("button"), null);
      assert.equal(card.shadowRoot.querySelector('[data-equipment="filter"]').getAttribute("data-state"), "unavailable");
    }
    card.hass = hass;
    await flush(card);
    const control = card.shadowRoot.querySelector(".controls .control");
    assert.equal(control.querySelector(".control-status.unavailable"), null);
    if (controlType === "allow") assert.ok(control.querySelector('button[role="switch"]'));
    if (controlType === "view") assert.equal(control.querySelector(".control-status").textContent, "On");
    if (controlType === "more_info") assert.ok(control.querySelector(".more-info"));
    assert.deepEqual(calls, []);
    card.remove();
  }
});

test("the Equipment button and dialog show unavailable equipment", async () => {
  const hass = { states: { "switch.filter": { state: "unavailable", attributes: {} }, "switch.heater": { state: "on", attributes: {} } }, callService() {} };
  const equipment = [
    { type: "filter", name: "Filter", entity: "switch.filter", label: "icon" },
    { type: "heater", name: "Heater", entity: "switch.heater" },
  ];
  const card = await createCard({ equipment, controls_position: "right" }, hass);
  assert.equal(card.shadowRoot.querySelector(".more-controls").textContent, "Equipment (2) - 1 unavailable");
  const controls = card.shadowRoot.querySelectorAll("dialog .control");
  assert.equal(controls[0].querySelector("strong").textContent, "Filter");
  assert.equal(controls[0].querySelector(".control-status.unavailable").textContent, "Unavailable");
  assert.equal(controls[0].querySelector("button"), null);
  assert.ok(controls[1].querySelector('button[role="switch"]'));
  card.hass = { ...hass, states: { ...hass.states, "switch.filter": { state: "off", attributes: {} } } };
  await flush(card);
  assert.doesNotMatch(card.shadowRoot.querySelector(".more-controls").textContent, /unavailable/);
  assert.ok(card.shadowRoot.querySelector('dialog .control button[role="switch"]'));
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

test("maintenance errors clear when the selected helper changes", async () => {
  const states = {
    "input_datetime.old": { state: "unknown", attributes: { has_date: true } },
    "input_datetime.new": { state: "unknown", attributes: { has_date: true } },
  };
  const hass = { config: { time_zone: "UTC" }, states, callService: async () => { throw new Error("failed"); } };
  const card = await createCard({ show_maintenance: true, maintenance_entity: "input_datetime.old" }, hass);
  card.shadowRoot.querySelector(".maintenance button").click();
  await flush(card);
  assert.match(card.shadowRoot.querySelector(".maintenance").textContent, /Could not reset/);
  card.setConfig({ show_maintenance: true, maintenance_entity: "input_datetime.old", name: "Renamed" });
  await flush(card);
  assert.match(card.shadowRoot.querySelector(".maintenance").textContent, /Could not reset/);
  card.setConfig({ show_maintenance: true, maintenance_entity: "input_datetime.new" });
  await flush(card);
  assert.match(card.shadowRoot.querySelector(".maintenance").textContent, /not set/);
});

test("a late maintenance failure does not affect a newly selected helper", async () => {
  let rejectCall;
  const states = {
    "input_datetime.old": { state: "unknown", attributes: { has_date: true } },
    "input_datetime.new": { state: "unknown", attributes: { has_date: true } },
  };
  const hass = { config: { time_zone: "UTC" }, states, callService: () => new Promise((resolve, reject) => { rejectCall = reject; }) };
  const card = await createCard({ show_maintenance: true, maintenance_entity: "input_datetime.old" }, hass);
  card.shadowRoot.querySelector(".maintenance button").click();
  card.setConfig({ show_maintenance: true, maintenance_entity: "input_datetime.new" });
  rejectCall(new Error("failed"));
  await flush(card);
  assert.match(card.shadowRoot.querySelector(".maintenance").textContent, /not set/);
  assert.equal(card.shadowRoot.querySelector(".maintenance button").disabled, false);
});

test("editor section descriptions remain in the collapsed and expanded headers", async () => {
  const editor = document.createElement("planted-aquarium-card-editor");
  editor.setConfig({ equipment: [], livestock: [] });
  document.body.append(editor);
  await flush(editor);
  const sections = [...editor.shadowRoot.querySelectorAll("details.section")];
  assert.equal(sections.length, 7);
  for (const section of sections) {
    assert.equal(section.open, false);
    const summary = section.querySelector("summary");
    const description = summary.querySelector(".section-description");
    assert.match(description.textContent, /^Edit .+\.$/);
    section.open = true;
    assert.equal(summary.querySelector(".section-description"), description);
  }
});

test("editor updates current equipment and tank settings", async () => {
  const editor = document.createElement("planted-aquarium-card-editor");
  editor.setConfig({ equipment: [], livestock: [] });
  document.body.append(editor);
  await flush(editor);
  let config;
  editor.addEventListener("config-changed", (event) => { config = event.detail.config; });
  const showTank = [...editor.shadowRoot.querySelectorAll('input[type="checkbox"]')].find((input) => input.parentElement.textContent.includes("Show tank illustration"));
  assert.equal(showTank.checked, true);
  showTank.checked = false;
  showTank.dispatchEvent(new Event("change", { bubbles: true }));
  await flush(editor);
  assert.equal(config.show_tank, false);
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