import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";

type AquariumControl = "light" | "filter" | "co2" | "heater" | "air_pump" | "powerhead" | "wavemaker" | "uv_sterilizer" | "protein_skimmer" | "chiller";
type TankShape = "square" | "rectangle" | "bowl";
type SubstrateType = "gravel" | "sand" | "soil" | "none";
type HardscapeType = "rocks" | "coral" | "none";
type HardscapeAmount = "few" | "some" | "many";
type PlantDensity = "none" | "few" | "some" | "many";
type AquariumVisibilityOption = "show_fish" | "show_plants" | "show_substrate" | "show_sand" | "show_gravel" | "show_shrimp" | "show_betta" | "show_schooling_fish" | "show_gold_fish" | "show_background_plants" | "show_midground_plants";
type AquariumColorOption = "sand_color" | "gravel_color" | "substrate_color" | "hardscape_color" | "betta_color" | "schooling_fish_color";
type AquariumCountOption = "fish_count" | "shrimp_count" | "schooling_fish_count" | "gold_fish_count";

interface AquariumCardConfig {
  type?: string;
  name?: string;
  show_title?: boolean;
  controls_position?: "auto" | "bottom" | "right";
  show_fish?: boolean;
  fish_count?: number;
  show_schooling_fish?: boolean;
  schooling_fish_count?: number;
  schooling_fish_color?: string;
  show_gold_fish?: boolean;
  gold_fish_count?: number;
  show_plants?: boolean;
  show_background_plants?: boolean;
  show_midground_plants?: boolean;
  foreground_plants?: PlantDensity;
  carpet_plants?: PlantDensity;
  hardscape_type?: HardscapeType;
  hardscape_amount?: HardscapeAmount;
  hardscape_color?: string;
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
  accessories?: Partial<Record<AquariumControl, AquariumAccessoryConfig>>;
}

interface AquariumAccessoryConfig {
  entity?: string;
  name?: string;
  icon?: string;
  show_icon?: boolean;
  show_name?: boolean;
  show_in_illustration?: boolean;
  illustration_side?: "left" | "right";
  illustration_size?: "small" | "medium" | "large";
  show_control?: boolean;
  view_only?: boolean;
}

interface AquariumSceneOptions {
  lightOn: boolean;
  filterOn: boolean;
  co2On: boolean;
  showFilter: boolean;
  showCo2: boolean;
  showFish: boolean;
  showSchoolingFish: boolean;
  schoolingFishCount: number;
  schoolingFishColor: string;
  showGoldFish: boolean;
  goldFishCount: number;
  showBackgroundPlants: boolean;
  showMidgroundPlants: boolean;
  foregroundPlantDensity: PlantDensity;
  carpetPlantDensity: PlantDensity;
  hardscapeType: HardscapeType;
  hardscapeAmount: HardscapeAmount;
  hardscapeColor: string;
  showShrimp: boolean;
  fishCount: number;
  fishColors: string[];
  shrimpCount: number;
  shrimpColors: string[];
  showBetta: boolean;
  bettaColor: string;
  tankShape: TankShape;
  substrateType: SubstrateType;
  substrateColor: string;
  showAccessories: Partial<Record<AquariumControl, boolean>>;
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
  heater: "Heater",
  air_pump: "Air Pump",
  powerhead: "Powerhead",
  wavemaker: "Wavemaker",
  uv_sterilizer: "UV Sterilizer",
  protein_skimmer: "Protein Skimmer",
  chiller: "Chiller",
};

const ACCESSORIES = Object.keys(CONTROL_LABELS) as AquariumControl[];
const DEFAULT_ICONS: Record<AquariumControl, string> = {
  light: "mdi:lightbulb",
  filter: "mdi:air-filter",
  co2: "mdi:chart-bubble",
  heater: "mdi:thermometer",
  air_pump: "mdi:air-purifier",
  powerhead: "mdi:fan",
  wavemaker: "mdi:waves",
  uv_sterilizer: "mdi:creation",
  protein_skimmer: "mdi:filter-variant",
  chiller: "mdi:snowflake",
};

const FISH_COLORS = ["#e6a354", "#65b9a2", "#e17f5f", "#d8c65c", "#8a9bda", "#ef91a8"];
const SHRIMP_COLORS = ["#d84e4e", "#ed7a42", "#d84e83", "#bb5540"];
const SUBSTRATE_DEFAULT_COLORS: Record<SubstrateType, string> = {
  gravel: "#867761",
  sand: "#d3bb88",
  soil: "#563c2d",
  none: "#867761",
};

function boundedCount(value: number | undefined, fallback: number, maximum: number): number {
  return Number.isFinite(value) ? Math.min(maximum, Math.max(1, Math.floor(value as number))) : fallback;
}

function densityCount(density: PlantDensity): number {
  return density === "few" ? 2 : density === "some" ? 4 : density === "many" ? 6 : 0;
}

function resolveSubstrateType(config: AquariumCardConfig): SubstrateType {
  if (["gravel", "sand", "soil", "none"].includes(config.substrate_type ?? "")) return config.substrate_type as SubstrateType;
  if (config.show_substrate === false) return "none";
  if (config.show_gravel === true) return "gravel";
  if (config.show_sand === true) return "sand";
  return "gravel";
}

function resolveSubstrateColor(config: AquariumCardConfig, substrateType: SubstrateType): string {
  return config.substrate_color
    ?? (substrateType === "sand" ? config.sand_color : substrateType === "gravel" ? config.gravel_color : undefined)
    ?? SUBSTRATE_DEFAULT_COLORS[substrateType];
}

