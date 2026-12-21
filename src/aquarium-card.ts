import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";

type AquariumControl = "light" | "filter" | "co2";
type TankShape = "square" | "rectangle" | "bowl";
type SubstrateType = "sand" | "gravel";
type AquariumVisibilityOption = "show_fish" | "show_plants" | "show_substrate" | "show_sand" | "show_gravel" | "show_shrimp" | "show_betta";
type AquariumColorOption = "sand_color" | "gravel_color" | "betta_color";
type AquariumCountOption = "fish_count" | "shrimp_count";

interface AquariumCardConfig {
  type?: string;
  name?: string;
  show_title?: boolean;
  controls_position?: "bottom" | "right";
  show_fish?: boolean;
  fish_count?: number;
  show_plants?: boolean;
  show_substrate?: boolean;
  show_sand?: boolean;
  show_gravel?: boolean;
  sand_color?: string;
  gravel_color?: string;
  substrate_type?: SubstrateType;
  substrate_color?: string;
  show_shrimp?: boolean;
  shrimp_count?: number;
  show_betta?: boolean;
  betta_color?: string;
  tank_shape?: TankShape;
  entities?: Partial<Record<AquariumControl, string>>;
}

interface AquariumSceneOptions {
  lightOn: boolean;
  filterOn: boolean;
  co2On: boolean;
  showFilter: boolean;
  showCo2: boolean;
  showFish: boolean;
  showPlants: boolean;
  showShrimp: boolean;
  showSand: boolean;
  showGravel: boolean;
  sandColor: string;
  gravelColor: string;
  fishCount: number;
  fishColors: string[];
  shrimpCount: number;
  shrimpColors: string[];
  showBetta: boolean;
  bettaColor: string;
  tankShape: TankShape;
  substrateType: SubstrateType;
  substrateColor: string;
}

interface HassEntity {
  state: string;
  attributes: { friendly_name?: string; [key: string]: unknown };
}

interface HomeAssistant {
  states: Record<string, HassEntity>;
  callService: (domain: string, service: string, data: Record<string, unknown>) => Promise<unknown> | void;
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

const CONTROL_LABELS: Record<AquariumControl, string> = {
  light: "Light",
  filter: "Filter",
  co2: "CO₂",
};

const FISH_COLORS = ["#e6a354", "#65b9a2", "#e17f5f", "#d8c65c", "#8a9bda", "#ef91a8"];
const SHRIMP_COLORS = ["#d84e4e", "#ed7a42", "#d84e83", "#bb5540"];

function boundedCount(value: number | undefined, fallback: number, maximum: number): number {
  return Number.isFinite(value) ? Math.min(maximum, Math.max(1, Math.floor(value as number))) : fallback;
}

@customElement("planted-aquarium-card")
export class PlantedAquariumCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: AquariumCardConfig;
  private fishColors: string[] = [];
  private shrimpColors: string[] = [];

  static getStubConfig(): AquariumCardConfig {
    return { name: "Planted aquarium", show_title: true, entities: {} };
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("planted-aquarium-card-editor");
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
      min-height: 0;
      min-width: 0;
      color: var(--primary-text-color, #173b37);
      container-type: inline-size;
      --water-top: #b7e5d7;
      --water-bottom: #3e8b79;
      --leaf: #397c55;
      --leaf-light: #76a96a;
      --sand: #d3bb88;
      --co2: #272d2c;
      --co2-accent: #d2e27a;
      --control-off: #e7e9dc;
      font-family: var(--primary-font-family, "Trebuchet MS", sans-serif);
    }
    ha-card {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      border: 1px solid color-mix(in srgb, var(--divider-color, #66766e) 35%, transparent);
      border-radius: 12px;
      background: var(--ha-card-background, var(--card-background-color, #f3f5ed));
      color: var(--primary-text-color, #173b37);
      box-shadow: 0 12px 32px rgb(22 53 44 / 10%);
    }
    .header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 18px 22px 4px; }
    h2 { margin: 0; font-size: 1.15rem; font-weight: 650; }
    .subtitle { color: var(--secondary-text-color, #61746d); font-size: .78rem; }
    .scene { display: flex; flex: 1 1 auto; align-items: center; justify-content: center; min-height: 0; padding: 4px 12px 0; }
    svg { display: block; width: 100%; height: auto; max-height: 100%; object-fit: contain; overflow: visible; }
    .equipment-hidden { display: none; }
    .tank-outline { fill: rgb(223 247 238 / 30%); stroke: #547e75; stroke-width: 3; }
    .water { fill: url(#water); opacity: .9; }
    .light-off .water, .light-off .tank-interior { filter: brightness(.38) saturate(.8); }
    .waterline { fill: none; stroke: #f0fff2; stroke-width: 2; opacity: .75; }
    .glass-glint { fill: none; stroke: #fff; stroke-width: 5; stroke-linecap: round; opacity: .52; }
    .substrate-shadow { opacity: .38; }
    .gravel { stroke: #645646; stroke-width: 1.2; }
    .plant-back { fill: var(--leaf); stroke: #285d43; stroke-width: 1.4; }
    .plant-mid { fill: var(--leaf-light); stroke: #477a50; stroke-width: 1.3; }
    .plant-vein { fill: none; stroke: #bad17b; stroke-width: 1.3; opacity: .82; }
    .stem { fill: none; stroke: #6a9857; stroke-width: 3; }
    .rock { fill: #756d60; stroke: #574f46; stroke-width: 2; }
    .rock-highlight { fill: #9c927d; opacity: .75; }
    .diffuser { fill: #4a5750; stroke: #d1d9bf; stroke-width: 1.5; }
    .diffuser-stone { fill: #b9d1c1; stroke: #5a7668; stroke-width: 1.5; }
    .hose { fill: none; stroke: #253938; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    .hose-highlight { fill: none; stroke: #89aaa0; stroke-width: 1; opacity: .8; }
    .canister { fill: var(--co2); stroke: #151a19; stroke-width: 2; }
    .canister-band { fill: var(--co2-accent); }
    .metal { fill: #bac5b8; stroke: #505d56; stroke-width: 1.5; }
    .gauge { fill: #f2f0dc; stroke: #555e55; stroke-width: 2; }
    .bubble { fill: #effff7; stroke: #71ac9a; stroke-width: 1.4; opacity: .82; transform-box: fill-box; transform-origin: center; animation: rise 2.8s ease-in infinite; }
    .bubble:nth-of-type(2n) { animation-delay: .8s; }
    .bubble:nth-of-type(3n) { animation-delay: 1.5s; }
    .fish-school { clip-path: url(#tank-interior-clip); transform-box: view-box; transition: transform .75s ease; }
    .light-off .fish-school { transform: translateY(14%); }
    .fish { transform-box: fill-box; transform-origin: center; animation: swim 11s ease-in-out infinite; }
    .fish-two { animation-delay: -5s; animation-duration: 13s; }
    .fish-body { fill: #e6a354; stroke: #765538; stroke-width: 1.5; }
    .fish-body-two { fill: #88c7bb; stroke: #416d68; stroke-width: 1.5; }
    .fish-tail { fill: #cf7754; stroke: #765538; stroke-width: 1.3; transform-box: fill-box; transform-origin: 100% 50%; animation: tail-wag .65s ease-in-out infinite alternate; }
    .fish-tail-two { fill: #e1bd68; stroke: #6b6549; }
    .fish-fin { fill: #f2ca78; stroke: #765538; stroke-width: 1; }
    .fish-fin-two { fill: #c9a65a; stroke: #416d68; }
    .fish-stripe { fill: none; stroke: #fff0c8; stroke-width: 2; opacity: .8; }
    .fish-eye { fill: #182b28; stroke: #fff; stroke-width: 1; }
    .shrimp-motion { transform-box: fill-box; transform-origin: center; animation: shrimp-walk 4s ease-in-out infinite; }
    .shrimp { fill: #d84e4e; stroke: #7d3434; stroke-width: 1.5; }
    .shrimp-leg { fill: none; stroke: #7d3434; stroke-width: 1.5; stroke-linecap: round; animation: shrimp-legs .45s ease-in-out infinite alternate; }
    .shrimp-antenna { fill: none; stroke: #7d3434; stroke-width: 1; stroke-linecap: round; }
    .filter-spray { fill: none; stroke: #d4fff0; stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 2 7; animation: flow 1.2s linear infinite; }
    .filter-off .filter-spray { opacity: .15; animation: none; }
    .co2-off .bubble { opacity: .15; animation-play-state: paused; }
    .content { display: flex; flex: 1 1 auto; flex-direction: column; min-width: 0; min-height: 0; }
    .controls { display: grid; flex: 0 0 auto; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; padding: 10px 18px 18px; }
    .content.controls-right { display: grid; grid-template-columns: minmax(0, 1fr) minmax(128px, .38fr); grid-template-rows: minmax(0, 1fr); align-items: stretch; gap: 0; padding: 2px 12px 12px; }
    .content.controls-right .scene { width: 100%; height: 100%; min-width: 0; overflow: hidden; padding: 0; }
    .content.controls-right .scene svg { width: auto; height: 100%; max-width: 100%; max-height: 100%; }
    .content.controls-right .controls { align-self: center; height: max-content; grid-template-columns: minmax(0, 1fr); align-content: center; gap: 6px; padding: 0 0 0 10px; }
    .content.controls-right .control { display: grid; grid-template-columns: minmax(0, 1fr) 42px; align-items: center; min-height: 40px; box-sizing: border-box; padding: 4px 8px; }
    .content.controls-right .control-label span { display: none; }
    .content.controls-right button[role="switch"] { align-self: center; }
    .control { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; padding: 10px 12px; border: 1px solid var(--divider-color, #d5ddd3); border-radius: 8px; background: var(--secondary-background-color, #fff); }
    .control-label { display: grid; min-width: 0; gap: 2px; }
    .control-label strong { font-size: .86rem; }
    .control-label span { color: var(--secondary-text-color, #61746d); font-size: .7rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    button[role="switch"] { position: relative; display: block; flex: 0 0 42px; width: 42px; min-width: 42px; max-width: 42px; height: 24px; min-height: 24px; max-height: 24px; box-sizing: border-box; padding: 0; border: 0; border-radius: 99px; appearance: none; background: var(--control-off); cursor: pointer; line-height: 0; transition: background .2s ease; }
    button[role="switch"]::after { position: absolute; top: 3px; left: 3px; width: 18px; min-width: 18px; max-width: 18px; height: 18px; min-height: 18px; max-height: 18px; box-sizing: border-box; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / 22%); content: ""; transition: transform .2s ease; }
    button[role="switch"][aria-checked="true"] { background: #668f52; }
    button[role="switch"][aria-checked="true"]::after { transform: translateX(18px); }
    button[role="switch"]:focus-visible { outline: 2px solid var(--primary-color, #29776a); outline-offset: 3px; }
    button[role="switch"]:disabled { cursor: not-allowed; opacity: .48; }
    .missing { grid-column: 1 / -1; margin: 0; color: var(--secondary-text-color, #61746d); font-size: .8rem; text-align: center; }
    @keyframes rise { from { transform: translateY(8px); opacity: .35; } to { transform: translateY(-20px); opacity: .9; } }
    @keyframes flow { to { stroke-dashoffset: -28; } }
    @keyframes swim {
      0% { transform: translateX(-22px) scaleX(1); }
      44% { transform: translateX(22px) scaleX(1); }
      50% { transform: translateX(22px) scaleX(-1); }
      94% { transform: translateX(-22px) scaleX(-1); }
      100% { transform: translateX(-22px) scaleX(1); }
    }
    @keyframes tail-wag { to { transform: rotate(12deg); } }
    @keyframes shrimp-walk { 0%, 100% { transform: translateX(-18px) translateY(1px); } 50% { transform: translateX(18px) translateY(-2px); } }
    @keyframes shrimp-legs { to { transform: translateY(2px); } }
    @container (max-width: 440px) {
      .header { padding: 16px 16px 2px; }
      .scene { padding-inline: 5px; }
      .controls { gap: 7px; padding: 8px 12px 14px; }
      .content.controls-right { grid-template-columns: minmax(0, 1fr) minmax(108px, .46fr); padding: 2px 8px 10px; }
      .content.controls-right .controls { align-self: center; height: max-content; gap: 4px; padding-left: 8px; }
      .content.controls-right .control { display: grid; grid-template-columns: minmax(0, 1fr) 42px; align-items: center; min-height: 36px; padding: 3px 6px; }
      .control { flex-direction: column; align-items: flex-start; padding: 9px; }
      .control-label span { display: none; }
      button[role="switch"] { align-self: flex-end; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
    }
  `;

  setConfig(config: AquariumCardConfig): void {
    if (!config || typeof config !== "object") throw new Error("Invalid aquarium card configuration");
    this.config = config;
    this.fishColors = this.randomColors(boundedCount(config.fish_count, 2, 4), FISH_COLORS);
    this.shrimpColors = this.randomColors(boundedCount(config.shrimp_count, 1, 2), SHRIMP_COLORS);
  }

  private randomColors(count: number, palette: string[]): string[] {
    return Array.from({ length: count }, () => palette[Math.floor(Math.random() * palette.length)] ?? palette[0]);
  }

  getCardSize(): number { return this.config?.controls_position === "right" ? 3 : 4; }

  getGridOptions() {
    const controlsOnRight = this.config?.controls_position === "right";
    return {
      columns: controlsOnRight ? 6 : 12,
      rows: controlsOnRight ? 4 : 6,
      min_columns: 3,
      max_columns: 12,
      min_rows: 3,
      max_rows: 8,
    };
  }

  private entity(control: AquariumControl): HassEntity | undefined {
    const entityId = this.config?.entities?.[control];
    return entityId ? this.hass?.states[entityId] : undefined;
  }

  private async toggle(control: AquariumControl): Promise<void> {
    const entityId = this.config?.entities?.[control];
    const state = this.entity(control)?.state;
    if (!entityId || !this.hass) return;
    await this.hass.callService("switch", state === "on" ? "turn_off" : "turn_on", { entity_id: entityId });
  }

  private renderSwitch(control: AquariumControl) {
    const entityId = this.config?.entities?.[control];
    if (!entityId) return nothing;
    const entity = this.entity(control);
    const isOn = entity?.state === "on";
    const unavailable = !entity || ["unknown", "unavailable"].includes(entity.state);
    const status = unavailable ? "Unavailable" : isOn ? "On" : "Off";
    return html`<div class="control">
      <div class="control-label"><strong>${CONTROL_LABELS[control]}</strong><span>${entity?.attributes.friendly_name ?? status}</span></div>
      <button role="switch" aria-label="${CONTROL_LABELS[control]}: ${status}" aria-checked=${isOn ? "true" : "false"}
        @click=${() => this.toggle(control)}></button>
    </div>`;
  }

  private renderScene(options: AquariumSceneOptions) {
    const {
      lightOn, filterOn, co2On, showFilter, showCo2, showFish, showPlants,
      showShrimp, tankShape, substrateType, substrateColor,
      showSand, showGravel, sandColor, gravelColor, fishCount, fishColors,
      shrimpCount, shrimpColors, showBetta, bettaColor,
    } = options;
    const tankOutline = tankShape === "bowl"
      ? "M300 61h287l-8 124q-6 112-66 155H374q-60-43-66-155z"
      : tankShape === "square" ? "M304 61h279v279H304z" : "M240 61h407v279H240z";
    const waterShape = tankShape === "bowl"
      ? "M307 68h273l-7 113q-6 106-63 152H377q-57-46-63-152z"
      : tankShape === "square" ? "M310 68h267v265H310z" : "M247 68h393v265H247z";
    const clipShape = tankShape === "bowl"
      ? "M307 68h273l-7 113q-6 106-63 152H377q-57-46-63-152z"
      : tankShape === "square" ? "M310 68h267v265H310z" : "M247 68h393v265H247z";
    const safeColor = (color: string, fallback: string) => /^#[\da-f]{6}$/i.test(color) ? color : fallback;
    const safeSandColor = safeColor(sandColor || substrateColor, "#d3bb88");
    const safeGravelColor = safeColor(gravelColor || substrateColor, "#867761");
    const safeBettaColor = safeColor(bettaColor, "#d24f62");
    const fishPositions = [{ x: 405, y: 180 }, { x: 520, y: 224 }, { x: 355, y: 238 }, { x: 500, y: 143 }];
    const fishMarkup = Array.from({ length: showFish ? fishCount : 0 }, (_, fishIndex) => {
      const position = fishPositions[fishIndex] ?? fishPositions[0];
      const fishColor = fishColors[fishIndex] ?? FISH_COLORS[fishIndex % FISH_COLORS.length];
      const fishScale = fishIndex === 3 ? 0.78 : fishIndex === 2 ? 0.9 : 1;
      return svg`<g transform="translate(${position.x} ${position.y}) scale(${fishScale})">
        <g class="fish" style="animation-delay:${fishIndex * -3.2}s; animation-duration:${11 + fishIndex}s">
          <path d="M-15 0l-14-10v20z" fill="${fishColor}" stroke="#765538" stroke-width="1.3"/>
          <ellipse cx="0" cy="0" rx="19" ry="10" fill="${fishColor}" stroke="#765538" stroke-width="1.5"/>
          <path d="M-5-8q3-10 13-9l3 11zM-3 7q4 9 12 7l-4-10z" fill="${fishColor}" stroke="#765538" stroke-width="1"/>
          <path d="M2-8q-5 8 0 16" fill="none" stroke="#fff0c8" stroke-width="2" opacity=".8"/>
          <circle cx="12" cy="-2" r="1.8" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
    });
    const shrimpPositions = [{ x: 410, y: 280 }, { x: 500, y: 294 }];
    const shrimpMarkup = Array.from({ length: showShrimp ? shrimpCount : 0 }, (_, shrimpIndex) => {
      const position = shrimpPositions[shrimpIndex] ?? shrimpPositions[0];
      const shrimpColor = shrimpColors[shrimpIndex] ?? SHRIMP_COLORS[shrimpIndex % SHRIMP_COLORS.length];
      return svg`<g transform="translate(${position.x} ${position.y})">
        <g class="shrimp-motion" style="animation-delay:${shrimpIndex * -1.7}s">
          <path d="M-18 1l-11-8 3 12 9 4z" fill="${shrimpColor}" stroke="#7d3434" stroke-width="1.5"/>
          <path d="M-17 0q1-10 11-13l13 1q8 2 11 10l9 3-8 7q-8 7-22 4l-10-4z" fill="${shrimpColor}" stroke="#7d3434" stroke-width="1.5"/>
          <path d="M-8-11q5 7 2 17m7-17q5 7 2 17m7-13q4 6 1 12" fill="none" stroke="#ffd4b8" stroke-width="1.5" opacity=".8"/>
          <path d="M-11 7l-7 7m2-8-8 5m18 0-3 8m8-8v8m5-9 4 7m1-10 8 5" fill="none" stroke="#7d3434" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M9-10q12-14 20-13M10-9q13-8 23-8" fill="none" stroke="#7d3434" stroke-width="1" stroke-linecap="round"/>
          <circle cx="8" cy="-10" r="1.7" fill="#241e1b"/>
        </g>
      </g>`;
    });
    const filterTransform = tankShape === "square" ? "translate(64 0)" : "";
    const diffuserTransform = tankShape === "square" ? "translate(-58 0)" : tankShape === "bowl" ? "translate(-150 20)" : "";
    const glassGlint = tankShape === "square" ? "M315 83v199" : tankShape === "bowl" ? "M318 83q4 125 50 190" : "M255 83v199";
    const glassRight = tankShape === "square" ? "M572 82v222" : tankShape === "bowl" ? "M570 82q-4 125-50 222" : "M635 82v222";
    const standX = tankShape === "square" ? 304 : tankShape === "bowl" ? 348 : 240;
    const standWidth = tankShape === "square" ? 279 : tankShape === "bowl" ? 191 : 407;
    const hosePath = tankShape === "rectangle"
      ? "M149 135h33q12 0 12 13v13q0 11 12 11h34q14 0 14 14v20q0 12 12 12h26q13 0 13 14v64q0 12 12 12h280q12 0 12-12v-67"
      : `M149 135h33q12 0 12 13v13q0 11 12 11h34q14 0 14 14v20q0 12 12 12h26q13 0 13 14v64q0 12 12 12h${tankShape === "square" ? 222 : 130}q12 0 12-12v-67`;
    const hoseHighlight = tankShape === "rectangle"
      ? "M151 137h29q11 0 11 12v13q0 13 14 13h34q12 0 12 15v20q0 14 14 14h25q12 0 12 12v62q0 12 12 12h278q10 0 10-10v-66"
      : `M151 137h29q11 0 11 12v13q0 13 14 13h34q12 0 12 15v20q0 14 14 14h25q12 0 12 12v62q0 12 12 12h${tankShape === "square" ? 220 : 128}q10 0 10-10v-66`;
    return html`<svg class="${lightOn ? "" : "light-off"} ${filterOn ? "" : "filter-off"} ${co2On ? "" : "co2-off"}"
      viewBox="0 0 760 390" role="img" aria-label="${tankShape} aquarium">
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--water-top)"/><stop offset="1" stop-color="var(--water-bottom)"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".88" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>
        <clipPath id="tank-interior-clip"><path d="${clipShape}"/></clipPath>
      </defs>
      <ellipse cx="405" cy="354" rx="312" ry="19" fill="#273f37" opacity=".13"/>
      <g class="${showCo2 ? "" : "equipment-hidden"}" aria-hidden="true">
        <rect class="canister" x="62" y="141" width="94" height="194" rx="27"/>
        <path class="canister-band" d="M64 182h90v13H64zM64 301h90v12H64z"/>
        <path d="M76 155q33-19 66 0v9q-33-10-66 0" fill="#606966" opacity=".62"/>
        <rect class="metal" x="91" y="123" width="37" height="24" rx="5"/>
        <rect class="metal" x="82" y="114" width="54" height="12" rx="3"/>
        <path class="metal" d="M108 101v13m-13-5h26" stroke="#69766d" stroke-width="4" stroke-linecap="round"/>
        <circle class="gauge" cx="135" cy="129" r="17"/>
        <path d="M125 131a11 11 0 0 1 19-8" fill="none" stroke="#658857" stroke-width="3"/>
        <path d="m135 129 7-8" stroke="#43534a" stroke-width="2" stroke-linecap="round"/>
        <rect x="76" y="220" width="66" height="36" rx="4" fill="#242b28" opacity=".82"/>
        <text x="109" y="236" fill="#d5e18a" font-size="9" font-family="sans-serif" text-anchor="middle" letter-spacing="1">PAINTBALL</text>
        <text x="109" y="248" fill="#f2f0dd" font-size="8" font-family="sans-serif" text-anchor="middle">CO₂ SYSTEM</text>
      </g>
      <path d="${tankOutline}" class="tank-outline"/>
      <path d="${waterShape}" class="water"/>
      <g aria-hidden="true">
        <g class="${tankShape === "bowl" ? "equipment-hidden" : ""}">
          <rect x="350" y="50" width="187" height="9" rx="4" fill="#344e46"/>
          <rect x="356" y="47" width="175" height="5" rx="2.5" fill="#d9ec9b" opacity=".9"/>
          <path class="${lightOn ? "" : "equipment-hidden"}" d="M356 57h175v5H356z" fill="#fff2b0" opacity=".55"/>
        </g>
        <g class="${tankShape === "bowl" ? "" : "equipment-hidden"}">
          <path d="M343 59v-8q0-8 9-8h182q9 0 9 8v8" fill="none" stroke="#344e46" stroke-width="6" stroke-linecap="round"/>
          <path class="${lightOn ? "" : "equipment-hidden"}" d="M351 57h184" stroke="#fff2b0" stroke-width="5" opacity=".65"/>
        </g>
      </g>
      <g class="${showFilter && tankShape !== "bowl" ? "" : "equipment-hidden"}" transform="${filterTransform}" aria-hidden="true">
        <rect x="251" y="42" width="43" height="23" rx="4" fill="#536f64" stroke="#344e46" stroke-width="2"/>
        <path d="M258 59v18h14v-8h23v10h-31v-13h-12V59z" fill="#536f64" stroke="#344e46" stroke-width="2" stroke-linejoin="round"/>
      </g>
      <g class="tank-interior" clip-path="url(#tank-interior-clip)">
      <g class="${showFilter && tankShape !== "bowl" ? "" : "equipment-hidden"}" transform="${filterTransform}" aria-hidden="true">
        <path class="filter-spray" d="M293 79q20 3 34 14t18 8"/>
        <circle cx="304" cy="84" r="1.7" fill="#effff7"/><circle cx="315" cy="90" r="1.5" fill="#effff7"/><circle cx="326" cy="98" r="1.8" fill="#effff7"/>
      </g>
      <g class="${showFilter && tankShape === "bowl" ? "" : "equipment-hidden"}" aria-hidden="true">
        <rect x="345" y="139" width="22" height="142" rx="9" fill="#536f64" stroke="#344e46" stroke-width="2"/>
        <path d="M349 151v112m14-112v112" stroke="#91aa91" stroke-width="2" stroke-dasharray="3 5"/>
        <path class="filter-spray" d="M356 139q9-8 18 0"/>
        <rect x="338" y="273" width="36" height="13" rx="5" fill="#344e46"/>
      </g>
      <path class="waterline" d="M249 104q39-5 78 0t78 0t78 0t78 0t79 0"/>
      <path class="glass-glint" d="${glassGlint}"/>
      <path d="${glassRight}" stroke="url(#glass)" stroke-width="22"/>
      <g class="${showSand ? "" : "equipment-hidden"}" aria-hidden="true">
        <path class="substrate" fill="${safeSandColor}" d="M248 300q45-13 94 0t96-1t92 2t110-4v37H248z"/>
        <path class="substrate-shadow" fill="${safeSandColor}" d="M248 321q73-10 143 1t127 0t122-7v18H248z"/>
      </g>
      <g class="${showGravel ? "" : "equipment-hidden"}" aria-hidden="true">
        <path d="M248 300q45-13 94 0t96-1t92 2t110-4v37H248z" fill="${safeGravelColor}" opacity=".55"/>
        <g>
          <ellipse class="gravel" cx="269" cy="315" rx="5" ry="3" fill="${safeGravelColor}"/><ellipse class="gravel" cx="284" cy="320" rx="7" ry="4" fill="${safeGravelColor}"/>
          <ellipse class="gravel" cx="301" cy="314" rx="5" ry="3" fill="${safeGravelColor}"/><ellipse class="gravel" cx="320" cy="321" rx="7" ry="4" fill="${safeGravelColor}"/>
          <ellipse class="gravel" cx="340" cy="315" rx="6" ry="3" fill="${safeGravelColor}"/><ellipse class="gravel" cx="359" cy="321" rx="5" ry="3" fill="${safeGravelColor}"/>
          <ellipse class="gravel" cx="380" cy="315" rx="7" ry="4" fill="${safeGravelColor}"/><ellipse class="gravel" cx="401" cy="322" rx="6" ry="3" fill="${safeGravelColor}"/>
          <ellipse class="gravel" cx="422" cy="316" rx="5" ry="3" fill="${safeGravelColor}"/><ellipse class="gravel" cx="442" cy="322" rx="7" ry="4" fill="${safeGravelColor}"/>
          <ellipse class="gravel" cx="463" cy="315" rx="6" ry="3" fill="${safeGravelColor}"/><ellipse class="gravel" cx="483" cy="321" rx="5" ry="3" fill="${safeGravelColor}"/>
          <ellipse class="gravel" cx="504" cy="315" rx="7" ry="4" fill="${safeGravelColor}"/><ellipse class="gravel" cx="526" cy="321" rx="5" ry="3" fill="${safeGravelColor}"/>
          <ellipse class="gravel" cx="548" cy="315" rx="7" ry="4" fill="${safeGravelColor}"/><ellipse class="gravel" cx="570" cy="321" rx="5" ry="3" fill="${safeGravelColor}"/>
          <ellipse class="gravel" cx="591" cy="315" rx="6" ry="3" fill="${safeGravelColor}"/><ellipse class="gravel" cx="612" cy="321" rx="7" ry="4" fill="${safeGravelColor}"/>
        </g>
      </g>
      <g class="${showPlants ? "" : "equipment-hidden"}" aria-hidden="true">
      <g aria-hidden="true">
        <path class="stem" d="M340 302q-7-104-1-177m0 176q31-105 49-164m-48 162q-34-97-55-148m192 150q-6-114 9-185m-11 184q34-99 54-147m-52 146q-42-85-59-131m153 132q-9-98 17-153m-17 153q28-78 50-111"/>
        <path class="plant-back" d="M340 146q-26-26-17-55 23 12 19 43 2-36 24-51 9 30-23 60m45 17q-7-38 17-55 8 28-14 56 24-35 47-31-7 32-48 43m-120-39q-5-35-32-43-5 29 28 48-31-23-50-14 11 27 55 31m155-62q-4-36 21-53 12 29-19 55 26-28 48-19-11 28-49 39m108 65q3-36 30-45 3 30-27 50 31-24 50-13-14 29-54 31m54 31q2-36 25-46 6 29-22 52 28-26 48-18-11 29-51 36"/>
        <path class="plant-mid" d="M339 237q-27-23-18-48 24 11 20 38 6-29 26-36 4 25-25 43m153-23q-23-26-10-49 21 15 13 40 11-27 32-29-1 25-32 37m-207 3q-25-20-20-42 23 8 24 32 2-27 21-39 9 23-19 47m280 49q-18-23-6-43 18 13 11 35 9-24 29-25-1 23-29 34"/>
        <path class="plant-vein" d="M339 293l1-144m46 144 3-125m101 123 9-164m-199 163-35-107m277 107 34-82"/>
        <path class="plant-back" d="M279 299q-9-23-34-16 7 22 32 20-25 2-34 20 24 9 39-12 9 17 31 16-2-26-32-28m236 4q-5-22-29-23 3 22 27 27-25-4-37 14 21 13 40-6 7 18 29 21 3-25-25-33"/>
      </g>
      <g aria-hidden="true">
        <path class="rock" d="M275 301q8-30 34-35 24 4 32 34l-8 13h-51z"/>
        <path class="rock-highlight" d="M285 291q10-19 23-18 12 2 17 15-17-8-40 3"/>
        <path class="rock" d="M377 306q3-22 24-28 19 3 25 28l-8 9h-35z"/>
        <path class="rock-highlight" d="M385 296q6-13 17-12 10 2 15 12-15-6-32 0"/>
        <path class="rock" d="M481 307q8-34 37-41 27 8 31 40l-8 10h-52z"/>
        <path class="rock-highlight" d="M491 294q11-20 27-19 13 4 20 17-23-9-47 2"/>
        <path class="rock" d="M574 310q5-24 25-29 21 5 25 29l-7 7h-37z"/>
        <path class="rock-highlight" d="M584 300q7-14 17-14 12 4 16 13-16-5-33 1"/>
      </g>
      </g>
      <g clip-path="url(#tank-interior-clip)" aria-hidden="true">${shrimpMarkup}</g>
      <g class="${showFish ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${fishMarkup}</g>
      <g class="${showBetta ? "fish-school" : "equipment-hidden"}" aria-hidden="true">
        <g transform="translate(462 263)">
          <g class="fish betta-fish">
            <path d="M-20 0q-20-24-34-4 10 18 34 8z" fill="${safeBettaColor}" stroke="#60404a" stroke-width="2"/>
            <path d="M-16 0q4-17 26-15 17 1 22 15-7 15-27 15Q-12 14-16 0z" fill="${safeBettaColor}" stroke="#60404a" stroke-width="2"/>
            <path d="M-8-12q5-17 21-16 8 11 6 17m-23 22q10 16 24 11l-5-15" fill="${safeBettaColor}" stroke="#60404a" stroke-width="1.5"/>
            <path d="M-7-7q-5 7 0 14" fill="none" stroke="#fff0c8" stroke-width="2" opacity=".8"/>
            <circle cx="20" cy="-3" r="2" fill="#182b28" stroke="#fff" stroke-width="1"/>
          </g>
        </g>
      </g>
      </g>
      <g class="${showCo2 ? "" : "equipment-hidden"}" aria-hidden="true">
        <path class="hose" d="${hosePath}"/>
        <path class="hose-highlight" d="${hoseHighlight}"/>
      </g>
      <g class="${showCo2 ? "" : "equipment-hidden"}" clip-path="url(#tank-interior-clip)" aria-hidden="true">
      <g transform="${diffuserTransform}">
        <circle cx="630" cy="232" r="6" fill="#d9e3d6" stroke="#5a7668" stroke-width="2"/>
        <path class="diffuser" d="M602 226v20q0 5 5 5h5q5 0 5-5v-20"/>
        <rect class="diffuser-stone" x="599" y="220" width="23" height="10" rx="5"/>
        <circle class="bubble" cx="604" cy="211" r="3"/><circle class="bubble" cx="590" cy="199" r="4"/><circle class="bubble" cx="610" cy="185" r="2.5"/>
        <circle class="bubble" cx="595" cy="169" r="3"/><circle class="bubble" cx="607" cy="153" r="2.5"/>
      </g>
      </g>
      <path d="M${standX} 339h${standWidth}" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
      <path d="M${standX + 9} 344v9m${standWidth - 18} 0v-9" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  }

  render() {
    if (!this.config || !this.hass) return nothing;
    const lightOn = !this.config.entities?.light || this.entity("light")?.state === "on";
    const filterOn = this.entity("filter")?.state === "on";
    const co2On = this.entity("co2")?.state === "on";
    const showFilter = Boolean(this.config.entities?.filter);
    const showCo2 = Boolean(this.config.entities?.co2);
    const tankShape = this.config.tank_shape ?? "rectangle";
    const substrateType = this.config.substrate_type ?? "sand";
    const substrateColor = this.config.substrate_color ?? "#d3bb88";
    const showSand = this.config.show_sand ?? this.config.show_substrate !== false;
    const showGravel = this.config.show_gravel ?? (this.config.show_substrate !== false && substrateType === "gravel");
    const sandColor = this.config.sand_color ?? substrateColor;
    const gravelColor = this.config.gravel_color ?? (substrateType === "gravel" ? substrateColor : "#867761");
    const fishCount = boundedCount(this.config.fish_count, 2, 4);
    const shrimpCount = boundedCount(this.config.shrimp_count, 1, 2);
    const assigned = Object.values(this.config.entities ?? {}).filter(Boolean).length;
    const controlsPosition = this.config.controls_position === "right" ? "right" : "bottom";
    const sceneOptions: AquariumSceneOptions = {
      lightOn,
      filterOn,
      co2On,
      showFilter,
      showCo2,
      showFish: this.config.show_fish !== false,
      showPlants: this.config.show_plants !== false,
      showShrimp: this.config.show_shrimp === true,
      showSand,
      showGravel,
      sandColor,
      gravelColor,
      fishCount,
      fishColors: this.fishColors,
      shrimpCount,
      shrimpColors: this.shrimpColors,
      showBetta: this.config.show_betta === true,
      bettaColor: this.config.betta_color ?? "#d24f62",
      tankShape,
      substrateType,
      substrateColor,
    };
    return html`<ha-card>
      ${this.config.show_title !== false ? html`<header class="header"><h2>${this.config.name?.trim() || "Planted aquarium"}</h2><span class="subtitle">${assigned}/3 systems connected</span></header>` : nothing}
      <div class="content controls-${controlsPosition}">
        <div class="scene">${this.renderScene(sceneOptions)}</div>
        <div class="controls">${(["light", "filter", "co2"] as AquariumControl[]).map((control) => this.renderSwitch(control))}
          ${assigned === 0 ? html`<p class="missing">Choose your switch entities in the card editor.</p>` : nothing}
        </div>
      </div>
    </ha-card>`;
  }
}

@customElement("planted-aquarium-card-editor")
class PlantedAquariumCardEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config: AquariumCardConfig = { entities: {} };

  static styles = css`
    :host { display: block; color: var(--primary-text-color); }
    .editor { display: grid; gap: 12px; }
    .section { display: grid; gap: 10px; min-width: 0; margin: 0; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .section legend { padding: 0 6px; color: var(--primary-text-color); font-size: .92rem; font-weight: 650; }
    .field { display: grid; gap: 6px; }
    .number-field { display: grid; grid-template-columns: minmax(0, 1fr) 84px; align-items: center; gap: 10px; }
    label { color: var(--primary-text-color); font-size: .88rem; font-weight: 550; }
    input, select { box-sizing: border-box; width: 100%; min-height: 40px; padding: 8px 10px; border: 1px solid var(--divider-color); border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); font: inherit; }
    .color-input { width: 56px; min-height: 40px; padding: 4px; }
    .number-input { width: 84px; }
    .checkbox-field { display: flex; align-items: center; gap: 9px; }
    .checkbox-field input { width: 18px; min-height: 18px; height: 18px; margin: 0; accent-color: var(--primary-color); }
    .checkbox-field { min-height: 40px; }
    ha-entity-picker { display: block; }
  `;

  setConfig(config: AquariumCardConfig): void {
    this.config = { ...config, entities: { ...config.entities } };
  }

  private fireConfig(config: AquariumCardConfig): void {
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config },
      bubbles: true,
      composed: true,
    }));
  }

  private updateName(event: Event): void {
    this.fireConfig({ ...this.config, name: (event.currentTarget as HTMLInputElement).value });
  }

  private updateShowTitle(event: Event): void {
    this.fireConfig({ ...this.config, show_title: (event.currentTarget as HTMLInputElement).checked });
  }

  private updateControlsPosition(event: Event): void {
    this.fireConfig({ ...this.config, controls_position: (event.currentTarget as HTMLSelectElement).value as "bottom" | "right" });
  }

  private updateEntity(control: AquariumControl, event: CustomEvent<{ value?: string }>): void {
    this.fireConfig({ ...this.config, entities: { ...this.config.entities, [control]: event.detail.value } });
  }

  private updateVisibility(option: AquariumVisibilityOption, event: Event): void {
    this.fireConfig({ ...this.config, [option]: (event.currentTarget as HTMLInputElement).checked });
  }

  private updateTankShape(event: Event): void {
    this.fireConfig({ ...this.config, tank_shape: (event.currentTarget as HTMLSelectElement).value as TankShape });
  }

  private updateCount(option: AquariumCountOption, event: Event): void {
    this.fireConfig({ ...this.config, [option]: Number((event.currentTarget as HTMLSelectElement).value) });
  }

  private updateColor(option: AquariumColorOption, event: Event): void {
    this.fireConfig({ ...this.config, [option]: (event.currentTarget as HTMLInputElement).value });
  }

  render() {
    return html`<div class="editor">
      <fieldset class="section"><legend>Card</legend>
        <div class="field"><label for="name">Card title</label><input id="name" .value=${this.config.name ?? "Planted aquarium"} @input=${this.updateName}></div>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_title !== false} @change=${this.updateShowTitle}>Show title</label>
        <div class="field"><label for="controls-position">Controls position</label>
          <select id="controls-position" .value=${this.config.controls_position ?? "bottom"} @change=${this.updateControlsPosition}>
            <option value="bottom">Bottom</option><option value="right">Right side</option>
          </select>
        </div>
      </fieldset>
      <fieldset class="section"><legend>Tank</legend>
        <div class="field"><label for="tank-shape">Shape</label>
          <select id="tank-shape" .value=${this.config.tank_shape ?? "rectangle"} @change=${this.updateTankShape}>
            <option value="square">Square</option><option value="rectangle">Rectangle</option><option value="bowl">Bowl</option>
          </select>
        </div>
      </fieldset>
      <fieldset class="section"><legend>Livestock</legend>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_fish !== false} @change=${(event: Event) => this.updateVisibility("show_fish", event)}>Show fish</label>
        ${this.config.show_fish === false ? nothing : html`
          <div class="number-field"><label for="fish-count">Number of fish</label>
            <select id="fish-count" class="number-input" .value=${String(boundedCount(this.config.fish_count, 2, 4))} @change=${(event: Event) => this.updateCount("fish_count", event)}>
              <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option>
            </select>
          </div>`}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_betta === true} @change=${(event: Event) => this.updateVisibility("show_betta", event)}>Show betta</label>
        ${this.config.show_betta === true ? html`<div class="field"><label for="betta-color">Betta color</label>
          <input id="betta-color" class="color-input" type="color" .value=${this.config.betta_color ?? "#d24f62"} @input=${(event: Event) => this.updateColor("betta_color", event)}></div>` : nothing}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_shrimp === true} @change=${(event: Event) => this.updateVisibility("show_shrimp", event)}>Show cherry shrimp</label>
        ${this.config.show_shrimp === true ? html`<div class="number-field"><label for="shrimp-count">Number of shrimp</label>
          <select id="shrimp-count" class="number-input" .value=${String(boundedCount(this.config.shrimp_count, 1, 2))} @change=${(event: Event) => this.updateCount("shrimp_count", event)}>
            <option value="1">1</option><option value="2">2</option>
          </select>
        </div>` : nothing}
      </fieldset>
      <fieldset class="section"><legend>Aquascape</legend>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_plants !== false} @change=${(event: Event) => this.updateVisibility("show_plants", event)}>Plants and rocks</label>
      </fieldset>
      <fieldset class="section"><legend>Substrate</legend>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_sand ?? this.config.show_substrate !== false} @change=${(event: Event) => this.updateVisibility("show_sand", event)}>Sand</label>
        ${this.config.show_sand ?? this.config.show_substrate !== false ? html`<div class="field"><label for="sand-color">Sand color</label>
          <input id="sand-color" class="color-input" type="color" .value=${this.config.sand_color ?? this.config.substrate_color ?? "#d3bb88"} @input=${(event: Event) => this.updateColor("sand_color", event)}></div>` : nothing}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_gravel ?? (this.config.show_substrate !== false && this.config.substrate_type === "gravel")} @change=${(event: Event) => this.updateVisibility("show_gravel", event)}>Gravel</label>
        ${this.config.show_gravel ?? (this.config.show_substrate !== false && this.config.substrate_type === "gravel") ? html`<div class="field"><label for="gravel-color">Gravel color</label>
          <input id="gravel-color" class="color-input" type="color" .value=${this.config.gravel_color ?? (this.config.substrate_type === "gravel" ? this.config.substrate_color : undefined) ?? "#867761"} @input=${(event: Event) => this.updateColor("gravel_color", event)}></div>` : nothing}
      </fieldset>
      <fieldset class="section"><legend>Switches</legend>
        ${(["light", "filter", "co2"] as AquariumControl[]).map((control) => html`
          <div class="field"><label>${CONTROL_LABELS[control]}</label>
            <ha-entity-picker .hass=${this.hass} .value=${this.config.entities?.[control] ?? ""}
              .includeDomains=${["switch"]} allow-custom-entity
              @value-changed=${(event: CustomEvent<{ value?: string }>) => this.updateEntity(control, event)}></ha-entity-picker>
          </div>`)}
      </fieldset>
    </div>`;
  }
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "planted-aquarium-card",
  name: "Planted Aquarium",
  description: "Illustrated planted aquarium with Light, Filter, and CO₂ switch controls.",
  preview: true,
});