@customElement("planted-aquarium-card")
export class PlantedAquariumCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: AquariumCardConfig;
  private fishColors: string[] = [];
  private shrimpColors: string[] = [];
  @state() private cardWidth = 0;
  @state() private cardHeight = 0;
  private resizeObserver?: ResizeObserver;

  static getStubConfig(): AquariumCardConfig {
    return { name: "Planted aquarium", show_title: true, controls_position: "auto", entities: {} };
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
    .plant-foreground { fill: #5f9955; stroke: #3e7041; stroke-width: 1.3; }
    .plant-carpet { fill: #43885a; stroke: #2f6946; stroke-width: 1.1; }
    .plant-vein { fill: none; stroke: #bad17b; stroke-width: 1.3; opacity: .82; }
    .stem { fill: none; stroke: #6a9857; stroke-width: 3; }
    .rock { fill: #756d60; stroke: #574f46; stroke-width: 2; }
    .rock-highlight { fill: #9c927d; opacity: .75; }
    .coral-branch { fill: none; stroke: #e77e67; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
    .coral-tip { fill: none; stroke: #f2ad78; stroke-width: 2.2; stroke-linecap: round; }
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
    .schooling-fish { transform-box: fill-box; transform-origin: center; animation: swim 9s ease-in-out infinite; }
    .gold-fish { transform-box: fill-box; transform-origin: center; animation: swim 12s ease-in-out infinite; }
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
    .equipment-flow { fill: none; stroke: #effff7; stroke-width: 2.4; stroke-linecap: round; stroke-dasharray: 5 7; opacity: 0; }
    .pump-on .equipment-flow { opacity: .9; animation: current-flow 1s linear infinite; }
    .pump-on .pump-rotor { transform-box: fill-box; transform-origin: center; animation: rotor-spin .85s linear infinite; }
    .co2-off .bubble { opacity: .15; animation-play-state: paused; }
    .content { display: flex; flex: 1 1 auto; flex-direction: column; min-width: 0; min-height: 0; }
    .controls { display: grid; flex: 0 0 auto; grid-template-columns: repeat(auto-fit, minmax(min(100%, 112px), 1fr)); gap: 8px; padding: 10px 18px 18px; }
    .content.controls-right { display: grid; grid-template-columns: minmax(0, 1fr) minmax(128px, .38fr); grid-template-rows: minmax(0, 1fr); align-items: stretch; gap: 0; padding: 2px 12px 12px; }
    .content.controls-right .scene { width: 100%; height: 100%; min-width: 0; overflow: hidden; padding: 0; }
    .content.controls-right .scene svg { width: auto; height: 100%; max-width: 100%; max-height: 100%; }
    .content.controls-right .controls { align-self: center; height: max-content; grid-template-columns: minmax(0, 1fr); align-content: center; gap: 6px; padding: 0 0 0 10px; }
    .controls.icons-only { grid-template-columns: repeat(auto-fit, minmax(min(100%, 88px), 1fr)); }
    .content.controls-right .control { display: grid; grid-template-columns: minmax(0, 1fr) 42px; align-items: center; min-height: 40px; box-sizing: border-box; padding: 4px 8px; }
    .content.controls-right .control.icon-only { min-height: 34px; }
    .content.controls-right .control-copy > span { display: none; }
    .content.controls-right button[role="switch"] { align-self: center; }
    .control { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; min-height: 40px; box-sizing: border-box; padding: 10px 12px; border: 1px solid var(--divider-color, #d5ddd3); border-radius: 8px; background: var(--secondary-background-color, #fff); }
    .control-label { display: flex; align-items: center; min-width: 0; gap: 7px; }
    .control-copy { display: grid; min-width: 0; gap: 2px; }
    .control-copy > span { display: none; }
    .control-label strong { overflow: hidden; font-size: .86rem; text-overflow: ellipsis; white-space: nowrap; }
    .control-label span { color: var(--secondary-text-color, #61746d); font-size: .7rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .control ha-icon { display: block; --mdc-icon-size: 20px; color: var(--primary-color, #29776a); }
    .control.icon-only { flex-direction: row; align-items: center; justify-content: space-between; gap: 7px; width: 100%; max-width: 100%; min-height: 34px; align-self: stretch; justify-self: stretch; padding: 4px 7px; }
    .control.icon-only .control-label { display: flex; flex: 0 0 auto; justify-content: center; }
    .control.icon-only button[role="switch"] { flex-basis: 36px; width: 36px; min-width: 36px; max-width: 36px; height: 22px; min-height: 22px; max-height: 22px; }
    .control.icon-only button[role="switch"]::after { width: 16px; min-width: 16px; max-width: 16px; height: 16px; min-height: 16px; max-height: 16px; }
    .control.icon-only button[role="switch"][aria-checked="true"]::after { transform: translateX(14px); }
    .control-status { display: inline-flex; flex: 0 0 42px; align-items: center; justify-content: center; width: 42px; box-sizing: border-box; color: var(--secondary-text-color, #61746d); font-size: .85rem; }
    .control.icon-only .control-status { flex-basis: 36px; width: 36px; }
    .control.is-off .control-label, .control.is-off .control-status, .control.is-off button[role="switch"] { opacity: .48; }
    button[role="switch"] { position: relative; display: block; flex: 0 0 42px; width: 42px; min-width: 42px; max-width: 42px; height: 24px; min-height: 24px; max-height: 24px; box-sizing: border-box; padding: 0; border: 0; border-radius: 99px; appearance: none; background: var(--control-off); cursor: pointer; line-height: 0; transition: background .2s ease; }
    button[role="switch"]::after { position: absolute; top: 3px; left: 3px; width: 18px; min-width: 18px; max-width: 18px; height: 18px; min-height: 18px; max-height: 18px; box-sizing: border-box; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / 22%); content: ""; transition: transform .2s ease; }
    button[role="switch"][aria-checked="true"] { background: #668f52; }
    button[role="switch"][aria-checked="true"]::after { transform: translateX(18px); }
    button[role="switch"]:focus-visible { outline: 2px solid var(--primary-color, #29776a); outline-offset: 3px; }
    button[role="switch"]:disabled { cursor: not-allowed; opacity: .48; }
    .more-controls { grid-column: 1 / -1; min-height: 38px; border: 1px solid var(--divider-color, #d5ddd3); border-radius: 7px; background: var(--secondary-background-color, #fff); color: var(--primary-text-color, #173b37); font: inherit; cursor: pointer; }
    dialog { box-sizing: border-box; width: min(520px, calc(100vw - 32px)); max-height: min(80vh, 640px); padding: 0; border: 1px solid var(--divider-color, #d5ddd3); border-radius: 10px; background: var(--ha-card-background, var(--card-background-color, #f3f5ed)); color: var(--primary-text-color, #173b37); box-shadow: 0 16px 48px rgb(0 0 0 / 28%); }
    dialog::backdrop { background: rgb(10 25 21 / 48%); }
    .dialog-header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 16px; border-bottom: 1px solid var(--divider-color, #d5ddd3); background: inherit; }
    .dialog-header h3 { margin: 0; font-size: 1rem; }
    .dialog-header button { min-width: 36px; min-height: 36px; border: 0; border-radius: 6px; background: transparent; color: inherit; font-size: 1.25rem; cursor: pointer; }
    .dialog-controls { display: grid; gap: 8px; max-height: calc(80vh - 70px); overflow: auto; padding: 12px; }
    .missing { grid-column: 1 / -1; margin: 0; color: var(--secondary-text-color, #61746d); font-size: .8rem; text-align: center; }
    @keyframes rise { from { transform: translateY(8px); opacity: .35; } to { transform: translateY(-20px); opacity: .9; } }
    @keyframes flow { to { stroke-dashoffset: -28; } }
    @keyframes current-flow { to { stroke-dashoffset: -24; } }
    @keyframes rotor-spin { to { transform: rotate(360deg); } }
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
      .control { flex-direction: row; align-items: center; gap: 6px; padding: 6px 8px; }
      .control-label { flex: 1 1 auto; }
      .control.icon-only { flex-direction: row; align-items: center; }
      .control-copy > span { display: none; }
      button[role="switch"] { align-self: center; }
      .control.icon-only button[role="switch"] { align-self: center; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
    }
  `;

  setConfig(config: AquariumCardConfig): void {
    if (!config || typeof config !== "object") throw new Error("Invalid aquarium card configuration");
    this.config = config;
    this.fishColors = this.randomColors(boundedCount(config.fish_count, 2, 5), FISH_COLORS);
    this.shrimpColors = this.randomColors(boundedCount(config.shrimp_count, 1, 3), SHRIMP_COLORS);
  }

  firstUpdated(): void {
    this.resizeObserver = new ResizeObserver(([entry]) => {
      this.cardWidth = entry?.contentRect.width ?? 0;
      this.cardHeight = entry?.contentRect.height ?? 0;
    });
    this.resizeObserver.observe(this);
  }

  disconnectedCallback(): void {
    this.resizeObserver?.disconnect();
    super.disconnectedCallback();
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
    const entityId = this.entityId(control);
    return entityId ? this.hass?.states[entityId] : undefined;
  }

  private entityId(control: AquariumControl): string | undefined {
    return this.config?.accessories?.[control]?.entity || this.config?.entities?.[control];
  }

  private accessory(control: AquariumControl): AquariumAccessoryConfig {
    return this.config?.accessories?.[control] ?? {};
  }

  private controlsAreIconOnly(controls: AquariumControl[]): boolean {
    return controls.length > 0 && controls.every((control) => this.accessory(control).show_name === false);
  }

  private isReadOnly(control: AquariumControl): boolean {
    const entityId = this.entityId(control);
    return this.accessory(control).view_only === true || entityId?.startsWith("binary_sensor.") === true;
  }

  private async toggle(control: AquariumControl): Promise<void> {
    const entityId = this.entityId(control);
    const state = this.entity(control)?.state;
    if (!entityId || !this.hass) return;
    if (this.isReadOnly(control)) return;
    const domain = entityId.split(".", 1)[0];
    if (domain === "switch" || domain === "input_boolean" || domain === "light") {
      await this.hass.callService(domain, state === "on" ? "turn_off" : "turn_on", { entity_id: entityId });
    }
  }

  private renderControl(control: AquariumControl, forceDetails = false) {
    const entityId = this.entityId(control);
    if (!entityId) return nothing;
    const entity = this.entity(control);
    const isOn = entity?.state === "on";
    const unavailable = !entity || ["unknown", "unavailable"].includes(entity.state);
    const status = unavailable ? "Unavailable" : isOn ? "On" : "Off";
    const settings = this.accessory(control);
    const name = settings.name?.trim() || CONTROL_LABELS[control];
    const showIcon = forceDetails || settings.show_icon !== false;
    const showName = forceDetails || settings.show_name !== false;
    const readOnly = this.isReadOnly(control);
    return html`<div class="control ${showName ? "" : "icon-only"} ${readOnly ? "view-only" : ""} ${!unavailable && !isOn ? "is-off" : ""}">
      <div class="control-label">
        ${showIcon ? html`<ha-icon .icon=${settings.icon || DEFAULT_ICONS[control]} title=${name}></ha-icon>` : nothing}
        ${showName ? html`<div class="control-copy"><strong>${name}</strong>${readOnly ? nothing : html`<span>${entity?.attributes.friendly_name ?? status}</span>`}</div>` : nothing}
      </div>
      ${readOnly ? html`<span class="control-status" aria-label="${name}: ${status}">${status}</span>` : html`
        <button role="switch" aria-label="${name}: ${status}" aria-checked=${isOn ? "true" : "false"} ?disabled=${unavailable}
          @click=${() => this.toggle(control)}></button>`}
    </div>`;
  }

  private openControlsDialog(): void {
    this.shadowRoot?.querySelector("dialog")?.showModal();
  }

  private closeControlsDialog(): void {
    this.shadowRoot?.querySelector("dialog")?.close();
  }

  private inlineControls(controls: AquariumControl[], position: "bottom" | "right"): boolean {
    if (controls.length === 0) return true;
    const headerHeight = this.config?.show_title === false ? 0 : 54;
    if (position === "right") {
      const compact = this.cardWidth <= 440;
      const rowGap = compact ? 4 : 6;
      const neededHeight = controls.reduce((height, control) => height + (this.accessory(control).show_name === false ? 34 : compact ? 36 : 40), 0)
        + Math.max(0, controls.length - 1) * rowGap;
      const availableHeight = this.cardHeight - headerHeight - 14;
      return neededHeight <= availableHeight;
    }
    const compact = this.cardWidth <= 440;
    const gap = compact ? 7 : 8;
    const sidePadding = compact ? 24 : 36;
    const minColumnWidth = this.controlsAreIconOnly(controls) ? 88 : 112;
    const columns = Math.max(1, Math.floor((this.cardWidth - sidePadding + gap) / (minColumnWidth + gap)));
    const rows = Math.ceil(controls.length / columns);
    const rowHeight = Math.max(...controls.map((control) => this.accessory(control).show_name === false ? 34 : 40));
    const rowGap = gap;
    const controlsPadding = compact ? 22 : 28;
    const neededHeight = rows * rowHeight + Math.max(0, rows - 1) * rowGap + controlsPadding;
    const availableHeight = this.cardHeight - headerHeight - 132;
    return neededHeight <= availableHeight;
  }

  private resolvedControlsPosition(controls: AquariumControl[]): "bottom" | "right" {
    const position = this.config?.controls_position;
    if (position === "bottom" || position === "right") return position;
    if (controls.length === 0 || this.cardWidth === 0 || this.cardHeight === 0) return "bottom";
    const bottomFits = this.inlineControls(controls, "bottom");
    const rightFits = this.cardWidth >= 360 && this.inlineControls(controls, "right");
    const isWide = this.cardWidth > this.cardHeight * 1.15;
    return rightFits && (!bottomFits || isWide) ? "right" : "bottom";
  }

  private renderAccessoryIllustration(control: AquariumControl, visible: boolean, tankShape: TankShape) {
    if (!visible || ["light", "filter", "co2"].includes(control)) return nothing;
    const positions = {
      square: { left: 319, right: 568, center: 444, outer: 590 },
      rectangle: { left: 256, right: 631, center: 444, outer: 651 },
      bowl: { left: 319, right: 568, center: 444, outer: 590 },
    }[tankShape];
    const { left, right, center, outer } = positions;
    switch (control) {
      case "heater":
        return svg`<g aria-hidden="true"><rect x="${left + 22}" y="153" width="13" height="104" rx="6" fill="#4b5553" stroke="#d7ded0" stroke-width="2"/><rect x="${left + 26}" y="164" width="5" height="78" rx="2" fill="#e2744c"/><circle cx="${left + 28}" cy="151" r="8" fill="#d5ddd1" stroke="#4b5553" stroke-width="2"/></g>`;
      case "air_pump":
        return svg`<g aria-hidden="true"><rect x="77" y="39" width="66" height="42" rx="8" fill="#536960" stroke="#304b42" stroke-width="2"/><path d="M87 49h26v19H87z" fill="#9fb8a9" stroke="#304b42" stroke-width="2"/><circle cx="129" cy="51" r="4" fill="#d5e18a"/><path d="M110 81v19q0 12 13 12h26q12 0 12 12v146q0 18 18 18h252q14 0 14-14v-13" fill="none" stroke="#526a61" stroke-width="3"/><path d="M${center - 13} 293h26l-4 9h-18z" fill="#657a72" stroke="#344e46" stroke-width="2"/><circle cx="${center - 8}" cy="277" r="3" fill="#effff7"/><circle cx="${center + 1}" cy="265" r="4" fill="#effff7"/><circle cx="${center + 8}" cy="249" r="2.5" fill="#effff7"/></g>`;
      case "powerhead":
      case "wavemaker": {
        const isPowerhead = control === "powerhead";
        const settings = this.accessory(control);
        const side = settings.illustration_side ?? (isPowerhead ? "left" : "right");
        const size = settings.illustration_size ?? "large";
        const scale = size === "small" ? 0.5 : size === "medium" ? 0.75 : 1;
        const anchorX = side === "left" ? left + 2 : right - 2;
        const scaleX = side === "left" ? scale : -scale;
        const pumpTransform = `translate(${anchorX} 198) scale(${scaleX} ${scale}) translate(-10 -198)`;
        const pumpOn = this.entity(control)?.state === "on";
        return svg`<g class="${pumpOn ? "pump-on" : ""}" transform="${pumpTransform}" aria-hidden="true">
          <ellipse cx="10" cy="198" rx="11" ry="28" fill="#151918" stroke="#89948d" stroke-width="2"/>
          <ellipse cx="10" cy="198" rx="6" ry="21" fill="#303734" stroke="#69766e" stroke-width="1.5"/>
          <path d="M18 184h10v28H18m-1-20 12 3m-12 9 12-3" fill="none" stroke="#929c94" stroke-width="4" stroke-linecap="round"/>
          <path d="M25 181q8-5 18-3l19 5q8 2 10 10v10q-2 8-10 10l-19 5q-10 2-18-3z" fill="#252a28" stroke="#101514" stroke-width="2"/>
          <path d="M31 183q8-4 15-2l13 4q6 2 7 8v10q-1 6-7 8l-13 4q-7 2-15-2z" fill="#39403d" stroke="#717b73" stroke-width="1.5"/>
          <path d="M32 185v26m7-27v28m7-27v26m7-24v22m7-19v16" fill="none" stroke="#111615" stroke-width="3"/>
          <circle cx="70" cy="198" r="17" fill="#171c1a" stroke="#7d8981" stroke-width="3"/>
          <circle cx="70" cy="198" r="12" fill="#303734" stroke="#0f1312" stroke-width="2"/>
          <g class="pump-rotor" fill="#929d94" stroke="#111615" stroke-width="1.2">
            <path d="M69 196q-6-12 0-13 7 1 4 13z"/>
            <path d="M72 198q12-6 13 0-1 7-13 4z"/>
            <path d="M70 200q6 12 0 13-7-1-4-13z"/>
            <path d="M67 198q-12 6-13 0 1-7 13-4z"/>
          </g>
          <circle cx="70" cy="198" r="3" fill="#c1cbc2"/>
          <path class="equipment-flow" d="M88 181q8 8 16 0t16 0 16 0 16 0M88 198h58m-58 17q8-8 16 0t16 0 16 0 16 0"/>
        </g>`;
      }
      case "uv_sterilizer":
        return svg`<g aria-hidden="true"><rect x="${center + 37}" y="157" width="19" height="113" rx="9" fill="#536a70" stroke="#344e58" stroke-width="2"/><rect x="${center + 43}" y="168" width="7" height="90" rx="3" fill="#b4e6d5" opacity=".9"/><path d="M${center + 36} 169h21m-21 88h21" stroke="#d7e8d8" stroke-width="3"/></g>`;
      case "protein_skimmer":
        return svg`<g aria-hidden="true"><rect x="${left + 49}" y="47" width="51" height="42" rx="7" fill="#506960" stroke="#304b42" stroke-width="2"/><path d="M${left + 57} 47v-9q0-5 5-5h25q5 0 5 5v9M${left + 61} 60h27v19h-27z" fill="#a8c6b5" stroke="#304b42" stroke-width="2"/><circle cx="${left + 74}" cy="71" r="3" fill="#effff7"/><circle cx="${left + 82}" cy="64" r="2.5" fill="#effff7"/><path d="M${left + 99} 68h16v13h-16" fill="none" stroke="#506960" stroke-width="4"/></g>`;
      case "chiller":
        return svg`<g aria-hidden="true"><rect x="${outer}" y="191" width="55" height="91" rx="8" fill="#607873" stroke="#344e46" stroke-width="2"/><path d="M${outer + 11} 206h33v33h-33z" fill="#a9c5b9" stroke="#344e46" stroke-width="2"/><circle cx="${outer + 27}" cy="222" r="10" fill="none" stroke="#4b645c" stroke-width="2"/><path d="M${outer + 27} 212v20m-9-10h18m-16-7 14 14m0-14-14 14M${right - 7} 197h10v13h-10m0 64h10v10h-10" fill="none" stroke="#506960" stroke-width="2"/></g>`;
      default:
        return nothing;
    }
  }

  private renderScene(options: AquariumSceneOptions) {
    const {
      lightOn, filterOn, co2On, showFilter, showCo2, showFish,
      showSchoolingFish, schoolingFishCount, schoolingFishColor, showGoldFish, goldFishCount,
      showShrimp, tankShape, substrateType, substrateColor,
      showBackgroundPlants, showMidgroundPlants, foregroundPlantDensity, carpetPlantDensity,
      hardscapeType, hardscapeAmount, hardscapeColor, fishCount, fishColors,
      shrimpCount, shrimpColors, showBetta, bettaColor,
      showAccessories,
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
    const safeSubstrateColor = safeColor(substrateColor, SUBSTRATE_DEFAULT_COLORS[substrateType]);
    const safeHardscapeColor = safeColor(hardscapeColor, "#756d60");
    const safeBettaColor = safeColor(bettaColor, "#d24f62");
    const fishPositions = [{ x: 405, y: 180 }, { x: 520, y: 224 }, { x: 355, y: 238 }, { x: 500, y: 143 }, { x: 440, y: 115 }];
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
    const schoolingOffsets = [
      [-30, -12], [-10, -18], [12, -12], [30, -4], [-28, 8],
      [-8, 2], [13, 8], [32, 14], [-15, 22], [10, 23],
    ];
    const safeSchoolingFishColor = safeColor(schoolingFishColor, "#62c6ca");
    const schoolingFishMarkup = Array.from({ length: showSchoolingFish ? schoolingFishCount : 0 }, (_, fishIndex) => {
      const [xOffset, yOffset] = schoolingOffsets[fishIndex] ?? schoolingOffsets[0];
      return svg`<g transform="translate(${470 + xOffset} ${157 + yOffset}) scale(.58)">
        <g class="schooling-fish">
          <path d="M-15 0l-14-10v20z" fill="${safeSchoolingFishColor}" stroke="#315d62" stroke-width="1.3"/>
          <ellipse cx="0" cy="0" rx="19" ry="10" fill="${safeSchoolingFishColor}" stroke="#315d62" stroke-width="1.5"/>
          <path d="M-5-8q3-10 13-9l3 11zM-3 7q4 9 12 7l-4-10z" fill="${safeSchoolingFishColor}" stroke="#315d62" stroke-width="1"/>
          <circle cx="12" cy="-2" r="1.8" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
    });
    const goldFishPositions = [{ x: 390, y: 205 }, { x: 535, y: 177 }, { x: 465, y: 245 }, { x: 550, y: 120 }, { x: 365, y: 155 }];
    const goldFishMarkup = Array.from({ length: showGoldFish ? goldFishCount : 0 }, (_, fishIndex) => {
      const position = goldFishPositions[fishIndex] ?? goldFishPositions[0];
      const scale = fishIndex === 4 ? 0.82 : fishIndex === 3 ? 0.9 : 1;
      return svg`<g transform="translate(${position.x} ${position.y}) scale(${scale})">
        <g class="gold-fish" style="animation-delay:${fishIndex * -2.4}s">
          <path d="M-15 0q-17-19-30-13 3 10 17 15-14 5-17 15 14 7 30-10z" fill="#f49a32" stroke="#8a4c24" stroke-width="1.5"/>
          <path d="M-16 0q4-17 25-16 18 1 24 16-6 15-25 16Q-12 15-16 0z" fill="#f6ad3b" stroke="#8a4c24" stroke-width="1.5"/>
          <path d="M-5-13q7-15 21-10l13 11q-15-6-27 4zM-6 12q8 14 21 9l11-12q-14 7-26-3z" fill="#f08b2f" stroke="#8a4c24" stroke-width="1.2"/>
          <path d="M-1-8q-5 8 0 16" fill="none" stroke="#ffe0a0" stroke-width="2" opacity=".8"/>
          <circle cx="21" cy="-3" r="2" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
    });
    const rockPositionsByAmount: Record<HardscapeAmount, Array<{ x: number; scale: number }>> = {
      few: [{ x: 320, scale: 1 }, { x: 500, scale: 1 }],
      some: [{ x: 275, scale: 1 }, { x: 377, scale: 0.78 }, { x: 481, scale: 1.08 }, { x: 574, scale: 0.78 }],
      many: [{ x: 268, scale: 0.72 }, { x: 333, scale: 0.8 }, { x: 398, scale: 0.76 }, { x: 463, scale: 0.92 }, { x: 528, scale: 0.8 }, { x: 583, scale: 0.68 }],
    };
    const rockMarkup = (hardscapeType === "rocks" ? rockPositionsByAmount[hardscapeAmount] : []).map(({ x, scale }) => svg`
      <g transform="translate(${x} 321) scale(${scale})">
        <path class="rock" style="fill:${safeHardscapeColor};stroke:#574f46" d="M0 0q8-30 34-35 24 4 32 34l-8 13H7z"/>
        <path class="rock-highlight" style="fill:color-mix(in srgb, ${safeHardscapeColor} 62%, white)" d="M10-10q10-19 23-18 12 2 17 15-17-8-40 3"/>
      </g>`);
    const coralMarkup = (hardscapeType === "coral" ? rockPositionsByAmount[hardscapeAmount] : []).map(({ x, scale }) => svg`
      <g transform="translate(${x + 25} 322) scale(${scale})">
        <path class="coral-branch" d="M0 0V-29m0 14-13-13m13 5 13-16m-13 1-3-13m3 32 12-10m-12 0-12-9"/>
        <path class="coral-tip" d="M0-29v-7m-13-6 5 5m21-8-5 7m-16-3 5 5m13 7-6 5"/>
      </g>`);
    const foregroundCount = densityCount(foregroundPlantDensity);
    const foregroundPlantMarkup = Array.from({ length: foregroundCount }, (_, plantIndex) => {
      const x = foregroundCount === 1 ? 440 : 278 + plantIndex * (324 / (foregroundCount - 1));
      const scale = plantIndex % 2 === 0 ? 1 : 0.82;
      return svg`<g transform="translate(${x} 319) scale(${scale})" class="plant-foreground">
        <path d="M0 0q-4-25-20-26 0 19 18 30-10-25 8-35 10 20-5 38 16-21 29-10-8 18-30 23z"/>
      </g>`;
    });
    const carpetLeafCount = densityCount(carpetPlantDensity) * 3;
    const carpetPlantMarkup = Array.from({ length: carpetLeafCount }, (_, leafIndex) => {
      const x = carpetLeafCount === 1 ? 440 : 252 + leafIndex * (386 / (carpetLeafCount - 1));
      return svg`<g transform="translate(${x} 331)" class="plant-carpet">
        <path d="M0 0q-7-8-4-15 8 4 8 11 2-12 9-17 4 10-1 18 11-7 16 0z"/>
      </g>`;
    });
    const shrimpPositions = [{ x: 410, y: 280 }, { x: 500, y: 294 }, { x: 455, y: 270 }];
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
      <g class="${showAccessories.light === false ? "equipment-hidden" : ""}" aria-hidden="true">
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
      <g class="${substrateType === "none" ? "equipment-hidden" : ""}" aria-hidden="true">
        <path fill="${safeSubstrateColor}" d="M248 300q45-13 94 0t96-1t92 2t110-4v37H248z"/>
        ${substrateType === "sand" ? svg`<path class="substrate-shadow" fill="${safeSubstrateColor}" d="M248 321q73-10 143 1t127 0t122-7v18H248z"/>` : nothing}
        ${substrateType === "gravel" ? svg`<g>
          <ellipse class="gravel" cx="269" cy="315" rx="5" ry="3" fill="${safeSubstrateColor}"/><ellipse class="gravel" cx="284" cy="320" rx="7" ry="4" fill="${safeSubstrateColor}"/>
          <ellipse class="gravel" cx="301" cy="314" rx="5" ry="3" fill="${safeSubstrateColor}"/><ellipse class="gravel" cx="320" cy="321" rx="7" ry="4" fill="${safeSubstrateColor}"/>
          <ellipse class="gravel" cx="340" cy="315" rx="6" ry="3" fill="${safeSubstrateColor}"/><ellipse class="gravel" cx="359" cy="321" rx="5" ry="3" fill="${safeSubstrateColor}"/>
          <ellipse class="gravel" cx="380" cy="315" rx="7" ry="4" fill="${safeSubstrateColor}"/><ellipse class="gravel" cx="401" cy="322" rx="6" ry="3" fill="${safeSubstrateColor}"/>
          <ellipse class="gravel" cx="422" cy="316" rx="5" ry="3" fill="${safeSubstrateColor}"/><ellipse class="gravel" cx="442" cy="322" rx="7" ry="4" fill="${safeSubstrateColor}"/>
          <ellipse class="gravel" cx="463" cy="315" rx="6" ry="3" fill="${safeSubstrateColor}"/><ellipse class="gravel" cx="483" cy="321" rx="5" ry="3" fill="${safeSubstrateColor}"/>
          <ellipse class="gravel" cx="504" cy="315" rx="7" ry="4" fill="${safeSubstrateColor}"/><ellipse class="gravel" cx="526" cy="321" rx="5" ry="3" fill="${safeSubstrateColor}"/>
          <ellipse class="gravel" cx="548" cy="315" rx="7" ry="4" fill="${safeSubstrateColor}"/><ellipse class="gravel" cx="570" cy="321" rx="5" ry="3" fill="${safeSubstrateColor}"/>
          <ellipse class="gravel" cx="591" cy="315" rx="6" ry="3" fill="${safeSubstrateColor}"/><ellipse class="gravel" cx="612" cy="321" rx="7" ry="4" fill="${safeSubstrateColor}"/>
        </g>` : nothing}
        ${substrateType === "soil" ? svg`<path d="M254 310q43-6 86 0t90 1 92-2 112-2m-356 12 38-2m47 2 37-3m70 4 43-3m45 4 37-3" fill="none" stroke="color-mix(in srgb, ${safeSubstrateColor} 68%, #241b16)" stroke-width="2" opacity=".6"/>` : nothing}
      </g>
      <g class="${showBackgroundPlants ? "" : "equipment-hidden"}" aria-hidden="true">
        <path class="stem" d="M340 302q-7-104-1-177m0 176q31-105 49-164m-48 162q-34-97-55-148m192 150q-6-114 9-185m-11 184q34-99 54-147m-52 146q-42-85-59-131m153 132q-9-98 17-153m-17 153q28-78 50-111"/>
        <path class="plant-back" d="M340 146q-26-26-17-55 23 12 19 43 2-36 24-51 9 30-23 60m45 17q-7-38 17-55 8 28-14 56 24-35 47-31-7 32-48 43m-120-39q-5-35-32-43-5 29 28 48-31-23-50-14 11 27 55 31m155-62q-4-36 21-53 12 29-19 55 26-28 48-19-11 28-49 39m108 65q3-36 30-45 3 30-27 50 31-24 50-13-14 29-54 31m54 31q2-36 25-46 6 29-22 52 28-26 48-18-11 29-51 36"/>
      </g>
      <g class="${showMidgroundPlants ? "" : "equipment-hidden"}" aria-hidden="true">
        <path class="plant-mid" d="M339 237q-27-23-18-48 24 11 20 38 6-29 26-36 4 25-25 43m153-23q-23-26-10-49 21 15 13 40 11-27 32-29-1 25-32 37m-207 3q-25-20-20-42 23 8 24 32 2-27 21-39 9 23-19 47m280 49q-18-23-6-43 18 13 11 35 9-24 29-25-1 23-29 34"/>
        <path class="plant-vein" d="M339 293l1-144m46 144 3-125m101 123 9-164m-199 163-35-107m277 107 34-82"/>
      </g>
      ${foregroundPlantMarkup}
      ${carpetPlantMarkup}
      ${rockMarkup}
      ${coralMarkup}
      <g clip-path="url(#tank-interior-clip)" aria-hidden="true">${shrimpMarkup}</g>
      <g class="${showFish ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${fishMarkup}</g>
      <g class="${showSchoolingFish ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${schoolingFishMarkup}</g>
      <g class="${showGoldFish ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${goldFishMarkup}</g>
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
      ${ACCESSORIES.map((control) => this.renderAccessoryIllustration(control, showAccessories[control] === true, tankShape))}
      <path d="M${standX} 339h${standWidth}" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
      <path d="M${standX + 9} 344v9m${standWidth - 18} 0v-9" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  }

  render() {
    if (!this.config || !this.hass) return nothing;
    const lightOn = !this.entityId("light") || this.entity("light")?.state === "on";
    const filterOn = this.entity("filter")?.state === "on";
    const co2On = this.entity("co2")?.state === "on";
    const showFilter = Boolean(this.entityId("filter")) && this.accessory("filter").show_in_illustration !== false;
    const showCo2 = Boolean(this.entityId("co2")) && this.accessory("co2").show_in_illustration !== false;
    const tankShape = this.config.tank_shape ?? "rectangle";
    const substrateType = resolveSubstrateType(this.config);
    const substrateColor = resolveSubstrateColor(this.config, substrateType);
    const hardscapeType = this.config.hardscape_type ?? "rocks";
    const hardscapeAmount = this.config.hardscape_amount ?? "some";
    const hardscapeColor = this.config.hardscape_color ?? "#756d60";
    const fishCount = boundedCount(this.config.fish_count, 2, 5);
    const schoolingFishCount = boundedCount(this.config.schooling_fish_count, 5, 10);
    const goldFishCount = boundedCount(this.config.gold_fish_count, 1, 5);
    const shrimpCount = boundedCount(this.config.shrimp_count, 1, 3);
    const assigned = ACCESSORIES.filter((control) => Boolean(this.entityId(control))).length;
    const configuredControls = ACCESSORIES.filter((control) => Boolean(this.entityId(control)) && this.accessory(control).show_control !== false);
    const controlsPosition = this.resolvedControlsPosition(configuredControls);
    const showInline = this.inlineControls(configuredControls, controlsPosition);
    const controlsClass = this.controlsAreIconOnly(configuredControls) ? "icons-only" : "";
    const showAccessories = Object.fromEntries(ACCESSORIES.map((control) => [
      control,
      (control === "light" || Boolean(this.entityId(control))) && this.accessory(control).show_in_illustration !== false,
    ])) as Partial<Record<AquariumControl, boolean>>;
    const sceneOptions: AquariumSceneOptions = {
      lightOn,
      filterOn,
      co2On,
      showFilter,
      showCo2,
      showFish: this.config.show_fish !== false,
      showSchoolingFish: this.config.show_schooling_fish === true,
      schoolingFishCount,
      schoolingFishColor: this.config.schooling_fish_color ?? "#62c6ca",
      showGoldFish: this.config.show_gold_fish === true,
      goldFishCount,
      showBackgroundPlants: this.config.show_background_plants ?? this.config.show_plants !== false,
      showMidgroundPlants: this.config.show_midground_plants ?? this.config.show_plants !== false,
      foregroundPlantDensity: this.config.foreground_plants ?? (this.config.show_plants !== false ? "some" : "none"),
      carpetPlantDensity: this.config.carpet_plants ?? "none",
      hardscapeType,
      hardscapeAmount,
      hardscapeColor,
      showShrimp: this.config.show_shrimp === true,
      fishCount,
      fishColors: this.fishColors,
      shrimpCount,
      shrimpColors: this.shrimpColors,
      showBetta: this.config.show_betta === true,
      bettaColor: this.config.betta_color ?? "#d24f62",
      tankShape,
      substrateType,
      substrateColor,
      showAccessories,
    };
    return html`<ha-card>
      ${this.config.show_title !== false ? html`<header class="header"><h2>${this.config.name?.trim() || "Planted aquarium"}</h2><span class="subtitle">${assigned}/10 accessories connected</span></header>` : nothing}
      <div class="content controls-${controlsPosition}">
        <div class="scene">${this.renderScene(sceneOptions)}</div>
        <div class="controls ${controlsClass}">
          ${showInline ? configuredControls.map((control) => this.renderControl(control)) : configuredControls.length ? html`
            <button class="more-controls" @click=${this.openControlsDialog}>Accessories (${configuredControls.length})</button>` : nothing}
          ${assigned === 0 ? html`<p class="missing">Choose accessory entities in the card editor.</p>` : nothing}
        </div>
      </div>
      ${showInline || configuredControls.length === 0 ? nothing : html`<dialog aria-labelledby="accessories-title" @click=${(event: Event) => { if (event.target === event.currentTarget) this.closeControlsDialog(); }}>
        <div class="dialog-header"><h3 id="accessories-title">Accessories</h3><button aria-label="Close" @click=${this.closeControlsDialog}>×</button></div>
        <div class="dialog-controls">${configuredControls.map((control) => this.renderControl(control, true))}</div>
      </dialog>`}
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
    ha-icon-picker { display: block; }
    details { display: grid; gap: 10px; min-width: 0; padding: 8px 0; border-top: 1px solid var(--divider-color); }
    summary { overflow: hidden; color: var(--primary-text-color); font-weight: 600; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }
  `;

  setConfig(config: AquariumCardConfig): void {
    this.config = { ...config, entities: { ...config.entities }, accessories: { ...config.accessories } };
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
    this.fireConfig({ ...this.config, controls_position: (event.currentTarget as HTMLSelectElement).value as "auto" | "bottom" | "right" });
  }

  private updateAccessory(control: AquariumControl, key: keyof AquariumAccessoryConfig, value: string | boolean | undefined): void {
    this.fireConfig({
      ...this.config,
      accessories: {
        ...this.config.accessories,
        [control]: { ...this.config.accessories?.[control], [key]: value },
      },
    });
  }

  private updateAccessoryEntity(control: AquariumControl, event: CustomEvent<{ value?: string }>): void {
    const entities = { ...this.config.entities };
    delete entities[control];
    this.fireConfig({
      ...this.config,
      entities,
      accessories: {
        ...this.config.accessories,
        [control]: { ...this.config.accessories?.[control], entity: event.detail.value },
      },
    });
  }

  private updateAccessoryName(control: AquariumControl, event: Event): void {
    this.updateAccessory(control, "name", (event.currentTarget as HTMLInputElement).value);
  }

  private updateAccessoryIcon(control: AquariumControl, event: CustomEvent<{ value?: string }>): void {
    this.updateAccessory(control, "icon", event.detail.value);
  }

  private updateAccessoryToggle(control: AquariumControl, key: keyof AquariumAccessoryConfig, event: Event): void {
    this.updateAccessory(control, key, (event.currentTarget as HTMLInputElement).checked);
  }

  private updateVisibility(option: AquariumVisibilityOption, event: Event): void {
    this.fireConfig({ ...this.config, [option]: (event.currentTarget as HTMLInputElement).checked });
  }

  private updateTankShape(event: Event): void {
    this.fireConfig({ ...this.config, tank_shape: (event.currentTarget as HTMLSelectElement).value as TankShape });
  }

  private updateSubstrateType(event: Event): void {
    this.fireConfig({ ...this.config, substrate_type: (event.currentTarget as HTMLSelectElement).value as SubstrateType });
  }

  private updateHardscapeType(event: Event): void {
    this.fireConfig({ ...this.config, hardscape_type: (event.currentTarget as HTMLSelectElement).value as HardscapeType });
  }

  private updateHardscapeAmount(event: Event): void {
    this.fireConfig({ ...this.config, hardscape_amount: (event.currentTarget as HTMLSelectElement).value as HardscapeAmount });
  }

  private updatePlantDensity(option: "foreground_plants" | "carpet_plants", event: Event): void {
    this.fireConfig({ ...this.config, [option]: (event.currentTarget as HTMLSelectElement).value as PlantDensity });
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
          <select id="controls-position" .value=${this.config.controls_position ?? "auto"} @change=${this.updateControlsPosition}>
            <option value="auto">Auto</option><option value="bottom">Bottom</option><option value="right">Right side</option>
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
              <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option>
            </select>
          </div>`}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_schooling_fish === true} @change=${(event: Event) => this.updateVisibility("show_schooling_fish", event)}>Show schooling fish</label>
        ${this.config.show_schooling_fish === true ? html`
          <div class="number-field"><label for="schooling-fish-count">Number of schooling fish</label>
            <select id="schooling-fish-count" class="number-input" .value=${String(boundedCount(this.config.schooling_fish_count, 5, 10))} @change=${(event: Event) => this.updateCount("schooling_fish_count", event)}>
              ${Array.from({ length: 10 }, (_, index) => html`<option value=${index + 1}>${index + 1}</option>`)}
            </select>
          </div>
          <div class="field"><label for="schooling-fish-color">Schooling fish color</label>
            <input id="schooling-fish-color" class="color-input" type="color" .value=${this.config.schooling_fish_color ?? "#62c6ca"} @input=${(event: Event) => this.updateColor("schooling_fish_color", event)}></div>` : nothing}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_betta === true} @change=${(event: Event) => this.updateVisibility("show_betta", event)}>Show betta</label>
        ${this.config.show_betta === true ? html`<div class="field"><label for="betta-color">Betta color</label>
          <input id="betta-color" class="color-input" type="color" .value=${this.config.betta_color ?? "#d24f62"} @input=${(event: Event) => this.updateColor("betta_color", event)}></div>` : nothing}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_shrimp === true} @change=${(event: Event) => this.updateVisibility("show_shrimp", event)}>Show cherry shrimp</label>
        ${this.config.show_shrimp === true ? html`<div class="number-field"><label for="shrimp-count">Number of shrimp</label>
          <select id="shrimp-count" class="number-input" .value=${String(boundedCount(this.config.shrimp_count, 1, 2))} @change=${(event: Event) => this.updateCount("shrimp_count", event)}>
            <option value="1">1</option><option value="2">2</option><option value="3">3</option>
          </select>
        </div>` : nothing}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_gold_fish === true} @change=${(event: Event) => this.updateVisibility("show_gold_fish", event)}>Show goldfish</label>
        ${this.config.show_gold_fish === true ? html`<div class="number-field"><label for="gold-fish-count">Number of goldfish</label>
          <select id="gold-fish-count" class="number-input" .value=${String(boundedCount(this.config.gold_fish_count, 1, 5))} @change=${(event: Event) => this.updateCount("gold_fish_count", event)}>
            ${Array.from({ length: 5 }, (_, index) => html`<option value=${index + 1}>${index + 1}</option>`)}
          </select>
        </div>` : nothing}
      </fieldset>
      <fieldset class="section"><legend>Aquascape</legend>
        <div class="field"><label for="substrate-type">Substrate</label>
          <select id="substrate-type" .value=${resolveSubstrateType(this.config)} @change=${this.updateSubstrateType}>
            <option value="gravel">Gravel</option><option value="sand">Sand</option><option value="soil">Soil</option><option value="none">None</option>
          </select>
        </div>
        ${resolveSubstrateType(this.config) !== "none" ? html`<div class="field"><label for="substrate-color">Substrate color</label>
          <input id="substrate-color" class="color-input" type="color" .value=${resolveSubstrateColor(this.config, resolveSubstrateType(this.config))} @input=${(event: Event) => this.updateColor("substrate_color", event)}></div>` : nothing}
        <div class="field"><label for="hardscape-type">Hardscaping</label>
          <select id="hardscape-type" .value=${this.config.hardscape_type ?? "rocks"} @change=${this.updateHardscapeType}>
            <option value="rocks">Rocks</option><option value="coral">Coral</option><option value="none">None</option>
          </select>
        </div>
        ${this.config.hardscape_type !== "none" ? html`
          <div class="field"><label for="hardscape-amount">Amount</label>
            <select id="hardscape-amount" .value=${this.config.hardscape_amount ?? "some"} @change=${this.updateHardscapeAmount}>
              <option value="few">Few</option><option value="some">Some</option><option value="many">Many</option>
            </select>
          </div>
          ${this.config.hardscape_type === "rocks" ? html`<div class="field"><label for="hardscape-color">Rock color</label>
            <input id="hardscape-color" class="color-input" type="color" .value=${this.config.hardscape_color ?? "#756d60"} @input=${(event: Event) => this.updateColor("hardscape_color", event)}></div>` : nothing}` : nothing}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_background_plants ?? this.config.show_plants !== false} @change=${(event: Event) => this.updateVisibility("show_background_plants", event)}>Background plants (tall)</label>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_midground_plants ?? this.config.show_plants !== false} @change=${(event: Event) => this.updateVisibility("show_midground_plants", event)}>Midground plants</label>
        <div class="field"><label for="foreground-plants">Foreground plants (short)</label>
          <select id="foreground-plants" .value=${this.config.foreground_plants ?? (this.config.show_plants !== false ? "some" : "none")} @change=${(event: Event) => this.updatePlantDensity("foreground_plants", event)}>
            <option value="none">None</option><option value="few">Few</option><option value="some">Some</option><option value="many">Many</option>
          </select>
        </div>
        <div class="field"><label for="carpet-plants">Carpet plants</label>
          <select id="carpet-plants" .value=${this.config.carpet_plants ?? "none"} @change=${(event: Event) => this.updatePlantDensity("carpet_plants", event)}>
            <option value="none">None</option><option value="few">Few</option><option value="some">Some</option><option value="many">Many</option>
          </select>
        </div>
      </fieldset>
      <fieldset class="section"><legend>Accessories</legend>
        ${ACCESSORIES.map((control) => {
          const settings = this.config.accessories?.[control] ?? {};
          const entityId = settings.entity || this.config.entities?.[control] || "";
          const binarySensor = entityId.startsWith("binary_sensor.");
          const domains = control === "light" ? ["switch", "input_boolean", "light", "binary_sensor"] : ["switch", "input_boolean", "binary_sensor"];
          return html`<details>
            <summary>${CONTROL_LABELS[control]}${entityId ? `: ${entityId}` : ""}</summary>
            <div class="field"><label>${CONTROL_LABELS[control]} entity</label>
              <ha-entity-picker .hass=${this.hass} .value=${entityId}
                .includeDomains=${domains}
                @value-changed=${(event: CustomEvent<{ value?: string }>) => this.updateAccessoryEntity(control, event)}></ha-entity-picker>
            </div>
            ${entityId ? html`
              <div class="field"><label>Name</label><input .value=${settings.name ?? CONTROL_LABELS[control]} @input=${(event: Event) => this.updateAccessoryName(control, event)}></div>
              <div class="field"><label>Icon</label><ha-icon-picker .hass=${this.hass} .value=${settings.icon ?? DEFAULT_ICONS[control]}
                @value-changed=${(event: CustomEvent<{ value?: string }>) => this.updateAccessoryIcon(control, event)}></ha-icon-picker></div>
              <label class="checkbox-field"><input type="checkbox" .checked=${settings.show_icon !== false}
                @change=${(event: Event) => this.updateAccessoryToggle(control, "show_icon", event)}>Show icon</label>
              <label class="checkbox-field"><input type="checkbox" .checked=${settings.show_name !== false}
                @change=${(event: Event) => this.updateAccessoryToggle(control, "show_name", event)}>Show name</label>
              <label class="checkbox-field"><input type="checkbox" .checked=${settings.show_in_illustration !== false}
                @change=${(event: Event) => this.updateAccessoryToggle(control, "show_in_illustration", event)}>Show in aquarium illustration</label>
              ${control === "powerhead" || control === "wavemaker" ? html`
                <div class="field"><label>Illustration side</label>
                  <select .value=${settings.illustration_side ?? (control === "powerhead" ? "left" : "right")}
                    @change=${(event: Event) => this.updateAccessory(control, "illustration_side", (event.currentTarget as HTMLSelectElement).value)}>
                    <option value="left">Left</option><option value="right">Right</option>
                  </select>
                </div>
                <div class="field"><label>Illustration size</label>
                  <select .value=${settings.illustration_size ?? "large"}
                    @change=${(event: Event) => this.updateAccessory(control, "illustration_size", (event.currentTarget as HTMLSelectElement).value)}>
                    <option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option>
                  </select>
                </div>` : nothing}
              <label class="checkbox-field"><input type="checkbox" .checked=${settings.show_control !== false}
                @change=${(event: Event) => this.updateAccessoryToggle(control, "show_control", event)}>Show control</label>
              <label class="checkbox-field"><input type="checkbox" .checked=${binarySensor || settings.view_only === true} ?disabled=${binarySensor}
                @change=${(event: Event) => this.updateAccessoryToggle(control, "view_only", event)}>Display as view only</label>
            ` : nothing}
          </details>`;
        })}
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