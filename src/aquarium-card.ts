import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";

type AquariumControl = "light" | "filter" | "co2" | "heater" | "air_pump" | "powerhead" | "wavemaker" | "uv_sterilizer" | "protein_skimmer" | "chiller";
type EquipmentPosition = "top_left" | "top_center" | "top_right" | "middle_left" | "middle_center" | "middle_right" | "bottom_left" | "bottom_center" | "bottom_right";
type EquipmentLabel = "icon_name" | "icon" | "name";
type EquipmentShow = "both" | "illustration" | "control";
type EquipmentControlType = "allow" | "view" | "more_info";
type TankShape = "square" | "rectangle" | "bowl";
type TankClickAction = "none" | "more_info" | "toggle" | "navigate" | "url";
type SubstrateType = "gravel" | "fine_gravel" | "pea_gravel" | "black_gravel" | "river_pebbles" | "coarse_sand" | "fine_sand" | "aragonite_sand" | "active_aquasoil" | "clay_gravel";
type SubstrateParticle = "round" | "angular" | "sand" | "porous" | "shell" | "soil";
type RockStyle = "none" | "seiryu" | "dragon" | "lava" | "slate" | "river";
type WoodStyle = "none" | "spider" | "manzanita" | "mopani" | "malaysian" | "cholla";
type BackgroundPlantStyle = "none" | "vallisneria" | "rotala" | "limnophila" | "amazon_sword" | "hygrophila";
type MidgroundPlantStyle = "none" | "cryptocoryne_wendtii" | "anubias_nana" | "java_fern" | "bucephalandra" | "staurogyne_repens";
type ForegroundPlantStyle = "none" | "dwarf_hairgrass" | "helanthium_tenellum" | "marsilea_hirsuta" | "glossostigma" | "pogostemon_helferi";
type CarpetPlantStyle = "none" | "monte_carlo" | "hc_cuba" | "java_moss" | "riccia_fluitans" | "fissidens_fontanus";
type PlantLayer = "background_plants" | "midground_plants" | "foreground_plants" | "carpet_plants";
type PlantStyle = BackgroundPlantStyle | MidgroundPlantStyle | ForegroundPlantStyle | CarpetPlantStyle;
type LivestockType = "betta" | "tetra" | "guppy" | "molly" | "barb" | "platy" | "corydoras" | "angelfish" | "goldfish" | "dwarf_gourami" | "discus" | "shrimp" | "clown_loach" | "kuhli_loach" | "tiger_loach" | "nerite_snail" | "mystery_snail" | "assassin_snail" | "electric_yellow_cichlid" | "convict_cichlid" | "peacock_cichlid" | "flowerhorn_cichlid" | "demasoni_cichlid";

interface AquariumLivestock {
  type?: LivestockType;
  color?: string;
  size?: number;
  count?: number;
  schooling?: boolean;
}
type AquariumVisibilityOption = "show_fish" | "show_shrimp" | "show_betta" | "show_schooling_fish" | "show_gold_fish";
type AquariumColorOption = "substrate_color" | "betta_color" | "schooling_fish_color";
type AquariumCountOption = "fish_count" | "shrimp_count" | "schooling_fish_count" | "gold_fish_count";

interface AquariumCardConfig {
  type?: string;
  livestock?: AquariumLivestock[];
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
  background_plants?: BackgroundPlantStyle;
  midground_plants?: MidgroundPlantStyle;
  foreground_plants?: ForegroundPlantStyle;
  carpet_plants?: CarpetPlantStyle;
  rocks_stones?: RockStyle;
  driftwood?: WoodStyle;
  substrate_type?: SubstrateType;
  substrate_color?: string;
  show_shrimp?: boolean;
  shrimp_count?: number;
  show_betta?: boolean;
  betta_color?: string;
  tank_shape?: TankShape;
  tank_click_action?: TankClickAction;
  tank_click_entity?: string;
  tank_click_path?: string;
  tank_click_url?: string;
  show_maintenance?: boolean;
  maintenance_entity?: string;
  maintenance_position?: "top" | "bottom";
  equipment?: AquariumEquipment[];
  entities?: Partial<Record<AquariumControl, string>>;
  accessories?: Partial<Record<AquariumControl, AquariumAccessoryConfig>>;
}

interface AquariumEquipment {
  type?: AquariumControl;
  style?: string;
  entity?: string;
  name?: string;
  icon?: string;
  label?: EquipmentLabel;
  show?: EquipmentShow;
  control_type?: EquipmentControlType;
  position?: EquipmentPosition;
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
  equipment: AquariumEquipment[];
  lightOn: boolean;
  showFish: boolean;
  showSchoolingFish: boolean;
  schoolingFishCount: number;
  schoolingFishColor: string;
  showGoldFish: boolean;
  goldFishCount: number;
  backgroundPlantStyle: BackgroundPlantStyle;
  midgroundPlantStyle: MidgroundPlantStyle;
  foregroundPlantStyle: ForegroundPlantStyle;
  carpetPlantStyle: CarpetPlantStyle;
  rockStyle: RockStyle;
  woodStyle: WoodStyle;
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
}

interface HassEntity {
  state: string;
  attributes: { friendly_name?: string; [key: string]: unknown };
}

interface HomeAssistant {
  states: Record<string, HassEntity>;
  config?: { time_zone?: string };
  callService: (domain: string, service: string, data: Record<string, unknown>) => Promise<unknown> | void;
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
    loadCardHelpers?: () => Promise<unknown>;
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
export const EQUIPMENT_STYLES: Record<AquariumControl, Array<{ value: string; label: string; top?: boolean }>> = {
  light: [{ value: "led_bar", label: "LED Bar", top: true }, { value: "clip_on", label: "Clip-on Light", top: true }, { value: "pendant", label: "Pendant Light", top: true }],
  filter: [{ value: "hang_on_back", label: "Hang-on-back", top: true }, { value: "canister", label: "Canister Spray Nozzle" }, { value: "sponge", label: "Sponge" }],
  co2: [{ value: "ceramic_diffuser", label: "Ceramic Diffuser" }, { value: "glass_diffuser", label: "Glass Diffuser" }, { value: "reactor", label: "Internal Reactor" }],
  heater: [{ value: "glass", label: "Glass Heater" }, { value: "titanium", label: "Titanium Heater" }, { value: "guarded", label: "Guarded Heater" }],
  air_pump: [{ value: "air_stone", label: "Diaphragm Pump & Air Stone" }, { value: "bubble_bar", label: "Dual-outlet Pump & Bubble Bar" }, { value: "ring", label: "Linear Pump & Bubble Ring" }],
  powerhead: [{ value: "submersible", label: "Submersible Pump" }, { value: "directional", label: "Directional Powerhead" }, { value: "venturi", label: "Venturi Powerhead" }],
  wavemaker: [{ value: "propeller", label: "Propeller" }, { value: "gyre", label: "Crossflow Gyre" }, { value: "compact", label: "Compact Propeller" }],
  uv_sterilizer: [{ value: "internal", label: "Internal UV" }, { value: "inline", label: "Inline UV" }, { value: "hang_on", label: "Hang-on UV", top: true }],
  protein_skimmer: [{ value: "hang_on_back", label: "Hang-on-back", top: true }, { value: "internal", label: "Internal Skimmer", top: true }, { value: "nano", label: "Nano Skimmer", top: true }],
  chiller: [{ value: "compressor", label: "Compressor Chiller" }, { value: "thermoelectric", label: "Thermoelectric Chiller" }, { value: "cooling_fan", label: "Cooling Fan", top: true }],
};
const resolveEquipmentStyle = (item: AquariumEquipment) => {
  const styles = EQUIPMENT_STYLES[item.type!];
  return styles.find((style) => style.value === item.style) ?? styles[0];
};
const EQUIPMENT_POSITIONS: EquipmentPosition[] = ["top_left", "top_center", "top_right", "middle_left", "middle_center", "middle_right", "bottom_left", "bottom_center", "bottom_right"];
const optionLabel = (value: string) => value.split("_").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
const todayDate = (timeZone?: string): string => {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
};
const dateDay = (value: string): number | undefined => {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:\s|$)/.exec(value);
  if (!match) return undefined;
  const date = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === `${match[1]}-${match[2]}-${match[3]}` ? date.getTime() / 86400000 : undefined;
};
const equipmentControlType = (item: AquariumEquipment): EquipmentControlType =>
  item.entity?.startsWith("binary_sensor.") && (!item.control_type || item.control_type === "allow") ? "view" : item.control_type ?? "allow";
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

const BACKGROUND_PLANT_OPTIONS: Array<{ value: BackgroundPlantStyle; label: string }> = [
  { value: "none", label: "None" },
  { value: "vallisneria", label: "Vallisneria (ribbon leaves)" },
  { value: "rotala", label: "Rotala (paired round leaves)" },
  { value: "limnophila", label: "Limnophila (feathery stems)" },
  { value: "amazon_sword", label: "Amazon Sword (broad rosette)" },
  { value: "hygrophila", label: "Hygrophila (opposite oval leaves)" },
];
const MIDGROUND_PLANT_OPTIONS: Array<{ value: MidgroundPlantStyle; label: string }> = [
  { value: "none", label: "None" },
  { value: "cryptocoryne_wendtii", label: "Cryptocoryne wendtii (wavy rosette)" },
  { value: "anubias_nana", label: "Anubias nana (thick oval leaves)" },
  { value: "java_fern", label: "Java Fern (pinnate fronds)" },
  { value: "bucephalandra", label: "Bucephalandra (small wavy leaves)" },
  { value: "staurogyne_repens", label: "Staurogyne repens (compact bush)" },
];
const FOREGROUND_PLANT_OPTIONS: Array<{ value: ForegroundPlantStyle; label: string }> = [
  { value: "none", label: "None" },
  { value: "dwarf_hairgrass", label: "Dwarf Hairgrass (fine blades)" },
  { value: "helanthium_tenellum", label: "Helanthium tenellum (short swords)" },
  { value: "marsilea_hirsuta", label: "Marsilea hirsuta (clover leaves)" },
  { value: "glossostigma", label: "Glossostigma (paired round leaves)" },
  { value: "pogostemon_helferi", label: "Pogostemon helferi (star rosettes)" },
];
const CARPET_PLANT_OPTIONS: Array<{ value: CarpetPlantStyle; label: string }> = [
  { value: "none", label: "None" },
  { value: "monte_carlo", label: "Monte Carlo (round runner leaves)" },
  { value: "hc_cuba", label: "HC Cuba (tiny dense leaves)" },
  { value: "java_moss", label: "Java Moss (branching moss)" },
  { value: "riccia_fluitans", label: "Riccia fluitans (forked thalli)" },
  { value: "fissidens_fontanus", label: "Fissidens fontanus (feather moss)" },
];
const ROCK_STYLE_OPTIONS: Array<{ value: RockStyle; label: string }> = [
  { value: "none", label: "None" },
  { value: "seiryu", label: "Seiryu Stone (jagged, veined limestone)" },
  { value: "dragon", label: "Dragon Stone (eroded, pitted ridges)" },
  { value: "lava", label: "Lava Rock (porous volcanic stone)" },
  { value: "slate", label: "Slate (layered, flat shards)" },
  { value: "river", label: "River Stones (smooth, rounded pebbles)" },
];
const WOOD_STYLE_OPTIONS: Array<{ value: WoodStyle; label: string }> = [
  { value: "none", label: "None" },
  { value: "spider", label: "Spider Wood (radiating roots)" },
  { value: "manzanita", label: "Manzanita (branching hardwood)" },
  { value: "mopani", label: "Mopani (heavy, twisted trunk)" },
  { value: "malaysian", label: "Malaysian Driftwood (sinuous roots)" },
  { value: "cholla", label: "Cholla Wood (hollow cactus skeleton)" },
];

const FISH_COLORS = ["#e6a354", "#65b9a2", "#e17f5f", "#d8c65c", "#8a9bda", "#ef91a8"];
const LIVESTOCK: Record<LivestockType, { label: string; color: string; scale: number; depth: number; motion: "swim" | "bottom" | "crawl" }> = {
  betta: { label: "Betta", color: "#d24f62", scale: 0.8, depth: 145, motion: "swim" },
  tetra: { label: "Tetra", color: "#58c4d5", scale: 0.48, depth: 175, motion: "swim" },
  guppy: { label: "Guppy", color: "#ec9256", scale: 0.55, depth: 140, motion: "swim" },
  molly: { label: "Molly", color: "#40434a", scale: 0.72, depth: 155, motion: "swim" },
  barb: { label: "Barb", color: "#e6b964", scale: 0.65, depth: 180, motion: "swim" },
  platy: { label: "Platy", color: "#ec8a49", scale: 0.62, depth: 165, motion: "swim" },
  corydoras: { label: "Corydoras Catfish", color: "#c2af91", scale: 0.62, depth: 292, motion: "bottom" },
  angelfish: { label: "Angel Fish", color: "#c7c9bd", scale: 0.95, depth: 185, motion: "swim" },
  goldfish: { label: "Gold Fish", color: "#f2a13c", scale: 1.05, depth: 190, motion: "swim" },
  dwarf_gourami: { label: "Dwarf Gourami", color: "#e27f62", scale: 0.73, depth: 150, motion: "swim" },
  discus: { label: "Discus", color: "#df8a68", scale: 1.08, depth: 180, motion: "swim" },
  shrimp: { label: "Shrimp", color: "#d84e4e", scale: 0.55, depth: 298, motion: "bottom" },
  clown_loach: { label: "Clown Loach", color: "#eb9b49", scale: 0.94, depth: 285, motion: "bottom" },
  kuhli_loach: { label: "Kuhli Loach", color: "#d89b6e", scale: 0.8, depth: 295, motion: "bottom" },
  tiger_loach: { label: "Tiger Loach", color: "#cbb17c", scale: 0.88, depth: 290, motion: "bottom" },
  nerite_snail: { label: "Nerite Snail", color: "#d6b36a", scale: 0.5, depth: 298, motion: "crawl" },
  mystery_snail: { label: "Mystery Snail", color: "#e3bd5a", scale: 0.72, depth: 298, motion: "crawl" },
  assassin_snail: { label: "Assassin Snail", color: "#d1ae6d", scale: 0.5, depth: 298, motion: "crawl" },
  electric_yellow_cichlid: { label: "Electric Yellow Cichlid", color: "#f6d925", scale: 0.82, depth: 215, motion: "swim" },
  convict_cichlid: { label: "Convict Cichlid", color: "#a3b8c2", scale: 0.9, depth: 220, motion: "swim" },
  peacock_cichlid: { label: "Peacock Cichlid", color: "#247ad5", scale: 0.94, depth: 215, motion: "swim" },
  flowerhorn_cichlid: { label: "Flowerhorn Cichlid", color: "#e04e59", scale: 1.18, depth: 190, motion: "swim" },
  demasoni_cichlid: { label: "Demasoni Cichlid", color: "#63c7f1", scale: 0.72, depth: 230, motion: "swim" },
};
const SHRIMP_COLORS = ["#d84e4e", "#ed7a42", "#d84e83", "#bb5540"];
const DEFAULT_SUBSTRATE_COLOR = "#867761";
const SUBSTRATE_OPTIONS: Array<{ value: SubstrateType; label: string; particle: SubstrateParticle; spacing: number; size: number; rows: number }> = [
  { value: "gravel", label: "Gravel", particle: "round", spacing: 13, size: 8, rows: 4 },
  { value: "fine_gravel", label: "Fine Gravel", particle: "round", spacing: 8, size: 5.5, rows: 5 },
  { value: "pea_gravel", label: "Pea Gravel", particle: "round", spacing: 18, size: 11, rows: 3 },
  { value: "black_gravel", label: "Black Aquarium Gravel", particle: "angular", spacing: 12, size: 8, rows: 4 },
  { value: "river_pebbles", label: "Small River Pebbles", particle: "round", spacing: 23, size: 16, rows: 3 },
  { value: "coarse_sand", label: "Coarse Sand", particle: "angular", spacing: 7, size: 4.5, rows: 5 },
  { value: "fine_sand", label: "Fine Sand", particle: "sand", spacing: 4, size: 3.8, rows: 6 },
  { value: "aragonite_sand", label: "Aragonite Sand", particle: "shell", spacing: 8, size: 6.5, rows: 4 },
  { value: "active_aquasoil", label: "Active Aquasoil", particle: "soil", spacing: 9, size: 7, rows: 4 },
  { value: "clay_gravel", label: "Clay-Based Gravel", particle: "porous", spacing: 13, size: 9, rows: 4 },
];

function boundedCount(value: number | undefined, fallback: number, maximum: number): number {
  return Number.isFinite(value) ? Math.min(maximum, Math.max(1, Math.floor(value as number))) : fallback;
}

function constrainLivestockPosition(tankShape: TankShape, x: number, y: number, horizontalRadius: number, verticalRadius: number) {
  const bowlLeftAt = (height: number) => {
    if (height <= 181) return 307 + (height - 68) * 7 / 113;
    const progress = (212 - Math.sqrt(212 ** 2 - 240 * (height - 181))) / 120;
    return 314 + 12 * progress + 51 * progress ** 2;
  };
  let bottom = 333;
  if (tankShape === "bowl" && 443.5 - horizontalRadius < 377) {
    const progress = (Math.sqrt(12 ** 2 + 204 * (443.5 - horizontalRadius - 314)) - 12) / 102;
    bottom = 181 + 212 * progress - 60 * progress ** 2;
  }
  const constrainedY = Math.max(68 + verticalRadius, Math.min(bottom - verticalRadius, y));
  const left = tankShape === "bowl" ? bowlLeftAt(constrainedY + verticalRadius) : tankShape === "square" ? 310 : 247;
  const right = tankShape === "bowl" ? 887 - left : tankShape === "square" ? 577 : 640;
  return { x: Math.max(left + horizontalRadius, Math.min(right - horizontalRadius, x)), y: constrainedY };
}

function livestockIllustration(type: LivestockType, color: string) {
  const outline = "#504b43";
  if (type === "shrimp") return svg`<g fill=${color} stroke=${outline} stroke-width="1.3"><path d="M-23 0l-9-7 3 12 8 3M-23 0q5-13 18-12 17 0 23 10l10 3-10 7q-20 9-41-4z"/><path d="M-12-10q6 8 3 17m7-19q6 8 3 19m7-17q5 7 2 14M-15 7l-6 7m13-5-3 7m10-7v7m6-8 5 7M14-8q10-14 19-14M14-8q14-8 21-7" fill="none"/><circle cx="14" cy="-7" r="1.7" fill="#222"/></g>`;
  if (["nerite_snail", "mystery_snail", "assassin_snail"].includes(type)) return svg`<g stroke=${outline} stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-18 8q5-6 15-6h13l9-5 3-8m-7 8 1-8M-18 8q12 6 36 2l4-4" fill="#b9aa91"/>${type === "assassin_snail" ? svg`<path d="M-14 5Q-16-5-8-9L-17-20 3-14Q16-9 13 4Z" fill=${color}/><path d="M-12-15l8 7m-6 2L5 2" fill="none" stroke="#5d4933" stroke-width="4"/>` : svg`<ellipse cx="-2" cy="-3" rx="15" ry=${type === "mystery_snail" ? 16 : 12} fill=${color}/>${type === "nerite_snail" ? svg`<path d="M-12-11l7 16m-1-20 8 20m0-19 7 14" fill="none" stroke="#52472f" stroke-width="3"/>` : svg`<path d="M5-5q0-8-8-7-8 1-7 9 1 7 7 6 5-1 4-5-1-3-4-2" fill="none" opacity=".55"/>`}`}</g>`;
  if (["electric_yellow_cichlid", "convict_cichlid", "peacock_cichlid", "flowerhorn_cichlid", "demasoni_cichlid"].includes(type)) {
    const flowerhorn = type === "flowerhorn_cichlid";
    return svg`<g stroke="#35434a" stroke-width="1.1" stroke-linejoin="round">
      <path d="M-22-2Q-33-16-41-14L-38 0-41 14Q-31 16-22 4Z" fill=${color}/>
      <path d="M-18-10Q-16-21-5-22L17-20 24-13 15-9M-14 10Q-8 20 9 20L20 12 12 8" fill=${color}/>
      ${type === "electric_yellow_cichlid" ? svg`<path d="M-17-15Q-8-22 6-21l11 1 5 5Q4-18-17-12Z" fill="#252e30" stroke="none"/><path d="M-3 16l11 3 9-7-2 7-11 5z" fill="#252e30" stroke="none"/>` : nothing}
      <path d=${flowerhorn ? "M-23 0Q-19-15 6-15 10-29 23-26 35-23 33-10 39-4 35 3 28 15 7 16-14 16-23 5Z" : "M-23 0Q-17-14 4-14 22-14 31-5 36 0 31 5 23 15 4 15-16 14-23 4Z"} fill=${color}/>
      ${type === "convict_cichlid" ? svg`<path d="M-18-7l1 14M-13-11l1 22M-7-13l1 26M-1-14l1 28M5-14l1 28M11-13l1 26M17-11l1 22M23-8l1 15" fill="none" stroke="#39454d" stroke-width="3.2" opacity=".85"/>` : nothing}
      ${type === "demasoni_cichlid" ? svg`<path d="M-20-5l1 10M-15-10l1 20M-9-12l1 24M-3-13l1 26M3-13l1 26M9-13l1 26M15-11l1 22M21-8l1 16M27-5l1 9" fill="none" stroke="#172e65" stroke-width="3.5"/><path d="M-14-17l2 5m5-7 2 6m5-7 2 6m5-6 2 6m5-5 2 6" fill="none" stroke="#1c3470" stroke-width="2.5"/>` : nothing}
      ${type === "peacock_cichlid" ? svg`<path d="M-22-1Q-15-12 2-13L7-13Q0-3 1 14-15 13-22 4Z" fill="#df8543" stroke="none" opacity=".95"/><path d="M-38-10l11 8m-11-3 12 4m-12 7 11-4m-11 9 10-7" fill="none" stroke="#e88e47" stroke-width="2"/><g fill="#359bea" stroke="none">${[[-16,-5],[-11,-8],[-6,-10],[-1,-10],[-18,0],[-13,-2],[-8,-4],[-3,-5],[-17,5],[-12,3],[-7,1],[-2,0],[-12,8],[-7,6],[-2,5],[-5,10]].map(([x, y]) => svg`<ellipse cx=${x} cy=${y} rx="1" ry="1.6"/>`)}</g><path d="M-17-17Q-5-23 14-19" fill="none" stroke="#96dff2" stroke-width="2"/><path d="M9-7q4 2 5 6m-4 4 4 3m-3 2 3 2" fill="none" stroke="#8ed8eb" stroke-width="1.4"/>` : nothing}
      ${flowerhorn ? svg`<path d="M-18 1q5-4 9 0 3-5 7-1 4-4 8 0 4-3 7 0" fill="none" stroke="#392b38" stroke-width="4" stroke-linecap="round"/><g fill="#a5ece8" stroke="none">${[[-16,-7],[-11,-10],[-5,-8],[1,-10],[7,-9],[-18,7],[-12,10],[-6,7],[0,10],[6,7],[12,9],[17,-6],[22,-11],[13,-14],[-27,-7],[-30,4],[-8,-17],[0,-19],[8,-18],[-5,17],[2,18]].map(([x, y]) => svg`<circle cx=${x} cy=${y} r="1.2"/>`)}</g>` : nothing}
      <path d="M19-8q-5 7-1 16" fill="none" stroke="#f5f4e3" opacity=".5"/><circle cx="26" cy="-4" r="2.2" fill=${flowerhorn ? "#b62025" : "#1c282d"} stroke="#f4edcf" stroke-width=".7"/><path d="M30 3q4 1 5-1" fill="none"/>
    </g>`;
  }
  if (type === "kuhli_loach") return svg`<g stroke=${outline} stroke-width="1.3"><path d="M-35-2q10-9 24-5t28-1q12-3 19 5-3 7-16 7Q5 3-9 7t-25-3l-6 3z" fill=${color}/><path d="M-25-7l3 13m7-13 4 14m6-13 5 13m6-13 5 10m5-12 5 10" stroke="#54433d" stroke-width="4"/><circle cx="28" cy="-2" r="1.5" fill="#222"/><path d="M34 1l8 4m-8-3 7 7" fill="none"/></g>`;
  if (type === "angelfish") return svg`<g fill=${color} stroke=${outline} stroke-width="1.3" stroke-linejoin="round"><path d="M-12-12L0-39 12-15Q26-10 31 0q-6 13-19 17L0 40-12 14-27 21l8-21-8-21z"/><path d="M-8-15l-1 30M2-20L1 22M12-15l-1 30" fill="none" stroke="#444b4c" stroke-width="3"/><path d="M10 15l4 22m-1-22 8 23" fill="none"/><circle cx="23" cy="-3" r="2" fill="#242928"/></g>`;
  if (type === "discus") return svg`<g fill=${color} stroke=${outline} stroke-width="1.3"><path d="M-18-5l-13-9 2 26 12-7"/><ellipse cx="0" cy="0" rx="23" ry="27"/><path d="M-14-18q12 5 28 1M-19-9q16 5 36 0M-20 0q17 5 38 0M-18 9q16 5 32 0M-13 18q12 4 24-1" fill="none" stroke="#69c4c0" stroke-width="2"/><circle cx="16" cy="-5" r="2" fill="#222"/></g>`;
  const longTail = type === "betta" || type === "guppy" || type === "goldfish";
  const body = type === "clown_loach" || type === "tiger_loach" ? "M-23 0Q-16-12 6-12 24-11 30-2 23 10 5 11-16 11-23 3Z" : "M-20 0Q-15-14 5-14 24-13 30 0 24 13 5 14-15 13-20 2Z";
  return svg`<g stroke=${outline} stroke-width="1.2" stroke-linejoin="round"><path d=${longTail ? "M-18 0Q-34-21-46-17L-40 0-46 17Q-30 20-18 4Z" : "M-19 0l-15-11 3 11-3 11z"} fill=${color}/><path d="M-9-11q5-13 18-12l5 13M-8 10q8 12 20 9l4-10" fill=${color}/><path d=${body} fill=${color}/>${type === "tetra" ? svg`<path d="M-19 0h42" stroke="#7feeff" stroke-width="3"/><path d="M-19 5h21" stroke="#e94d4c" stroke-width="4"/>` : nothing}${["barb", "clown_loach", "tiger_loach"].includes(type) ? svg`<path d="M-14-9l2 18M-3-12L-1 11M10-11l2 20" fill="none" stroke="#34332f" stroke-width=${type === "clown_loach" ? "5" : "3"}/>` : nothing}${type === "dwarf_gourami" ? svg`<path d="M-10-10l-6 17M0-12L-6 11M10-12L4 11M17-9l-5 17" stroke="#77d4d0" stroke-width="2.5"/><path d="M12 12l5 22m-2-22 9 20" fill="none"/>` : nothing}${type === "corydoras" ? svg`<path d="M-11-8q9 8 18 0M-13 1h24M27 5l8 7m-8-7 9 3" fill="none" stroke="#776c5d" stroke-width="2"/>` : nothing}${type === "guppy" ? svg`<circle cx="-31" cy="-6" r="2" fill="#f8d68b"/><circle cx="-34" cy="5" r="2" fill="#f8d68b"/>` : nothing}<path d="M10-8q-5 8 0 16" fill="none" stroke="#fff" opacity=".35"/><circle cx="22" cy="-3" r="2" fill="#202b29" stroke="#fff" stroke-width=".6"/></g>`;
}

function resolveSubstrateType(config: AquariumCardConfig): SubstrateType {
  return SUBSTRATE_OPTIONS.some(({ value }) => value === config.substrate_type)
    ? config.substrate_type as SubstrateType
    : "gravel";
}

function resolveSubstrateColor(config: AquariumCardConfig): string {
  return config.substrate_color ?? DEFAULT_SUBSTRATE_COLOR;
}

type PlantLeafShape = "rounded" | "lanceolate" | "ribbon" | "wavy";

function aquariumLeaf(x: number, y: number, length: number, width: number, angle: number, className: string, shape: PlantLeafShape = "lanceolate") {
  const path = shape === "rounded"
    ? `M0 0C${width * 1.65} -${length * 0.2} ${width * 1.25} -${length * 0.82} 0 -${length}C-${width * 1.25} -${length * 0.82} -${width * 1.65} -${length * 0.2} 0 0Z`
    : shape === "ribbon"
      ? `M0 0C${width} -${length * 0.28} ${width * 0.55} -${length * 0.76} 1 -${length}C-${width * 0.8} -${length * 0.7} -${width * 0.5} -${length * 0.25} 0 0Z`
      : shape === "wavy"
        ? `M0 0C${width * 1.3} -${length * 0.16} ${width * 0.35} -${length * 0.3} ${width} -${length * 0.43}C${width * 1.65} -${length * 0.58} ${width * 0.35} -${length * 0.76} 0 -${length}C-${width * 0.8} -${length * 0.78} -${width * 0.3} -${length * 0.65} -${width} -${length * 0.5}C-${width * 1.5} -${length * 0.32} -${width * 0.25} -${length * 0.16} 0 0Z`
        : `M0 0Q${width} -${length * 0.34} 0 -${length}Q-${width} -${length * 0.34} 0 0Z`;
  return svg`<path class=${className} d=${path} transform="translate(${x} ${y}) rotate(${angle})"/>`;
}

function aquariumLeafVein(x: number, y: number, length: number, angle: number) {
  return svg`<path class="plant-vein" d="M0 0Q-1 -${length * 0.48} 0 -${length}" transform="translate(${x} ${y}) rotate(${angle})"/>`;
}

function aquariumPetioles(rootX: number, rootY: number, baseX: number, baseY: number) {
  return svg`<path class="petiole" d="M${rootX} ${rootY}Q${(rootX + baseX) / 2} ${rootY - 5} ${baseX} ${baseY}"/>`;
}

function substrateNoise(index: number, salt: number): number {
  return Math.sin(index * 12.9898 + salt * 78.233) * 0.5 + 0.5;
}

function aquariumBranch(startX: number, startY: number, endX: number, endY: number, baseWidth: number, tipWidth: number, bend: number, className = "wood-limb") {
  const deltaX = endX - startX;
  const deltaY = endY - startY;
  const length = Math.hypot(deltaX, deltaY) || 1;
  const normalX = -deltaY / length;
  const normalY = deltaX / length;
  const controlX = (startX + endX) / 2 + normalX * bend;
  const controlY = (startY + endY) / 2 + normalY * bend;
  return svg`<g>
    <path class=${className} d="M${startX + normalX * baseWidth / 2} ${startY + normalY * baseWidth / 2}Q${controlX + normalX * tipWidth / 2} ${controlY + normalY * tipWidth / 2} ${endX + normalX * tipWidth / 2} ${endY + normalY * tipWidth / 2}L${endX - normalX * tipWidth / 2} ${endY - normalY * tipWidth / 2}Q${controlX - normalX * tipWidth / 2} ${controlY - normalY * tipWidth / 2} ${startX - normalX * baseWidth / 2} ${startY - normalY * baseWidth / 2}Z"/>
    <path class="wood-ridge" d="M${startX + normalX * baseWidth * 0.18} ${startY + normalY * baseWidth * 0.18}Q${controlX + normalX * tipWidth * 0.12} ${controlY + normalY * tipWidth * 0.12} ${endX + normalX * tipWidth * 0.12} ${endY + normalY * tipWidth * 0.12}"/>
  </g>`;
}

@customElement("planted-aquarium-card")
export class PlantedAquariumCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: AquariumCardConfig;
  private fishColors: string[] = [];
  private shrimpColors: string[] = [];
  @state() private cardWidth = 0;
  @state() private cardHeight = 0;
  @state() private maintenanceError = false;
  @state() private maintenanceSaving = false;
  private resizeObserver?: ResizeObserver;
  private maintenanceTimer?: ReturnType<typeof setInterval>;

  static getStubConfig(): AquariumCardConfig {
    return { name: "Planted aquarium", show_title: true, controls_position: "auto", equipment: [], livestock: [] };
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
    .maintenance { display: flex; flex: 0 0 auto; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 22px; color: var(--secondary-text-color, #61746d); font-size: .8rem; }
    .maintenance button { display: grid; flex: 0 0 36px; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--primary-color, #29776a); cursor: pointer; }
    .maintenance button:disabled { opacity: .45; cursor: default; }
    .maintenance button:focus-visible { outline: 2px solid var(--primary-color, #29776a); }
    .scene { display: flex; flex: 1 1 auto; align-items: center; justify-content: center; min-height: 0; padding: 4px 12px 0; }
    .scene svg[role="button"] { cursor: pointer; }
    .scene svg[role="button"]:focus-visible { outline: 2px solid var(--primary-color, #29776a); outline-offset: -2px; }
    svg { display: block; width: 100%; height: auto; max-height: 100%; object-fit: contain; overflow: visible; }
    .equipment-hidden { display: none; }
    .equipment-top, .equipment-interior { transition: opacity .25s ease, filter .25s ease; }
    .equipment-top:not([data-state="on"]), .equipment-interior:not([data-state="on"]) { opacity: .6; filter: saturate(.55); }
    .equipment-activity { opacity: 0; transition: opacity .25s ease; pointer-events: none; }
    [data-state="on"] > .equipment-activity { opacity: 1; }
    [data-state="on"] .activity-bubble { animation: equipment-bubble 2.2s ease-out infinite; }
    [data-state="on"] .activity-bubble:nth-child(2) { animation-delay: -.75s; }
    [data-state="on"] .activity-bubble:nth-child(3) { animation-delay: -1.5s; }
    [data-state="on"] .activity-flow { animation: equipment-flow .9s linear infinite; }
    [data-state="on"] .activity-glow { animation: equipment-glow 2s ease-in-out infinite alternate; }
    [data-state="on"] .activity-rotor { transform-box: fill-box; transform-origin: center; animation: equipment-spin 1.4s linear infinite; }
    .tank-outline { fill: rgb(223 247 238 / 30%); stroke: #547e75; stroke-width: 3; }
    .water { fill: url(#water); opacity: .9; }
    .light-off .water, .light-off .tank-interior { filter: brightness(.38) saturate(.8); }
    .waterline { fill: none; stroke: #f0fff2; stroke-width: 2; opacity: .75; }
    .glass-glint { fill: none; stroke: #fff; stroke-width: 5; stroke-linecap: round; opacity: .52; }
    .substrate-shadow { opacity: .38; }
    .gravel { stroke: #645646; stroke-width: 1.2; }
    .plant-back { fill: #397c55; stroke: #285d43; stroke-width: 1.5; stroke-linejoin: round; }
    .plant-mid { fill: #63965d; stroke: #416f49; stroke-width: 1.35; stroke-linejoin: round; }
    .plant-foreground { fill: #78a65e; stroke: #456f42; stroke-width: 1.15; stroke-linejoin: round; }
    .plant-carpet { fill: #4d8956; stroke: #316a43; stroke-width: 1; stroke-linejoin: round; }
    .plant-vein { fill: none; stroke: #b7cf82; stroke-width: 1.4; stroke-linecap: round; opacity: .88; }
    .stem, .petiole, .runner, .rhizome, .fern-rib { fill: none; stroke: #477b4e; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .rhizome { stroke-width: 5; }
    .runner { stroke-width: 1.8; }
    .fern-rib { stroke-width: 2.2; }
    .rotala-leaves { fill: #65a765; stroke: #285d43; stroke-width: 1.2; stroke-linejoin: round; }
    .rotala-tip-leaf { fill: #83b56b; stroke: #315f42; stroke-width: 1.2; stroke-linejoin: round; }
    .limnophila-rachis { fill: none; stroke: #416f49; stroke-width: 1.5; stroke-linecap: round; }
    .java-fern-fronds { fill: #568e52; stroke: #315f42; stroke-width: 1.4; stroke-linejoin: round; }
    .sword-leaf { fill: #3e8055; stroke: #285d43; stroke-width: 1.4; stroke-linejoin: round; }
    .sword-secondary-vein { fill: none; stroke: #8eb873; stroke-width: 1; opacity: .8; }
    .limnophila-leaves { fill: #72a968; stroke: #416f49; stroke-width: 1; stroke-linejoin: round; }
    .hygrophila-leaves { fill: #57945c; stroke: #285d43; stroke-width: 1.2; stroke-linejoin: round; }
    .anubias-leaves { fill: #397c55; stroke: #285d43; stroke-width: 1.5; stroke-linejoin: round; }
    .buce-leaves { fill: #63965d; stroke: #416f49; stroke-width: 1.2; stroke-linejoin: round; }
    .fern-leaflets { fill: #5f9955; stroke: #376a46; stroke-width: 1.2; stroke-linejoin: round; }
    .grass-blades { fill: none; stroke: #5b9657; stroke-width: 2; stroke-linecap: round; }
    .staurogyne-leaves { fill: #6a9d59; stroke: #3d7148; stroke-width: 1; stroke-linejoin: round; }
    .marsilea-leaves { fill: #79a85c; stroke: #456f42; stroke-width: 1.1; stroke-linejoin: round; }
    .glosso-leaves { fill: #7ba964; stroke: #456f42; stroke-width: 1; stroke-linejoin: round; }
    .pogostemon-rosette { fill: #69a15a; stroke: #3e7044; stroke-width: 1.1; stroke-linejoin: round; }
    .monte-carlo-leaves { fill: #71a65e; stroke: #3e7044; stroke-width: 1; stroke-linejoin: round; }
    .hc-cuba-leaves { fill: #82ad68; stroke: #4c7849; stroke-width: .8; stroke-linejoin: round; }
    .moss-branches { fill: none; stroke: #4b8952; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
    .riccia-thallus { fill: none; stroke: #78a95d; stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
    .fissidens-fronds { fill: none; stroke: #559253; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .stem { fill: none; stroke: #6a9857; stroke-width: 3; }
    .hardscape-rock { stroke: #4c514e; stroke-width: 2; stroke-linejoin: round; }
    .seiryu-rock { fill: #777f7b; }
    .seiryu-face { fill: #929a95; stroke: #626b67; stroke-width: 1.2; stroke-linejoin: round; }
    .seiryu-glint { fill: #c1c6be; opacity: .78; }
    .dragon-rock { fill: #aa8b64; stroke: #6a5946; stroke-width: 2; stroke-linejoin: round; }
    .dragon-face { fill: #c3a77d; opacity: .82; }
    .dragon-pit { fill: #77644d; stroke: #c2a780; stroke-width: 1.4; }
    .lava-rock { fill: #4c504d; stroke: #2a302d; stroke-width: 2; stroke-linejoin: round; }
    .lava-pore { fill: #272d2a; stroke: #676d68; stroke-width: 1; }
    .slate-rock { fill: #656f70; stroke: #394548; stroke-width: 2; stroke-linejoin: round; }
    .slate-face { fill: #7d8988; stroke: #485253; stroke-width: 1.2; stroke-linejoin: round; }
    .river-rock { fill: #85877c; stroke: #555b54; stroke-width: 2; }
    .river-highlight { fill: none; stroke: #c0bba9; stroke-width: 2.8; stroke-linecap: round; opacity: .82; }
    .wood-mass { fill: #8d6240; stroke: #523a2a; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
    .wood-limb { fill: #805a3b; stroke: #4e3727; stroke-width: 2; stroke-linejoin: round; }
    .wood-ridge { fill: none; stroke: #ba8c5e; stroke-width: 1.7; stroke-linecap: round; opacity: .76; }
    .wood-branch { fill: none; stroke: #775137; stroke-width: 8; stroke-linecap: round; stroke-linejoin: round; }
    .wood-highlight { fill: none; stroke: #ba8a5c; stroke-width: 2; stroke-linecap: round; opacity: .76; }
    .mopani-wood { fill: #73503a; stroke: #453126; stroke-width: 3; stroke-linejoin: round; }
    .mopani-limb { fill: #73503a; stroke: #453126; stroke-width: 2; stroke-linejoin: round; }
    .cholla-wood { fill: #a47d55; stroke: #634a34; stroke-width: 2; stroke-linejoin: round; }
    .wood-hole { fill: #40352a; stroke: #c09a6b; stroke-width: 1.6; }
    .fish-school { clip-path: url(#tank-interior-clip); transform-box: view-box; transition: transform .75s ease; }
    .livestock-motion { transform-box: fill-box; transform-origin: center; animation: livestock-swim 12s ease-in-out infinite; }
    .livestock-bottom { animation-name: livestock-bottom; animation-duration: 9s; }
    .livestock-crawl { animation-name: livestock-crawl; animation-duration: 60s; animation-timing-function: linear; }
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
    .content { display: flex; flex: 1 1 auto; flex-direction: column; min-width: 0; min-height: 0; }
    .controls { display: grid; flex: 0 0 auto; grid-template-columns: repeat(auto-fit, minmax(min(100%, 112px), 1fr)); gap: 8px; padding: 10px 18px 18px; }
    .content.controls-right { display: grid; grid-template-columns: minmax(0, 1fr) minmax(128px, .7fr); grid-template-rows: minmax(0, 1fr); align-items: stretch; gap: 0; padding: 2px 12px 12px; }
    .content.controls-right .scene { justify-content: flex-start; width: 100%; height: 100%; min-width: 0; overflow: hidden; padding: 0; }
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
    .control-status.unavailable { flex-basis: auto; width: auto; font-size: .72rem; }
    .control .more-info { flex: 0 0 auto; padding: 6px; border: 0; background: transparent; color: var(--primary-color, #29776a); font: inherit; font-size: .75rem; cursor: pointer; }
    .content.controls-right .control:has(.more-info) { grid-template-columns: minmax(0, 1fr) auto; }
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
    @keyframes swim {
      0% { transform: translateX(-22px) scaleX(1); }
      44% { transform: translateX(22px) scaleX(1); }
      50% { transform: translateX(22px) scaleX(-1); }
      94% { transform: translateX(-22px) scaleX(-1); }
      100% { transform: translateX(-22px) scaleX(1); }
    }
    @keyframes livestock-swim { 0%, 100% { transform: translateX(-20px) scaleX(1); } 45% { transform: translateX(20px) scaleX(1); } 50% { transform: translateX(20px) scaleX(-1); } 95% { transform: translateX(-20px) scaleX(-1); } }
    @keyframes livestock-bottom { 0%, 100% { transform: translateX(-12px); } 50% { transform: translateX(12px); } }
    @keyframes livestock-crawl { 0%, 100% { transform: translateX(-8px); } 50% { transform: translateX(8px); } }
    @keyframes tail-wag { to { transform: rotate(12deg); } }
    @keyframes shrimp-walk { 0%, 100% { transform: translateX(-18px) translateY(1px); } 50% { transform: translateX(18px) translateY(-2px); } }
    @keyframes shrimp-legs { to { transform: translateY(2px); } }
    @keyframes equipment-bubble { 0% { transform: translateY(5px); opacity: .35; } 80% { opacity: 1; } 100% { transform: translateY(-13px); opacity: 0; } }
    @keyframes equipment-flow { to { stroke-dashoffset: -14; } }
    @keyframes equipment-glow { from { opacity: .35; } to { opacity: 1; } }
    @keyframes equipment-spin { to { transform: rotate(360deg); } }
    @container (max-width: 440px) {
      .header { padding: 16px 16px 2px; }
      .scene { padding-inline: 5px; }
      .controls { gap: 7px; padding: 8px 12px 14px; }
      .content.controls-right { grid-template-columns: minmax(0, 1fr) minmax(108px, .7fr); padding: 2px 8px 10px; }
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
      .equipment-activity * { animation: none !important; }
    }
  `;

  setConfig(config: AquariumCardConfig): void {
    if (!config || typeof config !== "object") throw new Error("Invalid aquarium card configuration");
    this.config = config;
    this.fishColors = this.randomColors(boundedCount(config.fish_count, 2, 5), FISH_COLORS);
    this.shrimpColors = this.randomColors(boundedCount(config.shrimp_count, 1, 3), SHRIMP_COLORS);
    this.updateMaintenanceTimer();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.updateMaintenanceTimer();
  }

  private updateMaintenanceTimer(): void {
    if (this.maintenanceTimer) clearInterval(this.maintenanceTimer);
    this.maintenanceTimer = this.isConnected && this.config?.show_maintenance ? setInterval(() => this.requestUpdate(), 60000) : undefined;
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
    if (this.maintenanceTimer) clearInterval(this.maintenanceTimer);
    this.maintenanceTimer = undefined;
    super.disconnectedCallback();
  }

  private async resetMaintenance(): Promise<void> {
    const entityId = this.config?.maintenance_entity;
    if (!entityId || !this.hass || this.maintenanceSaving) return;
    this.maintenanceError = false;
    this.maintenanceSaving = true;
    try {
      await this.hass.callService("input_datetime", "set_datetime", { entity_id: entityId, date: todayDate(this.hass.config?.time_zone) });
    } catch {
      this.maintenanceError = true;
    } finally {
      this.maintenanceSaving = false;
    }
  }

  private renderMaintenance() {
    const entityId = this.config?.maintenance_entity;
    const entity = entityId ? this.hass?.states[entityId] : undefined;
    const canReset = Boolean(entityId?.startsWith("input_datetime.") && entity && entity.state !== "unavailable" && entity.attributes.has_date !== false);
    const lastDay = canReset ? dateDay(entity!.state) : undefined;
    const today = dateDay(todayDate(this.hass?.config?.time_zone))!;
    const days = lastDay === undefined ? undefined : today - lastDay;
    const status = !entityId ? "Select a maintenance date helper" : !canReset ? "Maintenance date unavailable" : days === undefined ? "Maintenance date not set" : days < 0 ? "Maintenance date is in the future" : `${days} ${days === 1 ? "day" : "days"} since last maintenance`;
    return html`<div class="maintenance"><span role="status">${this.maintenanceError ? "Could not reset maintenance date" : status}</span><button type="button" title="Reset maintenance date to today" aria-label="Reset maintenance date to today" ?disabled=${!canReset || this.maintenanceSaving} @click=${this.resetMaintenance}><ha-icon icon="mdi:refresh"></ha-icon></button></div>`;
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
    if (this.config?.equipment) {
      const items = this.config.equipment.filter((item) => item.type && item.entity && item.show !== "illustration");
      return items.length > 0 && items.every((item) => item.label === "icon");
    }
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

  private renderEquipmentControl(item: AquariumEquipment, forceDetails = false) {
    if (!item.type || !item.entity) return nothing;
    const entity = this.hass?.states[item.entity];
    const unavailable = !entity || ["unknown", "unavailable"].includes(entity.state);
    const isOn = entity?.state === "on";
    const status = unavailable ? "Unavailable" : isOn ? "On" : "Off";
    const name = item.name?.trim() || CONTROL_LABELS[item.type];
    const showIcon = item.label !== "name";
    const showName = item.label !== "icon";
    const controlType = equipmentControlType(item);
    return html`<div class="control ${showName ? "" : "icon-only"} ${!unavailable && !isOn ? "is-off" : ""}">
      <div class="control-label">
        ${showIcon ? html`<ha-icon .icon=${item.icon || DEFAULT_ICONS[item.type]} title=${name}></ha-icon>` : nothing}
        ${showName ? html`<div class="control-copy"><strong>${name}</strong></div>` : nothing}
      </div>
      ${controlType === "more_info" ? html`<button class="more-info" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: item.entity }, bubbles: true, composed: true }))}>More Info</button>`
        : controlType === "view" ? html`<span class="control-status ${unavailable ? "unavailable" : ""}" aria-label="${name}: ${status}">${status}</span>`
        : html`<button role="switch" aria-label="${name}: ${status}" aria-checked=${isOn ? "true" : "false"} ?disabled=${unavailable}
          @click=${() => this.hass?.callService(item.entity!.split(".")[0], isOn ? "turn_off" : "turn_on", { entity_id: item.entity })}></button>`}
    </div>`;
  }

  private renderEquipmentActivity(type: AquariumControl, style: string, position: EquipmentPosition) {
    const bubbles = (positions: Array<[number, number, number]>) => positions.map(([x, y, radius]) => svg`<circle class="activity-bubble" cx=${x} cy=${y} r=${radius} fill="#effff7" stroke="#76b8a5" stroke-width=".7"/>`);
    switch (type) {
      case "light": {
        const lampY = style === "led_bar" ? -3 : style === "clip_on" ? -26 : -19;
        const lampX = style === "clip_on" ? 13 : 0;
        return svg`<g class="equipment-activity"><path class="activity-glow" d="M${lampX - 12} ${lampY + 2}l-8 12m20-12v15m12-15 8 12" fill="none" stroke="#f9e99c" stroke-width="2.5" stroke-linecap="round"/></g>`;
      }
      case "filter":
        if (style === "canister") {
          return position.endsWith("center") ? svg`<g class="equipment-activity"><path d="M-18-7Q-38-13-61-13L-61 9Q-38 8-18 3Z M18-7Q38-13 61-13L61 9Q38 8 18 3Z" fill="#d5fff1" fill-opacity=".12"/><path class="activity-flow" d="M-18-5Q-39-11-60-10M-18-2Q-40-4-62-3M-18 1Q-40 3-62 4M-18 4Q-39 8-60 8M18-5Q39-11 60-10M18-2Q40-4 62-3M18 1Q40 3 62 4M18 4Q39 8 60 8" fill="none" stroke="#d5fff1" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="5 5"/></g>`
            : svg`<g class="equipment-activity"><path d="M2-7Q26-13 55-13L55 9Q27 8 2 3Z" fill="#d5fff1" fill-opacity=".12"/><path class="activity-flow" d="M2-5Q24-11 54-10M2-2Q27-4 56-3M2 1Q27 3 56 4M2 4Q24 8 54 8" fill="none" stroke="#d5fff1" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="5 5"/></g>`;
        }
        return style === "hang_on_back" ? svg`<g class="equipment-activity"><path class="activity-flow" d="M9 40v10m7-10v10m7-10v10" fill="none" stroke="#effff7" stroke-width="2" stroke-dasharray="3 4"/></g>`
          : svg`<g class="equipment-activity">${bubbles([[-5, -27, 2.5], [2, -33, 3], [7, -25, 2]])}</g>`;
      case "co2":
        return svg`<g class="equipment-activity">${bubbles([[-7, -4, 2.5], [5, -14, 3], [-3, -23, 2]])}</g>`;
      case "heater":
        return svg`<g class="equipment-activity"><path class="activity-glow" d="M-13 13q-4-5 0-10t0-10M13 13q4-5 0-10t0-10" fill="none" stroke="#ffb36b" stroke-width="2.5" stroke-linecap="round"/><circle class="activity-glow" cx="0" cy="-23" r="3" fill="#ffb36b"/></g>`;
      case "air_pump":
        return svg`<g class="equipment-activity">${bubbles([[-10, 8, 3], [2, -4, 3.5], [10, -16, 2.5]])}</g>`;
      case "powerhead":
      case "wavemaker":
        return svg`<g class="equipment-activity"><path class="activity-flow" d="M31-9h13M31 0h17M31 9h13" fill="none" stroke="#e9fff7" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4"/></g>`;
      case "uv_sterilizer":
        return style === "hang_on" ? svg`<g class="equipment-activity"><rect class="activity-glow" x="-5" y="4" width="10" height="39" rx="4" fill="#d5e5ff"/></g>`
          : style === "inline" ? svg`<g class="equipment-activity"><rect class="activity-glow" x="-12" y="-4" width="24" height="8" rx="3" fill="#d5e5ff"/></g>`
          : svg`<g class="equipment-activity"><rect class="activity-glow" x="-3" y="-18" width="6" height="36" rx="3" fill="#d5e5ff"/></g>`;
      case "protein_skimmer":
        return svg`<g class="equipment-activity">${bubbles([[-5, 23, 2.5], [5, 37, 3], [-2, 51, 2]])}</g>`;
      case "chiller":
        return style === "cooling_fan" ? svg`<g class="equipment-activity"><g transform="translate(-12 -7)"><path class="activity-rotor" d="M-6 0h12M0-6v12M-4-4l8 8m0-8-8 8" stroke="#effff7" stroke-width="2"/></g><g transform="translate(12 -7)"><path class="activity-rotor" d="M-6 0h12M0-6v12M-4-4l8 8m0-8-8 8" stroke="#effff7" stroke-width="2"/></g></g>`
          : svg`<g class="equipment-activity"><path class="activity-glow" d="M-9-13l18 26m0-26L-9 13M0-15v30m-12-15h24" fill="none" stroke="#d7f6ff" stroke-width="2"/></g>`;
    }
  }

  private renderEquipmentIllustrations(items: AquariumEquipment[], tankShape: TankShape, layer: "interior" | "rim") {
    const visible = items.filter((item) => item.type && item.show !== "control");
    return visible.map((item) => {
      const type = item.type!;
      const style = resolveEquipmentStyle(item);
      if (Boolean(style.top) !== (layer === "rim")) return nothing;
      const position = item.position ?? "middle_center";
      const [row, column] = position.split("_");
      const state = !item.entity ? "on" : this.hass?.states[item.entity]?.state === "on" ? "on" : this.hass?.states[item.entity]?.state === "off" ? "off" : "unavailable";
      const on = state === "on";
      const bounds: Record<AquariumControl, [number, number]> = { light: [-12, 6], filter: [-39, 28], co2: [-31, 30], heater: [-30, 30], air_pump: [-22, 30], powerhead: [-19, 19], wavemaker: [-19, 19], uv_sterilizer: [-30, 30], protein_skimmer: [-30, 27], chiller: [-21, 21] };
      const [top, bottom] = bounds[type];
      const rowY = type === "filter" && style.value === "canister" ? 112 : row === "top" ? 108 - top : row === "bottom" ? 294 - bottom : (402 - top - bottom) / 2;
      const edge = (tankShape === "rectangle" ? 292 : tankShape === "square" ? 352 : style.top ? 352 : row === "bottom" ? 394 : row === "middle" ? 369 : 352) + (type === "light" && style.value === "led_bar" ? 16 : 0);
      const x = column === "left" ? edge : column === "right" ? 887 - edge : 443.5;
      if (style.top) {
        const lamp = on ? "#f4e99c" : "#8c9990";
        const body = type === "light" ? style.value === "clip_on" ? svg`<path d="M-24 0v-21q0-12 15-12H9" fill="none" stroke="#344e46" stroke-width="5"/><path d="M-5-38h35l-5 12H0z" fill="#344e46"/><path d="M1-27h24" stroke=${lamp} stroke-width="4"/>` : style.value === "pendant" ? svg`<path d="M0-57v20" stroke="#465e55" stroke-width="2"/><path d="M-12-37h24l12 16h-48z" fill="#344e46"/><path d="M-18-20h36" stroke=${lamp} stroke-width="5"/>` : svg`<path d="M-48 0v-7h96V0" fill="none" stroke="#536f64" stroke-width="4"/><rect x="-45" y="-15" width="90" height="10" rx="4" fill="#344e46"/><path d="M-39-5h78" stroke=${lamp} stroke-width="4"/>`
          : type === "filter" ? svg`<rect x="-26" y="-12" width="52" height="27" rx="4" fill="#536f64" stroke="#344e46" stroke-width="2"/><path d="M-19-12v-5h38v5M-15 14v62h8V14M7 14v26h19" fill="none" stroke="#344e46" stroke-width="4"/>`
          : type === "protein_skimmer" ? style.value === "nano" ? svg`<rect x="-11" y="-8" width="22" height="70" rx="6" fill="#86a99c" stroke="#344e46" stroke-width="2"/><rect x="-14" y="-19" width="28" height="13" rx="3" fill="#536f64" stroke="#344e46"/>` : style.value === "internal" ? svg`<path d="M-8-12h16v10l13 64h-42L-8-2z" fill="#91b8a8" stroke="#344e46" stroke-width="2"/><rect x="-15" y="-24" width="30" height="14" rx="3" fill="#536f64"/>` : svg`<rect x="-19" y="-11" width="38" height="73" rx="6" fill="#87a99b" stroke="#344e46" stroke-width="2"/><rect x="-14" y="-24" width="28" height="14" rx="3" fill="#536f64" stroke="#344e46"/><path d="M19 3h12v45H19" fill="none" stroke="#536f64" stroke-width="4"/>`
          : type === "uv_sterilizer" ? svg`<rect x="-15" y="-9" width="30" height="69" rx="8" fill="#536a70" stroke="#344e58" stroke-width="2"/><path d="M-7-9v-7h14v7M-6 2h12v43H-6z" fill="#b4e6d5" stroke="#344e58"/>`
          : svg`<path d="M-26 0v-12h52V0" fill="#536f64" stroke="#344e46" stroke-width="3"/><circle cx="-12" cy="-7" r="9" fill="#a8c6b5" stroke="#344e46"/><circle cx="12" cy="-7" r="9" fill="#a8c6b5" stroke="#344e46"/><path d="M-12-14v14m-7-7h14M12-14v14m-7-7h14" stroke="#42675d" stroke-width="2"/>`;
        return svg`<g class="equipment-top" data-equipment=${type} data-style=${style.value} data-position=${position} data-state=${state} transform="translate(${x} 61)" aria-hidden="true">${body}${this.renderEquipmentActivity(type, style.value, position)}</g>`;
      }
      const body = (() => {
        switch (type) {
          case "light": return svg`<rect x="-28" y="-12" width="56" height="18" rx="5" fill="#344e46"/><rect x="-23" y="-6" width="46" height="7" rx="3" fill=${on ? "#f4e99c" : "#8c9990"}/>`;
          case "filter": {
            if (style.value === "canister") {
              if (column === "center") return svg`<path d="M0-26v11q0 5-5 8M0-15q0 5 5 8" fill="none" stroke="#293b35" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M0-24v9q0 4-4 7m4-7q0 4 4 7" fill="none" stroke="#82998d" stroke-width="2"/><ellipse cx="0" cy="-18" rx="6" ry="4" fill="#c4d9d0" fill-opacity=".7" stroke="#405c50" stroke-width="2"/><rect x="-7" y="-10" width="14" height="7" rx="2" fill="#435c51" stroke="#293b35" stroke-width="2"/><path d="M-7-8h14" stroke="#82998d" stroke-width="1.5"/><path d="M-7-7h-5q-5 0-5-4v-1q0-4 5-4h4v3h-4v3h5zM7-7h5q5 0 5-4v-1q0-4-5-4h-4v3h4v3h-5z" fill="#40594e" stroke="#293b35" stroke-width="2" stroke-linejoin="round"/><path d="M-17-16v6m34-6v6" stroke="#20342d" stroke-width="2.5" stroke-linecap="round"/>`;
              return svg`<path d="M-43-28v16q0 7 7 7h23" fill="none" stroke="#293b35" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-43-26v14q0 5 6 5h24" fill="none" stroke="#82998d" stroke-width="2" stroke-linecap="round"/><circle cx="-42" cy="-23" r="5" fill="#c4d9d0" fill-opacity=".66" stroke="#405c50" stroke-width="2"/><circle cx="-42" cy="-9" r="5" fill="#c4d9d0" fill-opacity=".66" stroke="#405c50" stroke-width="2"/><circle cx="-42" cy="-23" r="1.5" fill="#effff7" fill-opacity=".8"/><circle cx="-42" cy="-9" r="1.5" fill="#effff7" fill-opacity=".8"/><rect x="-20" y="-9" width="5" height="8" rx="1.5" fill="#60796d" stroke="#293b35" stroke-width="1.5"/><path d="M-15-8h4" stroke="#293b35" stroke-width="4" stroke-linecap="round"/><path d="M-14-12h6q5 0 5 5v3q0 4-5 4h-6z" fill="#40594e" stroke="#293b35" stroke-width="2" stroke-linejoin="round"/><path d="M-4-12v12" stroke="#20342d" stroke-width="2.5" stroke-linecap="round"/><path d="M-12-9h3" stroke="#9ab1a3" stroke-width="1.5" stroke-linecap="round"/>`;
            }
            return style.value === "sponge" ? svg`<rect x="-19" y="-10" width="38" height="38" rx="8" fill="#40554c" stroke="#263c33" stroke-width="2"/><path d="M-15-2h30m-30 8h30m-30 8h30m-30 8h30" stroke="#799588" stroke-width="3"/><path d="M-4-10v-19h8v19" fill="#a8c6b5" stroke="#344e46" stroke-width="2"/>${on ? svg`<circle cx="0" cy="-35" r="3" fill="#effff7"/>` : nothing}` : svg`<path d="M-16-29v45q0 8 8 8h5V-29M5-29v45q0 8 8 8h5V-29" fill="none" stroke="#58776b" stroke-width="4"/><rect x="-18" y="11" width="15" height="18" rx="3" fill="#344e46"/><path d="M-15 15h9m-9 4h9m-9 4h9" stroke="#aec7b7" stroke-width="2"/>`;
          }
          case "co2": return svg`${style.value === "glass_diffuser" ? svg`<path d="M-16 4q0 25 16 25T16 4z" fill="#cfe2d7" fill-opacity=".6" stroke="#58776b" stroke-width="2"/><path d="M-16 4h32M0 29v6" fill="none" stroke="#58776b" stroke-width="3"/>` : style.value === "reactor" ? svg`<rect x="-12" y="-23" width="24" height="52" rx="7" fill="#8eb3a4" stroke="#58776b" stroke-width="2"/><path d="M-8-15q16 5 0 10t0 10 0 10 0 10" fill="none" stroke="#d9efe4" stroke-width="3"/>` : svg`<path d="M-13 9v14q0 7 7 7H6q7 0 7-7V9" fill="#cfe2d7" stroke="#58776b" stroke-width="2"/><rect x="-16" y="5" width="32" height="9" rx="4" fill="#89a89b"/>`}${on ? svg`<circle cx="-7" cy="-4" r="3" fill="#effff7"/><circle cx="5" cy="-16" r="4" fill="#effff7"/><circle cx="-4" cy="-28" r="2.5" fill="#effff7"/>` : nothing}`;
          case "heater": return style.value === "titanium" ? svg`<rect x="-7" y="-29" width="14" height="58" rx="7" fill="#a9b5b1" stroke="#40554c" stroke-width="2"/><path d="M-4-17v35" stroke="#eef5ef" stroke-width="3"/><rect x="-8" y="-29" width="16" height="9" rx="3" fill="#40554c"/>` : style.value === "guarded" ? svg`<rect x="-11" y="-29" width="22" height="58" rx="8" fill="#344e46"/><rect x="-5" y="-22" width="10" height="44" rx="4" fill=${on ? "#e2744c" : "#a4b7aa"}/><path d="M-10-18h20m-20 9h20m-20 9h20m-20 9h20m-20 9h20" stroke="#9db2a4" stroke-width="3"/>` : svg`<rect x="-8" y="-29" width="16" height="58" rx="8" fill="#4b5553" stroke="#d7ded0" stroke-width="2"/><rect x="-3" y="-19" width="6" height="38" rx="3" fill=${on ? "#e2744c" : "#9ba9a1"}/>`;
          case "air_pump": return svg`${style.value === "bubble_bar" ? svg`<rect x="-28" y="20" width="56" height="9" rx="4" fill="#657a72" stroke="#344e46" stroke-width="2"/>` : style.value === "ring" ? svg`<ellipse cx="0" cy="23" rx="24" ry="8" fill="none" stroke="#657a72" stroke-width="6"/>` : svg`<path d="M-21 20h42l-5 10h-32z" fill="#657a72" stroke="#344e46" stroke-width="2"/>`}${on ? svg`<circle cx="-10" cy="8" r="3" fill="#effff7"/><circle cx="2" cy="-5" r="4" fill="#effff7"/><circle cx="10" cy="-19" r="3" fill="#effff7"/>` : nothing}`;
          case "powerhead": case "wavemaker": return style.value === "gyre" ? svg`<rect x="-30" y="-12" width="60" height="24" rx="9" fill="#303734" stroke="#111615" stroke-width="2"/><path d="M-24-9v18m6-18v18m6-18v18m6-18v18m6-18v18m6-18v18m6-18v18m6-18v18m6-18v18" stroke="#9caea1" stroke-width="2"/>` : style.value === "submersible" ? svg`<rect x="-22" y="-20" width="40" height="40" rx="7" fill="#394b43" stroke="#17231e" stroke-width="2"/><path d="M-16-13h25m-25 7h25m-25 7h25m-25 7h25M18-7h14v14H18" fill="none" stroke="#a8c6b5" stroke-width="3"/>` : style.value === "directional" ? svg`<rect x="-22" y="-18" width="30" height="36" rx="8" fill="#394b43" stroke="#17231e" stroke-width="2"/><path d="M8-9h20l8 9-8 9H8z" fill="#789184" stroke="#17231e" stroke-width="2"/><circle cx="26" cy="0" r="4" fill="#233c35"/>` : style.value === "venturi" ? svg`<rect x="-22" y="-18" width="35" height="36" rx="8" fill="#394b43" stroke="#17231e" stroke-width="2"/><path d="M13-7h19v14H13M2-18v-12h10" fill="none" stroke="#789184" stroke-width="4"/><circle cx="31" cy="0" r="3" fill="#effff7"/>` : svg`<rect x="-24" y="-19" width="${style.value === "compact" ? 39 : 48}" height="38" rx="${style.value === "compact" ? 18 : 12}" fill="#303734" stroke="#111615" stroke-width="2"/><path d="M-15-14v28m7-30v32m7-32v32m7-30v28" stroke="#9caea1" stroke-width="2"/><circle cx="${style.value === "compact" ? 9 : 17}" cy="0" r="12" fill="#5b7066" stroke="#17231e" stroke-width="2"/>${on ? svg`<path d="M30-8h12m-12 8h16m-16 8h12" stroke="#effff7" stroke-width="2"/>` : nothing}`;
          case "uv_sterilizer": return style.value === "inline" ? svg`<rect x="-23" y="-12" width="46" height="24" rx="7" fill="#536a70" stroke="#344e58" stroke-width="2"/><path d="M-30 0h7m46 0h7M-14-5h28v10h-28z" fill="#b4e6d5" stroke="#344e58" stroke-width="3"/>` : svg`<rect x="-10" y="-29" width="20" height="58" rx="9" fill="#536a70" stroke="#344e58" stroke-width="2"/><rect x="-4" y="-20" width="8" height="40" rx="3" fill=${on ? "#b4e6d5" : "#899c98"}/>`;
          case "chiller": return style.value === "thermoelectric" ? svg`<rect x="-18" y="-20" width="36" height="40" rx="5" fill="#9eb4ab" stroke="#344e46" stroke-width="2"/><path d="M-12-13h24m-24 7h24m-24 7h24m-24 7h24m-24 7h24" stroke="#4b645c" stroke-width="3"/>` : svg`<path d="M-22-20h44v40h-44z" fill="#607873" stroke="#344e46" stroke-width="2"/><path d="M-14-12h28v24h-28z" fill="#a9c5b9"/><path d="M0-10v20m-10-10h20m-17-7L7 7m0-14L-7 7" stroke="#4b645c" stroke-width="2"/>`;
        }
      })();
      const mirror = column === "right" && (type === "powerhead" || type === "wavemaker" || (type === "filter" && style.value === "canister")) ? -1 : 1;
      return svg`<g class="equipment-interior" data-equipment=${type} data-style=${style.value} data-position=${position} data-state=${state} transform="translate(${x} ${rowY}) scale(${mirror} 1)" aria-hidden="true">${body}${this.renderEquipmentActivity(type, style.value, position)}</g>`;
    });
  }

  private openControlsDialog(): void {
    this.shadowRoot?.querySelector("dialog")?.showModal();
  }

  private closeControlsDialog(): void {
    this.shadowRoot?.querySelector("dialog")?.close();
  }

  private handleTankClick(): void {
    const config = this.config;
    if (!config) return;
    if (config.tank_click_action === "more_info" && config.tank_click_entity) {
      this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: config.tank_click_entity }, bubbles: true, composed: true }));
    } else if (config.tank_click_action === "toggle" && config.tank_click_entity) {
      this.hass?.callService("homeassistant", "toggle", { entity_id: config.tank_click_entity });
    } else if (config.tank_click_action === "navigate" && config.tank_click_path) {
      try {
        const url = new URL(config.tank_click_path, window.location.href);
        if (url.origin !== window.location.origin) return;
        window.history.pushState(null, "", url.href);
        window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
      } catch { return; }
    } else if (config.tank_click_action === "url" && config.tank_click_url) {
      try {
        const url = new URL(config.tank_click_url);
        if (url.protocol === "http:" || url.protocol === "https:") window.open(url.href, "_blank", "noopener,noreferrer");
      } catch { return; }
    }
  }

  private inlineControls(controls: AquariumControl[], position: "bottom" | "right"): boolean {
    if (controls.length === 0) return true;
    const headerHeight = (this.config?.show_title === false ? 0 : 54) + (this.config?.show_maintenance ? 44 : 0);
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

  private renderBackgroundPlant(style: BackgroundPlantStyle) {
    switch (style) {
      case "vallisneria":
        return svg`<g class="plant-back" aria-hidden="true">
          <path d="M300 304C278 246 276 153 300 93c-7 75 4 147 12 211zM310 304c-5-81 17-165 52-209-22 65-29 142-39 210zM328 304c19-92 59-154 94-182-34 51-54 113-78 185zM454 304c-6-94 15-164 49-204-23 74-23 135-35 206zM478 304c19-82 57-139 91-164-30 47-49 100-77 167zM523 304c-1-63 25-122 61-148-25 43-34 94-49 152z"/>
          <path class="plant-vein" d="M307 299q-15-99-7-185m21 185q8-110 32-175m112 175q-1-103 29-171m-19 171q23-91 63-139"/>
        </g>`;
      case "rotala":
        {
          const stems = [
            { x: 286, top: 143, lean: -8 },
            { x: 307, top: 112, lean: 5 },
            { x: 330, top: 129, lean: -3 },
            { x: 416, top: 146, lean: 7 },
            { x: 439, top: 103, lean: -6 },
            { x: 465, top: 127, lean: 9 },
            { x: 545, top: 154, lean: -4 },
            { x: 570, top: 116, lean: 8 },
          ];
          return svg`<g class="plant-back" aria-hidden="true">
            ${stems.map(({ x, top, lean }, stemIndex) => {
              const height = 305 - top;
              const nodeYs = Array.from({ length: 6 }, (_, index) => 280 - index * 26).filter((y) => y > top + 8);
              return svg`<g>
                <path class="stem" d="M${x} 305L${x + lean} ${top}"/>
                ${nodeYs.map((y, nodeIndex) => {
                  const nodeX = x + lean * ((305 - y) / height);
                  const leafLength = 17 + ((stemIndex + nodeIndex) % 3) * 2;
                  const leafWidth = 6 + ((stemIndex * 2 + nodeIndex) % 3);
                  return svg`${aquariumLeaf(nodeX, y, leafLength, leafWidth, -58 - (nodeIndex % 2) * 8, "rotala-leaves", "rounded")}${aquariumLeaf(nodeX, y, leafLength - 1, leafWidth, 58 + (stemIndex % 2) * 7, "rotala-leaves", "rounded")}`;
                })}
                ${aquariumLeaf(x + lean, top + 8, 15, 5, -24, "rotala-tip-leaf", "rounded")}
                ${aquariumLeaf(x + lean, top + 8, 16, 5, 23, "rotala-tip-leaf", "rounded")}
              </g>`;
            })}
          </g>`;
        }
      case "limnophila":
        {
          const stems = [
            { x: 284, top: 155, lean: -8, spacing: 22, phase: 7 },
            { x: 316, top: 116, lean: 6, spacing: 19, phase: 31 },
            { x: 349, top: 163, lean: -5, spacing: 25, phase: 14 },
            { x: 384, top: 134, lean: 9, spacing: 21, phase: 43 },
            { x: 418, top: 105, lean: -7, spacing: 18, phase: 19 },
            { x: 453, top: 151, lean: 5, spacing: 24, phase: 56 },
            { x: 488, top: 121, lean: -9, spacing: 20, phase: 27 },
            { x: 526, top: 158, lean: 7, spacing: 22, phase: 48 },
            { x: 566, top: 118, lean: -4, spacing: 19, phase: 63 },
          ];
          return svg`<g class="plant-back" aria-hidden="true">
            ${stems.map(({ x, top, lean, spacing, phase }, stemIndex) => {
              const height = 305 - top;
              const nodeYs: number[] = [];
              let nextNodeY = top + 16 + Math.sin(stemIndex * 1.7 + phase) * 3;
              while (nextNodeY < 292) {
                nodeYs.push(nextNodeY);
                nextNodeY += spacing + Math.sin(nodeYs.length * 2.4 + stemIndex * 1.3) * 3.5;
              }
              return svg`<g>
                <path class="stem" d="M${x} 305L${x + lean} ${top}"/>
                ${nodeYs.map((y, nodeIndex) => {
                  const nodeX = x + lean * ((305 - y) / height);
                  const frondCount = 5 + Math.floor((Math.sin(stemIndex * 3.1 + nodeIndex * 2.3) + 1) * 1.5);
                  const phaseAngle = phase + nodeIndex * 43 + stemIndex * 19;
                  return svg`${Array.from({ length: frondCount }, (_, frondIndex) => {
                    const radialAngle = (phaseAngle + frondIndex * 360 / frondCount) * Math.PI / 180;
                    const frondLength = 15 + Math.floor((Math.sin(stemIndex * 1.9 + nodeIndex * 2.7 + frondIndex * 3.4) + 1) * 7);
                    const endX = nodeX + Math.cos(radialAngle) * frondLength;
                    const endY = y + Math.sin(radialAngle) * frondLength;
                    const frondAngle = Math.atan2(Math.cos(radialAngle), -Math.sin(radialAngle)) * 180 / Math.PI;
                    const leafletCount = 3 + Math.floor((Math.sin(stemIndex * 2.1 + frondIndex * 1.7) + 1) * 1.5);
                    const leafletSteps = Array.from({ length: leafletCount }, (_, index) => 0.2 + index * (0.66 / Math.max(1, leafletCount - 1)));
                    return svg`<g>
                      <path class="limnophila-rachis" d="M${nodeX} ${y}L${endX} ${endY}"/>
                      ${leafletSteps.map((step, leafletIndex) => {
                        const leafX = nodeX + (endX - nodeX) * step;
                        const leafY = y + (endY - y) * step;
                        const leafLength = 6 + (Math.sin(stemIndex * 1.4 + nodeIndex * 2.6 + leafletIndex * 4.1) + 1) * 1.8;
                        const spread = 54 + (Math.sin(leafletIndex * 2.8 + frondIndex) + 1) * 9;
                        return svg`${aquariumLeaf(leafX, leafY, leafLength, 2, frondAngle - spread, "limnophila-leaves", "lanceolate")}${aquariumLeaf(leafX, leafY, leafLength - 0.5, 1.9, frondAngle + spread, "limnophila-leaves", "lanceolate")}`;
                      })}
                    </g>`;
                  })}`;
                })}
              </g>`;
            })}
          </g>`;
        }
      case "amazon_sword":
        {
          const leaves = [
            { x: 420, y: 302, length: 159, width: 35, angle: -67 },
            { x: 424, y: 302, length: 182, width: 39, angle: -51 },
            { x: 428, y: 302, length: 202, width: 42, angle: -34 },
            { x: 432, y: 302, length: 187, width: 39, angle: -18 },
            { x: 436, y: 302, length: 207, width: 43, angle: -2 },
            { x: 440, y: 302, length: 194, width: 40, angle: 15 },
            { x: 444, y: 302, length: 181, width: 36, angle: 33 },
            { x: 448, y: 302, length: 157, width: 32, angle: 51 },
          ];
          return svg`<g class="plant-back" aria-hidden="true">
            ${leaves.map(({ x, y, length, width, angle }) => {
              const radians = angle * Math.PI / 180;
              const tipX = x + length * Math.sin(radians);
              const tipY = y - length * Math.cos(radians);
              return svg`${aquariumLeaf(x, y, length, width, angle, "sword-leaf", "lanceolate")}${aquariumLeafVein(x, y, length, angle)}<path class="sword-secondary-vein" d="M${x} ${y}Q${(x + tipX) / 2 + 8} ${(y + tipY) / 2} ${tipX} ${tipY}"/>`;
            })}
          </g>`;
        }
      case "hygrophila":
        {
          const stems = [
            { x: 284, top: 148, lean: 6 },
            { x: 306, top: 115, lean: -7 },
            { x: 331, top: 135, lean: 8 },
            { x: 413, top: 139, lean: -5 },
            { x: 438, top: 105, lean: 6 },
            { x: 463, top: 128, lean: -8 },
            { x: 542, top: 153, lean: 5 },
            { x: 566, top: 119, lean: -6 },
          ];
          return svg`<g class="plant-back" aria-hidden="true">
            ${stems.map(({ x, top, lean }, stemIndex) => {
              const height = 305 - top;
              const nodeYs = [274, 242, 210, 178, 146].filter((y) => y > top + 8);
              return svg`<g>
                <path class="stem" d="M${x} 305L${x + lean} ${top}"/>
                ${nodeYs.map((y, nodeIndex) => {
                  const nodeX = x + lean * ((305 - y) / height);
                  const length = 30 + ((stemIndex + nodeIndex) % 3) * 5;
                  const width = 8 + ((stemIndex * 2 + nodeIndex) % 3) * 1.5;
                  return svg`${aquariumLeaf(nodeX, y, length, width, -63 - (nodeIndex % 2) * 7, "hygrophila-leaves", "lanceolate")}${aquariumLeaf(nodeX, y, length - 2, width, 63 + (stemIndex % 2) * 7, "hygrophila-leaves", "lanceolate")}`;
                })}
              </g>`;
            })}
          </g>`;
        }
      default:
        return nothing;
    }
  }

  private renderMidgroundPlant(style: MidgroundPlantStyle) {
    switch (style) {
      case "cryptocoryne_wendtii":
        return svg`<g class="plant-mid" aria-hidden="true">
          <path d="M426 304q-54-29-45-83 34 7 51 66-23-56-5-104 34 26 23 94 6-63 45-83 19 37-30 91 37-41 72-31-17 40-70 47 35-23 67-7-31 31-78 18zm-9-1q-42-43-18-87 30 20 28 75-2-57 33-80 22 34-22 87 30-33 58-19-20 35-61 36"/>
          <path class="plant-vein" d="M426 297 389 236m38 60 10-86m1 86 45-72m-45 72 77-37m-78 37 62-3"/>
        </g>`;
      case "anubias_nana":
        {
          const leaves = [
            { rootX: 378, baseX: 373, baseY: 260, length: 42, width: 13, angle: -31 },
            { rootX: 395, baseX: 393, baseY: 246, length: 46, width: 14, angle: -8 },
            { rootX: 412, baseX: 414, baseY: 258, length: 39, width: 13, angle: 27 },
            { rootX: 429, baseX: 427, baseY: 233, length: 48, width: 14, angle: -24 },
            { rootX: 448, baseX: 451, baseY: 255, length: 42, width: 13, angle: 31 },
            { rootX: 466, baseX: 468, baseY: 242, length: 43, width: 13, angle: 12 },
            { rootX: 484, baseX: 488, baseY: 265, length: 38, width: 12, angle: 38 },
          ];
          return svg`<g class="plant-mid" aria-hidden="true">
            <path class="rhizome" d="M371 301L500 299"/>
            ${leaves.map(({ rootX, baseX, baseY, length, width, angle }) => svg`<g>
              ${aquariumPetioles(rootX, 300, baseX, baseY)}
              ${aquariumLeaf(baseX, baseY, length, width, angle, "anubias-leaves", "rounded")}
              ${aquariumLeafVein(baseX, baseY, length, angle)}
            </g>`)}
          </g>`;
        }
      case "java_fern":
        return svg`<g class="plant-mid" aria-hidden="true">
          <path class="rhizome" d="M378 300q44-8 88 0t76-2"/>
          <g class="java-fern-fronds"><path d="M396 296q-16-26-8-62 20 20 22 58zm19 1q-13-35 0-79 21 31 12 78zm21 0q-8-43 12-91 19 39 3 91zm22 0q-2-34 22-70 12 34-13 72zm23 0q2-26 24-52 8 28-15 54z"/></g>
          <path class="plant-vein" d="M403 293q-8-27-10-49m23 51q1-35 6-62m15 63q7-41 19-71m-1 72q10-30 27-54m-4 55q9-22 27-39"/>
        </g>`;
      case "bucephalandra":
        {
          const leaves = [
            { rootX: 385, baseX: 380, baseY: 267, length: 34, width: 8, angle: -38 },
            { rootX: 400, baseX: 395, baseY: 254, length: 39, width: 9, angle: -18 },
            { rootX: 414, baseX: 416, baseY: 265, length: 33, width: 8, angle: 29 },
            { rootX: 429, baseX: 429, baseY: 246, length: 42, width: 9, angle: 7 },
            { rootX: 444, baseX: 448, baseY: 263, length: 36, width: 8, angle: 34 },
            { rootX: 460, baseX: 463, baseY: 251, length: 40, width: 9, angle: 21 },
            { rootX: 475, baseX: 478, baseY: 266, length: 32, width: 7, angle: 39 },
            { rootX: 489, baseX: 491, baseY: 255, length: 36, width: 8, angle: 15 },
          ];
          return svg`<g class="plant-mid" aria-hidden="true">
            <path class="rhizome" d="M378 301L500 300"/>
            ${leaves.map(({ rootX, baseX, baseY, length, width, angle }) => svg`<g>
              ${aquariumPetioles(rootX, 300, baseX, baseY)}
              ${aquariumLeaf(baseX, baseY, length, width, angle, "buce-leaves", "wavy")}
              ${aquariumLeafVein(baseX, baseY, length, angle)}
            </g>`)}
          </g>`;
        }
      case "staurogyne_repens":
        {
          const shoots = [
            { x: 371, top: 248, lean: -5 },
            { x: 391, top: 230, lean: 4 },
            { x: 410, top: 242, lean: -3 },
            { x: 430, top: 218, lean: 5 },
            { x: 451, top: 239, lean: -4 },
            { x: 472, top: 226, lean: 3 },
            { x: 492, top: 250, lean: 6 },
          ];
          return svg`<g class="plant-mid" aria-hidden="true">
            ${shoots.map(({ x, top, lean }, shootIndex) => {
              const height = 305 - top;
              const nodeYs = [286, 268, 250, 232].filter((y) => y > top + 5);
              return svg`<g>
                <path class="stem" d="M${x} 305L${x + lean} ${top}"/>
                ${nodeYs.map((y, nodeIndex) => {
                  const nodeX = x + lean * ((305 - y) / height);
                  const leafLength = 12 + ((shootIndex + nodeIndex) % 3) * 2;
                  return svg`${aquariumLeaf(nodeX, y, leafLength, 5 + (nodeIndex % 2), -57, "staurogyne-leaves", "rounded")}${aquariumLeaf(nodeX, y, leafLength - 1, 5, 57, "staurogyne-leaves", "rounded")}`;
                })}
              </g>`;
            })}
          </g>`;
        }
      default:
        return nothing;
    }
  }

  private renderForegroundPlant(style: ForegroundPlantStyle) {
    switch (style) {
      case "dwarf_hairgrass":
        {
          const clumps = [{ x: 275, count: 8 }, { x: 333, count: 7 }, { x: 395, count: 9 }, { x: 465, count: 7 }, { x: 525, count: 8 }, { x: 590, count: 7 }];
          return svg`<g class="plant-foreground" aria-hidden="true">
            ${clumps.map(({ x, count }, clumpIndex) => svg`<g>
              ${Array.from({ length: count }, (_, bladeIndex) => {
                const offset = (bladeIndex - (count - 1) / 2) * 3.2;
                const height = 28 + ((bladeIndex * 3 + clumpIndex * 5) % 4) * 5;
                const lean = ((bladeIndex * 7 + clumpIndex * 3) % 11) - 5;
                return svg`<path class="grass-blades" d="M${x + offset} 310Q${x + offset + lean * 0.6} ${310 - height * 0.48} ${x + offset + lean} ${310 - height}"/>`;
              })}
            </g>`)}
          </g>`;
        }
      case "helanthium_tenellum":
        {
          const clumps = [{ x: 277, leaves: 4, height: 28 }, { x: 346, leaves: 5, height: 36 }, { x: 420, leaves: 4, height: 31 }, { x: 496, leaves: 5, height: 38 }, { x: 570, leaves: 4, height: 30 }];
          return svg`<g class="plant-foreground" aria-hidden="true">
            ${clumps.map(({ x, leaves, height }, clumpIndex) => svg`<g>
              ${Array.from({ length: leaves }, (_, leafIndex) => {
                const angle = -55 + leafIndex * (110 / Math.max(1, leaves - 1)) + (clumpIndex % 2 ? 5 : -3);
                const length = height - Math.abs(leafIndex - (leaves - 1) / 2) * 4 + ((leafIndex + clumpIndex) % 2) * 3;
                const baseX = x + (leafIndex - (leaves - 1) / 2) * 4;
                return svg`${aquariumLeaf(baseX, 309, length, 8 + (leafIndex % 2), angle, "helanthium-leaves", "ribbon")}${aquariumLeafVein(baseX, 309, length, angle)}`;
              })}
            </g>`)}
          </g>`;
        }
      case "marsilea_hirsuta":
        {
          const crowns = [{ x: 275, y: 272, size: 0.82 }, { x: 339, y: 263, size: 1 }, { x: 405, y: 277, size: 0.9 }, { x: 474, y: 267, size: 1.08 }, { x: 541, y: 275, size: 0.84 }, { x: 600, y: 265, size: 0.96 }];
          return svg`<g class="plant-foreground" aria-hidden="true">
            <path class="runner" d="M260 306q52-11 97 0t91-1 91 0 91 0"/>
            ${crowns.map(({ x, y, size }, crownIndex) => svg`<g>
              <path class="petiole" d="M${x} 305Q${x + (crownIndex % 2 ? 3 : -2)} 291 ${x} ${y + 3}"/>
              ${[-48, 48, 132, 228].map((angle, leafletIndex) => aquariumLeaf(x, y, (8 + ((crownIndex + leafletIndex) % 3)) * size, 4.5 * size, angle, "marsilea-leaves", "rounded"))}
            </g>`)}
          </g>`;
        }
      case "glossostigma":
        {
          const rows = [299, 305, 310];
          return svg`<g class="plant-foreground" aria-hidden="true">
            ${rows.map((y, rowIndex) => svg`<path class="runner" d="M257 ${y + 4}q44-12 83 0t83-1 82 0 86-1"/>`)}
            ${rows.map((y, rowIndex) => Array.from({ length: 22 }, (_, index) => {
              const x = 263 + index * 17 + (rowIndex % 2) * 8;
              const baseY = y + Math.sin(index * 1.4 + rowIndex) * 2;
              const length = 9 + ((index + rowIndex) % 3) * 2;
              const width = 4.5 + ((index * 2 + rowIndex) % 3) * 0.8;
              const angle = 42 + (index % 3) * 8;
              return svg`${aquariumLeaf(x, baseY, length, width, -angle, "glosso-leaves", "rounded")}${aquariumLeaf(x + 2, baseY, length, width, angle, "glosso-leaves", "rounded")}`;
            }))}
          </g>`;
        }
      case "pogostemon_helferi":
        {
          const rosettes = [{ x: 290, size: 0.8, leaves: 7 }, { x: 378, size: 1.05, leaves: 9 }, { x: 472, size: 0.92, leaves: 8 }, { x: 565, size: 0.76, leaves: 7 }];
          return svg`<g class="plant-foreground" aria-hidden="true">
            ${rosettes.map(({ x, size, leaves }, rosetteIndex) => svg`<g class="pogostemon-rosette">
              ${Array.from({ length: leaves }, (_, leafIndex) => {
                const normalized = leafIndex / (leaves - 1);
                const angle = -78 + normalized * 156 + Math.sin(leafIndex * 1.8 + rosetteIndex) * 7;
                const length = (17 + ((leafIndex + rosetteIndex * 2) % 4) * 3) * size;
                const width = (5 + ((leafIndex * 2 + rosetteIndex) % 3)) * size;
                return svg`${aquariumLeaf(x, 309, length, width, angle, "pogostemon-leaf", "wavy")}${aquariumLeafVein(x, 309, length, angle)}`;
              })}
            </g>`)}
          </g>`;
        }
      default:
        return nothing;
    }
  }

  private renderCarpetPlant(style: CarpetPlantStyle) {
    if (style === "none") return nothing;
    const noise = (index: number, salt: number) => Math.sin(index * 2.17 + salt * 1.31);

    if (style === "monte_carlo") {
      const rows = [{ y: 324, offset: 0 }, { y: 330, offset: 8 }, { y: 326, offset: 15 }];
      return svg`<g class="plant-carpet" aria-hidden="true">
        ${rows.map(({ y, offset }, rowIndex) => svg`<path class="runner" d="M${252 + offset} ${y + 3}q44-12 84 1t85-1 83 0 83-1"/>`)}
        ${rows.map(({ y, offset }, rowIndex) => Array.from({ length: 22 }, (_, index) => {
          const x = 258 + offset + index * 17.4;
          const leafY = y + noise(index, rowIndex) * 2;
          const length = 12 + Math.round((noise(index, rowIndex + 5) + 1) * 2.5);
          const width = 4.5 + (index % 3) * 0.6;
          const angle = 44 + (index % 4) * 7;
          return svg`${aquariumLeaf(x, leafY, length, width, -angle, "monte-carlo-leaves", "rounded")}${aquariumLeaf(x + 2, leafY, length - 1, width, angle, "monte-carlo-leaves", "rounded")}`;
        }))}
      </g>`;
    }

    if (style === "hc_cuba") {
      const rows = [321, 326, 331];
      return svg`<g class="plant-carpet" aria-hidden="true">
        ${rows.map((y, rowIndex) => svg`<path class="runner" d="M252 ${y + 2}q46-6 87 1t86-1 86 0 84-1"/>`)}
        ${rows.map((y, rowIndex) => Array.from({ length: 38 }, (_, index) => {
          const x = 255 + index * 10 + (rowIndex % 2) * 4;
          const leafY = y + noise(index, rowIndex + 2) * 1.4;
          const size = 5.2 + ((index + rowIndex) % 3) * 0.5;
          return svg`${aquariumLeaf(x, leafY, size, 2.7, -47, "hc-cuba-leaves", "rounded")}${aquariumLeaf(x + 1.5, leafY, size, 2.7, 47, "hc-cuba-leaves", "rounded")}`;
        }))}
      </g>`;
    }

    if (style === "java_moss") {
      return svg`<g class="plant-carpet" aria-hidden="true">
        ${Array.from({ length: 19 }, (_, index) => {
          const x = 258 + index * 20.5;
          const height = 14 + Math.round((noise(index, 1) + 1) * 5);
          const bend = noise(index, 4) * 7;
          const topY = 331 - height;
          return svg`<g>
            <path class="moss-branches" d="M${x} 333Q${x + bend} ${topY + 9} ${x + bend * 0.4} ${topY}M${x + bend * 0.4} ${topY + 7}l${-7 - bend} -7m${8 + bend} 4 8-8M${x + bend * 0.7} ${topY + 15}l-9-6m10 3 8-7"/>
            ${aquariumLeaf(x + bend * 0.4, topY + 8, 7, 2.5, -55, "moss-leaves", "lanceolate")}
            ${aquariumLeaf(x + bend * 0.4, topY + 8, 7, 2.5, 58, "moss-leaves", "lanceolate")}
            ${aquariumLeaf(x + bend, topY + 15, 6, 2.2, -60, "moss-leaves", "lanceolate")}
            ${aquariumLeaf(x + bend, topY + 15, 6, 2.2, 55, "moss-leaves", "lanceolate")}
          </g>`;
        })}
      </g>`;
    }

    if (style === "riccia_fluitans") {
      return svg`<g class="plant-carpet" aria-hidden="true">
        ${Array.from({ length: 2 }, (_, row) => Array.from({ length: 21 }, (_, index) => {
          const x = 257 + index * 18 + row * 7;
          const baseY = 332 - row * 5 + noise(index, row + 3) * 2;
          const height = 13 + Math.round((noise(index, row + 8) + 1) * 4);
          const forkX = x + noise(index, row + 11) * 4;
          const forkY = baseY - height * 0.55;
          const spread = 5 + (index % 4) * 1.5;
          return svg`<path class="riccia-thallus" d="M${x} ${baseY}L${forkX} ${forkY}M${forkX} ${forkY}L${forkX - spread} ${baseY - height}M${forkX} ${forkY}L${forkX + spread} ${baseY - height * (0.82 + (index % 3) * 0.04)}M${forkX - spread * 0.45} ${forkY + height * 0.25}l-${spread * 0.7} -${height * 0.24}m${spread * 0.9} ${height * 0.15}l${spread * 0.75} -${height * 0.28}"/>`;
        }))}
      </g>`;
    }

    return svg`<g class="plant-carpet" aria-hidden="true">
      ${Array.from({ length: 2 }, (_, row) => Array.from({ length: 17 }, (_, index) => {
        const x = 258 + index * 22 + row * 9;
        const baseY = 333 - row * 5;
        const height = 18 + Math.round((noise(index, row + 14) + 1) * 5);
        const lean = noise(index, row + 17) * 3;
        const tipY = baseY - height;
        return svg`<g>
          <path class="fissidens-fronds" d="M${x} ${baseY}Q${x + lean} ${baseY - height * 0.55} ${x + lean} ${tipY}"/>
          ${[0.2, 0.38, 0.56, 0.74, 0.9].map((step, leafletIndex) => {
            const leafX = x + lean * step;
            const leafY = baseY - height * step;
            const angle = 55 + leafletIndex * 3;
            const length = 6 + (leafletIndex % 2);
            return svg`${aquariumLeaf(leafX, leafY, length, 2.2, -angle, "fissidens-leaves", "lanceolate")}${aquariumLeaf(leafX, leafY, length, 2.2, angle, "fissidens-leaves", "lanceolate")}`;
          })}
        </g>`;
      }))}
    </g>`;
  }

  private renderRockStyle(style: RockStyle) {
    switch (style) {
      case "seiryu":
        return svg`<g aria-hidden="true">
          <path class="hardscape-rock seiryu-rock" d="M399 322l9-29 15-13-3-18 17-28 12 13 13-21 17 13 8 22 17 12 7 49z"/>
          <path class="hardscape-rock seiryu-rock" d="M348 324l8-21 16-9 7-18 18 9 10 17-5 24zM478 323l14-25 19-4 12 15 20 8 2 9z"/>
          <path class="seiryu-face" d="M410 314l8-20 12-11-2-16 9-16 7 11-5 22-11 13-2 17zM360 319l5-14 12-7 6-11 12 7 5 10-5 15zM491 317l8-16 14-3 8 11-15-2z"/>
          <path class="seiryu-glint" d="M414 304l10-17 7-5-5 15zM437 281l8-16 6-5-4 16zM461 269l9-14 8 5-9 12zM362 308l10-12 5 3-8 12zM494 308l8-13 8-2 6 8z"/>
        </g>`;
      case "dragon":
        return svg`<g aria-hidden="true">
          <path class="hardscape-rock dragon-rock" d="M398 322l-4-24 14-14-6-17 17-10 2-23 16 6 13-20 16 15 21-9 4 21 19 11-8 18 17 15-17 13-1 18z"/>
          <path class="hardscape-rock dragon-rock" d="M347 323l5-19 18-12 8-20 14 11 7 22-8 18zM478 323l12-22 23-6 8 17 22 8z"/>
          <path class="dragon-face" d="M400 296l12-12-5-14 13-8 3-16 5 4-2 17-12 8 6 12-17 14zM434 278l12-19 8-14 6 6-8 15-12 17zM463 284l15-11-3-12 16-7 2 6-13 7 4 12-17 11zM492 308l11-13-6-11 8 3 6 11-12 13z"/>
          <ellipse class="dragon-pit" cx="415" cy="291" rx="7" ry="4"/><ellipse class="dragon-pit" cx="432" cy="263" rx="5" ry="7" transform="rotate(18 432 263)"/><ellipse class="dragon-pit" cx="456" cy="291" rx="9" ry="5"/><ellipse class="dragon-pit" cx="477" cy="274" rx="6" ry="4"/><ellipse class="dragon-pit" cx="497" cy="306" rx="7" ry="4"/><ellipse class="dragon-pit" cx="371" cy="306" rx="6" ry="4"/>
        </g>`;
      case "lava":
        return svg`<g aria-hidden="true">
          <path class="hardscape-rock lava-rock" d="M403 322l-8-20 12-18-8-16 13-12 0-22 18 8 9-19 17 14 17-13 9 17 20-3 4 18 19 6-4 19 18 15-12 26z"/>
          <path class="hardscape-rock lava-rock" d="M356 323l-3-16 14-11 3-16 18 4 8 18-7 22zM466 322l12-18 18-9 11 14 19 5-3 10z"/>
          <ellipse class="lava-pore" cx="414" cy="288" rx="7" ry="5"/><circle class="lava-pore" cx="438" cy="268" r="5"/><ellipse class="lava-pore" cx="455" cy="301" rx="8" ry="5"/><circle class="lava-pore" cx="477" cy="281" r="5"/><ellipse class="lava-pore" cx="384" cy="305" rx="6" ry="4"/><circle class="lava-pore" cx="431" cy="314" r="4"/><ellipse class="lava-pore" cx="492" cy="313" rx="6" ry="3"/><circle class="lava-pore" cx="401" cy="254" r="4"/>
        </g>`;
      case "slate":
        return svg`<g aria-hidden="true">
          <path class="slate-rock" d="M347 323l13-30 20-25 15 7-8 25 21 9-9 14z"/>
          <path class="slate-rock" d="M378 320l17-28 35-18 16 9-23 14-9 22-24-5z"/>
          <path class="slate-rock" d="M418 323l18-24 39-12 17 9-29 11-18 19z"/>
          <path class="slate-rock" d="M425 296l12-29 23-26 16 7-15 24 26-3 10 11-34 9-17 20z"/>
          <path class="slate-rock" d="M479 322l8-23 25-15 18 10-25 9-13 19z"/>
          <path class="slate-rock" d="M389 286l9-24 26-19 14 10-23 20z"/>
          <path class="slate-face" d="M365 293l15-19 6 3-9 19zm35-1 25-13-10 15-14 8zm37-1 23-30 7 3-17 30zm48 5 19-4-10 8-17 5z"/>
        </g>`;
      case "river":
        return svg`<g aria-hidden="true">
          <path class="river-rock" d="M310 323q-11-8-4-19 8-12 25-11 20 1 27 13 5 10-6 18z"/>
          <path class="river-rock" d="M348 323q-5-10 5-18 11-9 29-5 17 4 19 15l-6 10z"/>
          <path class="river-rock" d="M383 321q-12-9-6-23 6-15 24-17 19-1 27 13 6 13-5 26z"/>
          <path class="river-rock" d="M421 324q-8-9 0-19 10-11 28-9 20 3 24 14 2 9-9 15z"/>
          <path class="river-rock" d="M459 323q-7-10 2-21 10-12 27-10 15 1 20 12 4 11-7 19z"/>
          <path class="river-rock" d="M498 323q-11-8-4-19 7-11 21-12 17-2 25 8 8 10-1 21z"/>
          <path class="river-rock" d="M534 324q-8-9-1-18 7-9 21-9 16 1 20 11 4 10-5 16z"/>
          <path class="river-rock" d="M567 324q-6-8 0-15 8-8 19-5 13 3 14 12l-5 8z"/>
          <path class="river-highlight" d="M315 304q10-8 23-4M356 310q10-7 21-3M391 294q9-6 17 0M430 311q10-6 20-2M471 299q9-6 17-1M508 311q10-7 18-3M543 300q8-5 14 0M573 312q7-4 12-1"/>
        </g>`;
      default:
        return nothing;
    }
  }

  private renderSubstrateStyle(style: SubstrateType, color: string) {
    const preset = SUBSTRATE_OPTIONS.find((option) => option.value === style) ?? SUBSTRATE_OPTIONS[0];
    const columns = Math.ceil(408 / preset.spacing);
    const totalGrains = columns * preset.rows;
    const colorHighlight = `color-mix(in srgb, ${color} 68%, white)`;
    const colorShadow = `color-mix(in srgb, ${color} 72%, #332c23)`;
    const grains = Array.from({ length: totalGrains }, (_, grainIndex) => {
      const row = Math.floor(grainIndex / columns);
      const column = grainIndex % columns;
      const cellWidth = 408 / columns;
      const centerX = 250 + (column + 0.5 + (row % 2) * 0.28) * cellWidth + (substrateNoise(grainIndex, 4) - 0.5) * cellWidth * 0.36;
      const centerY = 301 + ((row + 1) * 35) / (preset.rows + 1) + (substrateNoise(grainIndex, 8) - 0.5) * 4;
      const size = preset.size * (0.68 + substrateNoise(grainIndex, 2) * 0.62);
      const rotation = Math.round(substrateNoise(grainIndex, 6) * 70 - 35);
      const fill = grainIndex % 4 === 0 ? colorHighlight : color;
      const stroke = colorShadow;

      if (preset.particle === "sand") {
        const radius = Math.max(2.2, size * (0.38 + substrateNoise(grainIndex, 5) * 0.22));
        return svg`<circle cx=${centerX} cy=${centerY} r=${radius} fill=${fill} opacity=${0.72 + substrateNoise(grainIndex, 7) * 0.26}/>`;
      }

      if (preset.particle === "round" || preset.particle === "soil") {
        const radiusX = size * (0.82 + substrateNoise(grainIndex, 9) * 0.42);
        const radiusY = size * (preset.particle === "soil" ? 0.72 : 0.62) * (0.8 + substrateNoise(grainIndex, 3) * 0.35);
        return svg`<g>
          <ellipse cx=${centerX} cy=${centerY} rx=${radiusX} ry=${radiusY} transform="rotate(${rotation} ${centerX} ${centerY})" fill=${fill} stroke=${stroke} stroke-width=${Math.max(0.45, size * 0.12)}/>
          <path d="M${centerX - radiusX * 0.5} ${centerY - radiusY * 0.25}q${radiusX * 0.35} -${radiusY * 0.42} ${radiusX * 0.8} -${radiusY * 0.18}" fill="none" stroke=${colorHighlight} stroke-width=${Math.max(0.4, size * 0.11)} stroke-linecap="round" opacity=".8"/>
          ${preset.particle === "soil" ? svg`<ellipse cx=${centerX + radiusX * 0.16} cy=${centerY + radiusY * 0.18} rx=${radiusX * 0.23} ry=${radiusY * 0.2} fill=${colorShadow} opacity=".58"/>` : nothing}
        </g>`;
      }

      if (preset.particle === "shell") {
        return svg`<path d="M${centerX - size} ${centerY + size * 0.35}Q${centerX - size * 0.65} ${centerY - size} ${centerX} ${centerY - size * 0.65}Q${centerX + size * 0.9} ${centerY - size * 0.35} ${centerX + size} ${centerY + size * 0.45}Q${centerX} ${centerY + size * 0.9} ${centerX - size} ${centerY + size * 0.35}Z" transform="rotate(${rotation} ${centerX} ${centerY})" fill=${fill} stroke=${stroke} stroke-width=".8"/>`;
      }

      const vertexCount = 6;
      const points = Array.from({ length: vertexCount }, (_, vertexIndex) => {
        const angle = (Math.PI * 2 * vertexIndex) / vertexCount + (rotation * Math.PI) / 180;
        const jitter = 0.68 + substrateNoise(grainIndex + vertexIndex, 11) * 0.5;
        const heightScale = 0.9;
        const x = centerX + Math.cos(angle) * size * jitter;
        const y = centerY + Math.sin(angle) * size * jitter * heightScale;
        return `${x},${y}`;
      }).join(" ");
      return svg`<g>
        <polygon points=${points} fill=${fill} stroke=${stroke} stroke-width=${Math.max(0.55, size * 0.13)} stroke-linejoin="round"/>
        ${preset.particle === "porous" && grainIndex % 3 !== 0 ? svg`<circle cx=${centerX + (substrateNoise(grainIndex, 15) - 0.5) * size} cy=${centerY + (substrateNoise(grainIndex, 17) - 0.5) * size * 0.55} r=${Math.max(0.7, size * 0.2)} fill=${colorShadow} opacity=".9"/>` : nothing}
        ${preset.particle === "angular" ? svg`<path d="M${centerX - size * 0.45} ${centerY}l${size * 0.65} -${size * 0.28} ${size * 0.35} ${size * 0.12}" fill="none" stroke=${colorHighlight} stroke-width=".8" opacity=".82"/>` : nothing}
      </g>`;
    });

    return svg`<g aria-hidden="true">
      <path d="M248 300q45-13 94 0t96-1 92 2t110-4v37H248z" fill=${color}/>
      ${grains}
    </g>`;
  }

  private renderWoodStyle(style: WoodStyle) {
    switch (style) {
      case "spider":
        return svg`<g aria-hidden="true">
          <path class="wood-mass" d="M405 322q5-18 25-18 18-14 32 4l10 14-67 4z"/>
          ${aquariumBranch(436, 318, 440, 229, 22, 10, 4)}
          ${aquariumBranch(438, 285, 365, 247, 15, 6, -8)}
          ${aquariumBranch(368, 249, 332, 216, 8, 2.5, -5)}
          ${aquariumBranch(405, 268, 391, 210, 8, 2.5, 2)}
          ${aquariumBranch(439, 278, 508, 229, 14, 5, 8)}
          ${aquariumBranch(505, 231, 551, 198, 7, 2.5, 5)}
          ${aquariumBranch(442, 257, 466, 194, 11, 3.5, -4)}
          ${aquariumBranch(434, 300, 359, 311, 13, 3, 8)}
          ${aquariumBranch(450, 302, 545, 308, 11, 2.5, -7)}
          ${aquariumBranch(390, 260, 374, 222, 6, 2, -3)}
          ${aquariumBranch(492, 242, 512, 204, 6, 2, 4)}
        </g>`;
      case "manzanita":
        return svg`<g aria-hidden="true">
          <path class="wood-mass" d="M418 322q6-19 25-19 13-14 28 1l11 18z"/>
          ${aquariumBranch(440, 318, 435, 190, 21, 8, -8)}
          ${aquariumBranch(436, 278, 374, 218, 14, 5, -8)}
          ${aquariumBranch(375, 219, 352, 185, 7, 2, -5)}
          ${aquariumBranch(437, 262, 486, 204, 13, 5, 7)}
          ${aquariumBranch(484, 207, 512, 172, 7, 2, 5)}
          ${aquariumBranch(433, 239, 401, 187, 10, 3, -5)}
          ${aquariumBranch(433, 294, 386, 274, 11, 3, 3)}
          ${aquariumBranch(447, 285, 508, 266, 10, 3, -4)}
          ${aquariumBranch(435, 224, 445, 174, 8, 2, 4)}
        </g>`;
      case "mopani":
        return svg`<g aria-hidden="true">
          <path class="mopani-wood" d="M395 322q7-15 26-16 17-11 34 1t30 15z"/>
          ${aquariumBranch(425, 316, 408, 206, 36, 18, -12, "mopani-limb")}
          ${aquariumBranch(418, 270, 371, 219, 22, 9, -8, "mopani-limb")}
          ${aquariumBranch(417, 263, 464, 191, 24, 9, 10, "mopani-limb")}
          ${aquariumBranch(435, 284, 514, 244, 22, 12, 12, "mopani-limb")}
          ${aquariumBranch(400, 297, 360, 320, 18, 5, 6, "mopani-limb")}
          ${aquariumBranch(451, 299, 490, 321, 18, 5, -6, "mopani-limb")}
          ${aquariumBranch(428, 235, 427, 181, 18, 7, -5, "mopani-limb")}
        </g>`;
      case "malaysian":
        return svg`<g aria-hidden="true">
          ${aquariumBranch(300, 319, 411, 280, 31, 21, -15)}
          ${aquariumBranch(409, 281, 512, 291, 26, 18, 19)}
          ${aquariumBranch(510, 289, 604, 235, 22, 13, -14)}
          ${aquariumBranch(365, 296, 337, 226, 20, 8, -8)}
          ${aquariumBranch(412, 280, 430, 207, 20, 8, 5)}
          ${aquariumBranch(470, 286, 501, 220, 19, 7, -6)}
          ${aquariumBranch(541, 271, 585, 184, 18, 6, 7)}
          ${aquariumBranch(383, 289, 360, 322, 20, 5, 5)}
          ${aquariumBranch(470, 285, 494, 322, 20, 5, -6)}
          ${aquariumBranch(554, 264, 572, 314, 17, 5, 7)}
        </g>`;
      case "cholla":
        return svg`<g aria-hidden="true">
          ${aquariumBranch(352, 315, 425, 245, 30, 22, 4, "cholla-wood")}
          ${aquariumBranch(423, 247, 505, 188, 23, 16, -4, "cholla-wood")}
          ${aquariumBranch(423, 247, 485, 291, 19, 13, 5, "cholla-wood")}
          ${aquariumBranch(480, 207, 531, 220, 15, 9, 4, "cholla-wood")}
          <ellipse class="wood-hole" cx="373" cy="293" rx="5" ry="7" transform="rotate(35 373 293)"/><ellipse class="wood-hole" cx="393" cy="274" rx="5" ry="7" transform="rotate(35 393 274)"/><ellipse class="wood-hole" cx="416" cy="253" rx="5" ry="7" transform="rotate(35 416 253)"/><ellipse class="wood-hole" cx="443" cy="230" rx="5" ry="7" transform="rotate(35 443 230)"/><ellipse class="wood-hole" cx="469" cy="210" rx="5" ry="7" transform="rotate(35 469 210)"/><ellipse class="wood-hole" cx="493" cy="198" rx="4" ry="6" transform="rotate(35 493 198)"/><ellipse class="wood-hole" cx="455" cy="270" rx="4" ry="6" transform="rotate(35 455 270)"/><ellipse class="wood-hole" cx="481" cy="278" rx="4" ry="6" transform="rotate(35 481 278)"/>
        </g>`;
      default:
        return nothing;
    }
  }

  private renderScene(options: AquariumSceneOptions) {
    const {
      lightOn, showFish,
      showSchoolingFish, schoolingFishCount, schoolingFishColor, showGoldFish, goldFishCount,
      showShrimp, tankShape, substrateType, substrateColor,
      backgroundPlantStyle, midgroundPlantStyle, foregroundPlantStyle, carpetPlantStyle,
      rockStyle, woodStyle, fishCount, fishColors,
      shrimpCount, shrimpColors, showBetta, bettaColor,
      equipment,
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
    const safeSubstrateColor = safeColor(substrateColor, DEFAULT_SUBSTRATE_COLOR);
    const safeBettaColor = safeColor(bettaColor, "#d24f62");
    const livestockMarkup = (this.config?.livestock ?? []).map((item, groupIndex) => {
      if (!item.type || !Object.hasOwn(LIVESTOCK, item.type)) return nothing;
      const type = item.type;
      const profile = LIVESTOCK[type];
      const count = boundedCount(item.count, 1, 10);
      const scale = profile.scale * (Number.isFinite(item.size) ? Math.min(150, Math.max(50, item.size!)) : 100) / 100;
      const color = safeColor(item.color ?? profile.color, profile.color);
      const schooling = item.schooling === true;
      const centerX = 390 + (groupIndex % 3) * 55;
      return svg`<g data-livestock=${type}>${Array.from({ length: count }, (_, index) => {
        const x = schooling ? centerX + (index % 3 - 1) * Math.max(38, 65 * scale) + (Math.floor(index / 3) % 2) * 16 : 345 + ((index * 67 + groupIndex * 43) % 205);
        const y = profile.depth + (profile.motion === "swim" ? (schooling ? (Math.floor(index / 3) - 1) * Math.max(22, 38 * scale) : (index % 3 - 1) * 23) : 0);
        const travel = profile.motion === "crawl" ? 8 : profile.motion === "bottom" ? 12 : 20;
        const horizontalExtent = type.endsWith("_snail") ? 24 : type === "shrimp" ? 37 : type === "angelfish" || type === "discus" ? 32 : type === "kuhli_loach" ? 43 : ["betta", "guppy", "goldfish"].includes(type) ? 48 : type.endsWith("_cichlid") ? 42 : 36;
        const verticalExtent = type.endsWith("_snail") ? 23 : type === "shrimp" ? 25 : type === "angelfish" ? 41 : type === "discus" ? 28 : type === "kuhli_loach" ? 12 : type.endsWith("_cichlid") ? 30 : 35;
        const position = constrainLivestockPosition(tankShape, x, y, horizontalExtent * scale + travel + 3, verticalExtent * scale + 3);
        const animation = profile.motion === "crawl" ? "livestock-crawl" : profile.motion === "bottom" ? "livestock-bottom" : "";
        const delay = schooling ? -groupIndex * 1.7 : -(groupIndex * 1.7 + index * 2.3);
        return svg`<g transform="translate(${position.x} ${position.y})"><g class="livestock-motion ${animation}" style="animation-delay:${delay}s"><g transform="scale(${scale})">${livestockIllustration(type, color)}</g></g></g>`;
      })}</g>`;
    });
    const fishPositions = [{ x: 405, y: 180 }, { x: 520, y: 224 }, { x: 355, y: 238 }, { x: 500, y: 143 }, { x: 440, y: 115 }];
    const fishMarkup = Array.from({ length: showFish ? fishCount : 0 }, (_, fishIndex) => {
      const fishColor = fishColors[fishIndex] ?? FISH_COLORS[fishIndex % FISH_COLORS.length];
      const fishScale = fishIndex === 3 ? 0.78 : fishIndex === 2 ? 0.9 : 1;
      const original = fishPositions[fishIndex] ?? fishPositions[0];
      const position = constrainLivestockPosition(tankShape, original.x, original.y, 55 * fishScale, 20 * fishScale);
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
      const position = constrainLivestockPosition(tankShape, 470 + xOffset, 157 + yOffset, 33, 12);
      return svg`<g transform="translate(${position.x} ${position.y}) scale(.58)">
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
      const scale = fishIndex === 4 ? 0.82 : fishIndex === 3 ? 0.9 : 1;
      const original = goldFishPositions[fishIndex] ?? goldFishPositions[0];
      const position = constrainLivestockPosition(tankShape, original.x, original.y, 70 * scale, 26 * scale);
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
    const rockMarkup = this.renderRockStyle(rockStyle);
    const woodMarkup = this.renderWoodStyle(woodStyle);
    const substrateMarkup = this.renderSubstrateStyle(substrateType, safeSubstrateColor);
    const backgroundPlantMarkup = this.renderBackgroundPlant(backgroundPlantStyle);
    const midgroundPlantMarkup = this.renderMidgroundPlant(midgroundPlantStyle);
    const foregroundPlantMarkup = this.renderForegroundPlant(foregroundPlantStyle);
    const carpetPlantMarkup = this.renderCarpetPlant(carpetPlantStyle);
    const shrimpPositions = [{ x: 410, y: 280 }, { x: 500, y: 294 }, { x: 455, y: 270 }];
    const shrimpMarkup = Array.from({ length: showShrimp ? shrimpCount : 0 }, (_, shrimpIndex) => {
      const original = shrimpPositions[shrimpIndex] ?? shrimpPositions[0];
      const position = constrainLivestockPosition(tankShape, original.x, original.y, 54, 27);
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
    const glassGlint = tankShape === "square" ? "M315 83v199" : tankShape === "bowl" ? "M318 83q4 125 50 190" : "M255 83v199";
    const glassRight = tankShape === "square" ? "M572 82v222" : tankShape === "bowl" ? "M570 82q-4 125-50 222" : "M635 82v222";
    const standX = tankShape === "square" ? 304 : tankShape === "bowl" ? 348 : 240;
    const standWidth = tankShape === "square" ? 279 : tankShape === "bowl" ? 191 : 407;
    const viewBox = tankShape === "rectangle" ? "220 0 447 375" : "284 0 319 375";
    const bettaPosition = constrainLivestockPosition(tankShape, 462, 263, 79, 31);
    const clickable = Boolean(this.config?.tank_click_action && this.config.tank_click_action !== "none");
    return html`<svg class="${lightOn ? "" : "light-off"}"
      viewBox="${viewBox}" role=${clickable ? "button" : "img"} tabindex=${clickable ? "0" : nothing} aria-label="${tankShape} aquarium"
      @click=${clickable ? this.handleTankClick : nothing} @keydown=${(event: KeyboardEvent) => { if (clickable && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); this.handleTankClick(); } }}>
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--water-top)"/><stop offset="1" stop-color="var(--water-bottom)"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".88" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>
        <clipPath id="tank-interior-clip"><path d="${clipShape}"/></clipPath>
      </defs>
      <ellipse cx="443.5" cy="354" rx="${standWidth * .53}" ry="13" fill="#273f37" opacity=".13"/>
      <path d="${tankOutline}" class="tank-outline"/>
      <path d="${waterShape}" class="water"/>
      <g class="tank-interior" clip-path="url(#tank-interior-clip)">
      <path class="waterline" d="M249 104q39-5 78 0t78 0t78 0t78 0t79 0"/>
      <path class="glass-glint" d="${glassGlint}"/>
      <path d="${glassRight}" fill="none" stroke="url(#glass)" stroke-width="22"/>
      ${substrateMarkup}
      ${backgroundPlantMarkup}
      ${rockMarkup}
      ${woodMarkup}
      ${midgroundPlantMarkup}
      ${foregroundPlantMarkup}
      ${carpetPlantMarkup}
      ${this.renderEquipmentIllustrations(equipment, tankShape, "interior")}
      ${this.config?.livestock === undefined ? svg`<g clip-path="url(#tank-interior-clip)" aria-hidden="true">${shrimpMarkup}</g>
      <g class="${showFish ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${fishMarkup}</g>
      <g class="${showSchoolingFish ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${schoolingFishMarkup}</g>
      <g class="${showGoldFish ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${goldFishMarkup}</g>
      <g class="${showBetta ? "fish-school" : "equipment-hidden"}" aria-hidden="true">
        <g transform="translate(${bettaPosition.x} ${bettaPosition.y})">
          <g class="fish betta-fish">
            <path d="M-20 0q-20-24-34-4 10 18 34 8z" fill="${safeBettaColor}" stroke="#60404a" stroke-width="2"/>
            <path d="M-16 0q4-17 26-15 17 1 22 15-7 15-27 15Q-12 14-16 0z" fill="${safeBettaColor}" stroke="#60404a" stroke-width="2"/>
            <path d="M-8-12q5-17 21-16 8 11 6 17m-23 22q10 16 24 11l-5-15" fill="${safeBettaColor}" stroke="#60404a" stroke-width="1.5"/>
            <path d="M-7-7q-5 7 0 14" fill="none" stroke="#fff0c8" stroke-width="2" opacity=".8"/>
            <circle cx="20" cy="-3" r="2" fill="#182b28" stroke="#fff" stroke-width="1"/>
          </g>
        </g>
      </g>` : svg`<g aria-hidden="true">${livestockMarkup}</g>`}
      </g>
      ${this.renderEquipmentIllustrations(equipment, tankShape, "rim")}
      <path d="M${standX} 339h${standWidth}" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
      <path d="M${standX + 9} 344v9m${standWidth - 18} 0v-9" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  }

  render() {
    if (!this.config || !this.hass) return nothing;
    const equipment = this.config.equipment;
    const sceneEquipment: AquariumEquipment[] = equipment ?? ACCESSORIES
      .filter((control) => (control === "light" || Boolean(this.entityId(control))) && this.accessory(control).show_in_illustration !== false)
      .map((control) => ({
        type: control,
        entity: this.entityId(control),
        position: control === "light" ? "top_center" : control === "co2" ? "bottom_right" : (this.accessory(control).illustration_side ?? (control === "wavemaker" ? "right" : "left")) === "right" ? "middle_right" : "middle_left",
      }));
    const lightItems = equipment?.filter((item) => item.type === "light" && item.entity) ?? [];
    const lightOn = equipment ? !lightItems.length || lightItems.some((item) => this.hass?.states[item.entity!]?.state === "on") : !this.entityId("light") || this.entity("light")?.state === "on";
    const tankShape = this.config.tank_shape ?? "rectangle";
    const substrateType = resolveSubstrateType(this.config);
    const substrateColor = resolveSubstrateColor(this.config);
    const rockStyle = this.config.rocks_stones ?? "none";
    const woodStyle = this.config.driftwood ?? "none";
    const fishCount = boundedCount(this.config.fish_count, 2, 5);
    const schoolingFishCount = boundedCount(this.config.schooling_fish_count, 5, 10);
    const goldFishCount = boundedCount(this.config.gold_fish_count, 1, 5);
    const shrimpCount = boundedCount(this.config.shrimp_count, 1, 3);
    const equipmentControls = equipment?.filter((item) => item.type && item.entity && item.show !== "illustration") ?? [];
    const assigned = equipment ? equipment.filter((item) => item.type && item.entity).length : ACCESSORIES.filter((control) => Boolean(this.entityId(control))).length;
    const configuredControls = equipment ? equipmentControls.map((item) => item.type!) : ACCESSORIES.filter((control) => Boolean(this.entityId(control)) && this.accessory(control).show_control !== false);
    const controlsPosition = this.resolvedControlsPosition(configuredControls);
    const showInline = this.inlineControls(configuredControls, controlsPosition);
    const controlsClass = this.controlsAreIconOnly(configuredControls) ? "icons-only" : "";
    const sceneOptions: AquariumSceneOptions = {
      equipment: sceneEquipment,
      lightOn,
      showFish: this.config.show_fish !== false,
      showSchoolingFish: this.config.show_schooling_fish === true,
      schoolingFishCount,
      schoolingFishColor: this.config.schooling_fish_color ?? "#62c6ca",
      showGoldFish: this.config.show_gold_fish === true,
      goldFishCount,
      backgroundPlantStyle: this.config.background_plants ?? "none",
      midgroundPlantStyle: this.config.midground_plants ?? "none",
      foregroundPlantStyle: this.config.foreground_plants ?? "none",
      carpetPlantStyle: this.config.carpet_plants ?? "none",
      rockStyle,
      woodStyle,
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
    };
    return html`<ha-card>
      ${this.config.show_title !== false ? html`<header class="header"><h2>${this.config.name?.trim() || "Planted aquarium"}</h2><span class="subtitle">${assigned} equipment connected</span></header>` : nothing}
      ${this.config.show_maintenance && this.config.maintenance_position !== "bottom" ? this.renderMaintenance() : nothing}
      <div class="content controls-${controlsPosition}">
        <div class="scene">${this.renderScene(sceneOptions)}</div>
        <div class="controls ${controlsClass}">
          ${showInline ? equipment ? equipmentControls.map((item) => this.renderEquipmentControl(item)) : configuredControls.map((control) => this.renderControl(control)) : configuredControls.length ? html`
            <button class="more-controls" @click=${this.openControlsDialog}>Accessories (${configuredControls.length})</button>` : nothing}
          ${assigned === 0 ? html`<p class="missing">Choose accessory entities in the card editor.</p>` : nothing}
        </div>
      </div>
      ${this.config.show_maintenance && this.config.maintenance_position === "bottom" ? this.renderMaintenance() : nothing}
      ${showInline || configuredControls.length === 0 ? nothing : html`<dialog aria-labelledby="accessories-title" @click=${(event: Event) => { if (event.target === event.currentTarget) this.closeControlsDialog(); }}>
        <div class="dialog-header"><h3 id="accessories-title">Accessories</h3><button aria-label="Close" @click=${this.closeControlsDialog}>×</button></div>
        <div class="dialog-controls">${equipment ? equipmentControls.map((item) => this.renderEquipmentControl(item, true)) : configuredControls.map((control) => this.renderControl(control, true))}</div>
      </dialog>`}
    </ha-card>`;
  }
}

@customElement("planted-aquarium-card-editor")
class PlantedAquariumCardEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config: AquariumCardConfig = { entities: {} };
  @state() private selectedEquipment: number | null = null;
  @state() private selectedLivestock: number | null = null;
  @state() private navigationPickerUnavailable = false;

  static styles = css`
    :host { display: block; color: var(--primary-text-color); }
    .editor { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
    .section { display: grid; gap: 10px; min-width: 0; margin: 0; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .section legend { padding: 0 6px; color: var(--primary-text-color); font-size: .92rem; font-weight: 650; }
    .section > :not(summary) { margin-top: 12px; }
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
    ha-navigation-picker { display: block; }
    details:not(.section) { display: grid; gap: 10px; min-width: 0; padding: 8px 0; border-top: 1px solid var(--divider-color); }
    summary { overflow: hidden; color: var(--primary-text-color); font-weight: 600; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }
    .section > summary { padding: 0 6px; }
    .item-list { display: grid; min-width: 0; margin: 10px 0; border-top: 1px solid var(--divider-color); }
    .item { min-width: 0; border-bottom: 1px solid var(--divider-color); }
    .item-header { display: flex; align-items: center; min-width: 0; }
    .item-toggle { display: flex; flex: 1 1 auto; align-items: center; gap: 8px; min-width: 0; min-height: 44px; padding: 8px 0; border: 0; background: transparent; color: var(--primary-text-color); font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
    .item-toggle span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .item-action { display: grid; flex: 0 0 36px; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; background: transparent; color: var(--primary-text-color); cursor: pointer; }
    .item-action:disabled { opacity: .3; cursor: default; }
    .item-toggle:focus-visible, .item-action:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .equipment-form { display: grid; gap: 10px; padding: 12px 0; border-top: 1px solid var(--divider-color); }
    .equipment-heading { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .equipment-button { min-height: 36px; padding: 6px 12px; border: 1px solid var(--divider-color); border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); font: inherit; cursor: pointer; }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    void this.loadNavigationPicker();
  }

  private async loadNavigationPicker(): Promise<void> {
    if (customElements.get("ha-navigation-picker")) return;
    try {
      if (!customElements.get("hui-button-card")) await window.loadCardHelpers?.();
      const card = customElements.get("hui-button-card") as (CustomElementConstructor & { getConfigElement?: () => Promise<HTMLElement> }) | undefined;
      await card?.getConfigElement?.();
      this.navigationPickerUnavailable = !customElements.get("ha-navigation-picker");
    } catch {
      this.navigationPickerUnavailable = true;
    }
  }

  setConfig(config: AquariumCardConfig): void {
    this.config = { ...config, equipment: config.equipment ? [...config.equipment] : [] };
    if (this.selectedEquipment !== null && this.selectedEquipment >= (config.equipment?.length ?? 0)) this.selectedEquipment = null;
    if (this.selectedLivestock !== null && this.selectedLivestock >= (config.livestock?.length ?? 0)) this.selectedLivestock = null;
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

  private updateEquipment(index: number, patch: Partial<AquariumEquipment>): void {
    const equipment = [...(this.config.equipment ?? [])];
    equipment[index] = { ...equipment[index], ...patch };
    this.fireConfig({ ...this.config, equipment });
  }

  private updateLivestock(index: number, patch: Partial<AquariumLivestock>): void {
    const livestock = [...(this.config.livestock ?? [])];
    livestock[index] = { ...livestock[index], ...patch };
    this.fireConfig({ ...this.config, livestock });
  }

  private moveEquipment(index: number, direction: -1 | 1): void {
    const equipment = [...(this.config.equipment ?? [])];
    const target = index + direction;
    if (target < 0 || target >= equipment.length) return;
    [equipment[index], equipment[target]] = [equipment[target], equipment[index]];
    if (this.selectedEquipment === index) this.selectedEquipment = target;
    else if (this.selectedEquipment === target) this.selectedEquipment = index;
    this.fireConfig({ ...this.config, equipment });
    this.updateComplete.then(() => {
      const action = this.renderRoot.querySelector<HTMLButtonElement>(`#equipment-${direction === -1 ? "up" : "down"}-${target}`);
      (action?.disabled ? this.renderRoot.querySelector<HTMLButtonElement>(`#equipment-toggle-${target}`) : action)?.focus();
    });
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

  private updateRockStyle(event: Event): void {
    this.fireConfig({ ...this.config, rocks_stones: (event.currentTarget as HTMLSelectElement).value as RockStyle });
  }

  private updateWoodStyle(event: Event): void {
    this.fireConfig({ ...this.config, driftwood: (event.currentTarget as HTMLSelectElement).value as WoodStyle });
  }

  private updatePlantStyle(option: PlantLayer, event: Event): void {
    this.fireConfig({
      ...this.config,
      [option]: (event.currentTarget as HTMLSelectElement).value as PlantStyle,
    } as AquariumCardConfig);
  }

  private updateCount(option: AquariumCountOption, event: Event): void {
    this.fireConfig({ ...this.config, [option]: Number((event.currentTarget as HTMLSelectElement).value) });
  }

  private updateColor(option: AquariumColorOption, event: Event): void {
    this.fireConfig({ ...this.config, [option]: (event.currentTarget as HTMLInputElement).value });
  }

  protected updated(): void {
    const values: Record<string, string> = {
      "substrate-type": resolveSubstrateType(this.config),
      "rocks-stones": this.config.rocks_stones ?? "none",
      driftwood: this.config.driftwood ?? "none",
      "background-plants": this.config.background_plants ?? "none",
      "midground-plants": this.config.midground_plants ?? "none",
      "foreground-plants": this.config.foreground_plants ?? "none",
      "carpet-plants": this.config.carpet_plants ?? "none",
      "schooling-fish-count": String(boundedCount(this.config.schooling_fish_count, 5, 10)),
      "gold-fish-count": String(boundedCount(this.config.gold_fish_count, 1, 5)),
    };
    for (const [id, value] of Object.entries(values)) {
      const select = this.renderRoot.querySelector<HTMLSelectElement>(`#${id}`);
      if (select) select.value = value;
    }
  }

  render() {
    return html`<div class="editor">
      <details class="section"><summary>Card</summary>
        <div class="field"><label for="name">Card title</label><input id="name" .value=${this.config.name ?? "Planted aquarium"} @input=${this.updateName}></div>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_title !== false} @change=${this.updateShowTitle}>Show title</label>
        <div class="field"><label for="controls-position">Controls position</label>
          <select id="controls-position" .value=${this.config.controls_position ?? "auto"} @change=${this.updateControlsPosition}>
            <option value="auto">Auto</option><option value="bottom">Bottom</option><option value="right">Right side</option>
          </select>
        </div>
      </details>
      <details class="section"><summary>Tank</summary>
        <div class="field"><label for="tank-shape">Shape</label>
          <select id="tank-shape" .value=${this.config.tank_shape ?? "rectangle"} @change=${this.updateTankShape}>
            <option value="square">Square</option><option value="rectangle">Rectangle</option><option value="bowl">Bowl</option>
          </select>
        </div>
        <div class="field"><label for="tank-click-action">Tank click action</label>
          <select id="tank-click-action" @change=${(event: Event) => this.fireConfig({ ...this.config, tank_click_action: (event.currentTarget as HTMLSelectElement).value as TankClickAction })}>
            <option value="none" ?selected=${!this.config.tank_click_action || this.config.tank_click_action === "none"}>Nothing</option><option value="more_info" ?selected=${this.config.tank_click_action === "more_info"}>More info</option><option value="toggle" ?selected=${this.config.tank_click_action === "toggle"}>Toggle entity</option><option value="navigate" ?selected=${this.config.tank_click_action === "navigate"}>Navigate</option><option value="url" ?selected=${this.config.tank_click_action === "url"}>Open URL</option>
          </select>
        </div>
        ${this.config.tank_click_action === "more_info" || this.config.tank_click_action === "toggle" ? html`<div class="field"><label>Tank click entity</label><ha-entity-picker .hass=${this.hass} .value=${this.config.tank_click_entity ?? ""} @value-changed=${(event: CustomEvent<{ value?: string }>) => this.fireConfig({ ...this.config, tank_click_entity: event.detail.value })}></ha-entity-picker></div>` : nothing}
        ${this.config.tank_click_action === "navigate" ? this.navigationPickerUnavailable ? html`<div class="field"><label for="tank-click-path">Navigation path</label><input id="tank-click-path" type="text" .value=${this.config.tank_click_path ?? ""} @change=${(event: Event) => this.fireConfig({ ...this.config, tank_click_path: (event.currentTarget as HTMLInputElement).value })}></div>` : html`<ha-navigation-picker .hass=${this.hass} .label=${"Navigation path"} .value=${this.config.tank_click_path ?? ""} @value-changed=${(event: CustomEvent<{ value?: string }>) => this.fireConfig({ ...this.config, tank_click_path: event.detail.value })}></ha-navigation-picker>` : nothing}
        ${this.config.tank_click_action === "url" ? html`<div class="field"><label for="tank-click-url">URL</label><input id="tank-click-url" type="url" .value=${this.config.tank_click_url ?? ""} @change=${(event: Event) => this.fireConfig({ ...this.config, tank_click_url: (event.currentTarget as HTMLInputElement).value })}></div>` : nothing}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_maintenance === true} @change=${(event: Event) => this.fireConfig({ ...this.config, show_maintenance: (event.currentTarget as HTMLInputElement).checked })}>Show days since last maintenance</label>
        ${this.config.show_maintenance ? html`<div class="field"><label>Last maintenance date helper</label><ha-entity-picker .hass=${this.hass} .value=${this.config.maintenance_entity ?? ""} .includeDomains=${["input_datetime"]} @value-changed=${(event: CustomEvent<{ value?: string }>) => this.fireConfig({ ...this.config, maintenance_entity: event.detail.value })}></ha-entity-picker></div>
        <div class="field"><label for="maintenance-position">Maintenance status position</label>
          <select id="maintenance-position" @change=${(event: Event) => this.fireConfig({ ...this.config, maintenance_position: (event.currentTarget as HTMLSelectElement).value as "top" | "bottom" })}>
            <option value="top" ?selected=${this.config.maintenance_position !== "bottom"}>Top</option><option value="bottom" ?selected=${this.config.maintenance_position === "bottom"}>Bottom</option>
          </select>
        </div>` : nothing}
      </details>
      <details class="section"><summary>Substrate</summary>
        <div class="field"><label for="substrate-type">Substrate</label>
          <select id="substrate-type" @change=${this.updateSubstrateType}>
            ${SUBSTRATE_OPTIONS.map(({ value, label }) => html`<option value=${value}>${label}</option>`)}
          </select>
        </div>
        <div class="field"><label for="substrate-color">Color</label>
          <input id="substrate-color" class="color-input" type="color" .value=${resolveSubstrateColor(this.config)} @input=${(event: Event) => this.updateColor("substrate_color", event)}></div>
      </details>
      <details class="section"><summary>Hardscape</summary>
        <div class="field"><label for="rocks-stones">Rocks and Stones</label>
          <select id="rocks-stones" @change=${this.updateRockStyle}>
            ${ROCK_STYLE_OPTIONS.map(({ value, label }) => html`<option value=${value}>${label}</option>`)}
          </select>
        </div>
        <div class="field"><label for="driftwood">Wood</label>
          <select id="driftwood" @change=${this.updateWoodStyle}>
            ${WOOD_STYLE_OPTIONS.map(({ value, label }) => html`<option value=${value}>${label}</option>`)}
          </select>
        </div>
      </details>
      <details class="section"><summary>Softscape</summary>
        <div class="field"><label for="background-plants">Background Plants</label>
          <select id="background-plants" @change=${(event: Event) => this.updatePlantStyle("background_plants", event)}>
            ${BACKGROUND_PLANT_OPTIONS.map(({ value, label }) => html`<option value=${value}>${label}</option>`)}
          </select>
        </div>
        <div class="field"><label for="midground-plants">Midground Plants</label>
          <select id="midground-plants" @change=${(event: Event) => this.updatePlantStyle("midground_plants", event)}>
            ${MIDGROUND_PLANT_OPTIONS.map(({ value, label }) => html`<option value=${value}>${label}</option>`)}
          </select>
        </div>
        <div class="field"><label for="foreground-plants">Foreground Plants</label>
          <select id="foreground-plants" @change=${(event: Event) => this.updatePlantStyle("foreground_plants", event)}>
            ${FOREGROUND_PLANT_OPTIONS.map(({ value, label }) => html`<option value=${value}>${label}</option>`)}
          </select>
        </div>
        <div class="field"><label for="carpet-plants">Carpet Plants</label>
          <select id="carpet-plants" @change=${(event: Event) => this.updatePlantStyle("carpet_plants", event)}>
            ${CARPET_PLANT_OPTIONS.map(({ value, label }) => html`<option value=${value}>${label}</option>`)}
          </select>
        </div>
      </details>
      <details class="section"><summary>Livestock</summary>
        <div class="item-list">${(this.config.livestock ?? []).map((item, index) => html`<div class="item">
          <div class="item-header"><button class="item-toggle" id="livestock-toggle-${index}" type="button" aria-expanded=${index === this.selectedLivestock} aria-controls="livestock-panel-${index}" @click=${() => { this.selectedLivestock = this.selectedLivestock === index ? null : index; }}><ha-icon .icon=${index === this.selectedLivestock ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon><span>${index + 1}. ${item.type && LIVESTOCK[item.type] ? LIVESTOCK[item.type].label : "New livestock"}</span></button></div>
          <div id="livestock-panel-${index}" ?hidden=${index !== this.selectedLivestock}>${index !== this.selectedLivestock ? nothing : html`<div class="equipment-form">
          <div class="equipment-heading"><strong>${item.type && LIVESTOCK[item.type] ? LIVESTOCK[item.type].label : "New livestock"}</strong><button class="equipment-button" type="button" @click=${() => {
            const livestock = (this.config.livestock ?? []).filter((_, itemIndex) => itemIndex !== index);
            this.selectedLivestock = null;
            this.fireConfig({ ...this.config, livestock });
            this.updateComplete.then(() => this.renderRoot.querySelector<HTMLButtonElement>(livestock.length ? `#livestock-toggle-${Math.min(index, livestock.length - 1)}` : "#add-livestock")?.focus());
          }}>Remove</button></div>
          <div class="field"><label for="livestock-type-${index}">Livestock</label><select id="livestock-type-${index}" @change=${(event: Event) => {
            const type = (event.currentTarget as HTMLSelectElement).value as LivestockType;
            this.updateLivestock(index, { type, color: LIVESTOCK[type].color, size: 100, count: 1, schooling: false });
          }}><option value="" ?selected=${!item.type} disabled>Select livestock</option>${(Object.keys(LIVESTOCK) as LivestockType[]).map((type) => html`<option value=${type} ?selected=${item.type === type}>${LIVESTOCK[type].label}</option>`)}</select></div>
          ${item.type && LIVESTOCK[item.type] ? html`
            <div class="field"><label for="livestock-color-${index}">Color</label><input id="livestock-color-${index}" class="color-input" type="color" .value=${item.color ?? LIVESTOCK[item.type].color} @input=${(event: Event) => this.updateLivestock(index, { color: (event.currentTarget as HTMLInputElement).value })}></div>
            <div class="field"><label for="livestock-size-${index}">Size (${item.size ?? 100}%)</label><input id="livestock-size-${index}" type="range" min="50" max="150" step="5" .value=${String(item.size ?? 100)} @input=${(event: Event) => this.updateLivestock(index, { size: Number((event.currentTarget as HTMLInputElement).value) })}></div>
            <div class="number-field"><label for="livestock-count-${index}">Count</label><select id="livestock-count-${index}" class="number-input" @change=${(event: Event) => this.updateLivestock(index, { count: Number((event.currentTarget as HTMLSelectElement).value) })}>${Array.from({ length: 10 }, (_, countIndex) => html`<option value=${countIndex + 1} ?selected=${boundedCount(item.count, 1, 10) === countIndex + 1}>${countIndex + 1}</option>`)}</select></div>
            <div class="field"><label for="livestock-schooling-${index}">Schooling</label><select id="livestock-schooling-${index}" @change=${(event: Event) => this.updateLivestock(index, { schooling: (event.currentTarget as HTMLSelectElement).value === "yes" })}><option value="no" ?selected=${item.schooling !== true}>No</option><option value="yes" ?selected=${item.schooling === true}>Yes</option></select></div>` : nothing}
        </div>`}</div></div>`)}</div>
        <button class="equipment-button" id="add-livestock" type="button" @click=${() => {
          const livestock = [...(this.config.livestock ?? []), {}];
          this.selectedLivestock = livestock.length - 1;
          this.fireConfig({ ...this.config, livestock });
        }}>Add Livestock</button>
      </details>
      <details class="section"><summary>Equipment</summary>
        <div class="item-list">${(this.config.equipment ?? []).map((item, index) => {
          const style = item.type ? resolveEquipmentStyle(item) : undefined;
          const horizontalOnly = Boolean(style?.top) || (item.type === "filter" && style?.value === "canister");
          const positionOptions: Array<{ value: EquipmentPosition; label: string }> = horizontalOnly
            ? [{ value: "middle_left", label: "Left" }, { value: "middle_center", label: "Center" }, { value: "middle_right", label: "Right" }]
            : EQUIPMENT_POSITIONS.map((position) => ({ value: position, label: optionLabel(position) }));
          const selectedPosition: EquipmentPosition = horizontalOnly
            ? `middle_${(item.position ?? "middle_center").split("_")[1]}` as EquipmentPosition
            : item.position ?? "middle_center";
          const domains = item.type === "light" ? ["switch", "light", "input_boolean", "binary_sensor"] : ["switch", "input_boolean", "binary_sensor"];
          const updateSelect = (key: "style" | "label" | "show" | "control_type" | "position", event: Event) => this.updateEquipment(index, { [key]: (event.currentTarget as HTMLSelectElement).value });
          const name = item.name?.trim() || (item.type ? CONTROL_LABELS[item.type] : "New equipment");
          return html`<div class="item">
            <div class="item-header"><button class="item-toggle" id="equipment-toggle-${index}" type="button" aria-expanded=${index === this.selectedEquipment} aria-controls="equipment-panel-${index}" @click=${() => { this.selectedEquipment = this.selectedEquipment === index ? null : index; }}><ha-icon .icon=${index === this.selectedEquipment ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon><span>${index + 1}. ${name}</span></button>
              <button class="item-action" id="equipment-up-${index}" type="button" aria-label=${`Move ${name} up`} title="Move up" ?disabled=${index === 0} @click=${() => this.moveEquipment(index, -1)}><ha-icon .icon=${"mdi:arrow-up"}></ha-icon></button>
              <button class="item-action" id="equipment-down-${index}" type="button" aria-label=${`Move ${name} down`} title="Move down" ?disabled=${index === (this.config.equipment?.length ?? 0) - 1} @click=${() => this.moveEquipment(index, 1)}><ha-icon .icon=${"mdi:arrow-down"}></ha-icon></button>
            </div>
            <div id="equipment-panel-${index}" ?hidden=${index !== this.selectedEquipment}>${index !== this.selectedEquipment ? nothing : html`<div class="equipment-form">
            <div class="equipment-heading"><strong>${item.type ? item.name || CONTROL_LABELS[item.type] : "New equipment"}</strong><button class="equipment-button" type="button" @click=${() => {
              const equipment = (this.config.equipment ?? []).filter((_, itemIndex) => itemIndex !== index);
              this.selectedEquipment = null;
              this.fireConfig({ ...this.config, equipment });
              this.updateComplete.then(() => this.renderRoot.querySelector<HTMLButtonElement>(equipment.length ? `#equipment-toggle-${Math.min(index, equipment.length - 1)}` : "#add-equipment")?.focus());
            }}>Remove</button></div>
            <div class="field"><label for="equipment-type-${index}">Equipment</label><select id="equipment-type-${index}" @change=${(event: Event) => {
              const type = (event.currentTarget as HTMLSelectElement).value as AquariumControl;
              this.updateEquipment(index, { type, style: undefined, entity: undefined, name: CONTROL_LABELS[type], icon: DEFAULT_ICONS[type], control_type: undefined });
            }}><option value="" ?selected=${!item.type}>Select equipment</option>${ACCESSORIES.map((type) => html`<option value=${type} ?selected=${item.type === type}>${CONTROL_LABELS[type]}</option>`)}</select></div>
            ${item.type ? html`
              <div class="field"><label for="equipment-style-${index}">Style</label><select id="equipment-style-${index}" @change=${(event: Event) => updateSelect("style", event)}>${EQUIPMENT_STYLES[item.type].map((style) => html`<option value=${style.value} ?selected=${resolveEquipmentStyle(item).value === style.value}>${style.label}</option>`)}</select></div>
              <div class="field"><label>Entity</label><ha-entity-picker .hass=${this.hass} .value=${item.entity ?? ""} .includeDomains=${domains} @value-changed=${(event: CustomEvent<{ value?: string }>) => this.updateEquipment(index, { entity: event.detail.value, control_type: event.detail.value?.startsWith("binary_sensor.") && item.control_type === "allow" ? "view" : item.control_type })}></ha-entity-picker></div>
              <div class="field"><label for="equipment-name-${index}">Name</label><input id="equipment-name-${index}" .value=${item.name ?? CONTROL_LABELS[item.type]} @input=${(event: Event) => this.updateEquipment(index, { name: (event.currentTarget as HTMLInputElement).value })}></div>
              <div class="field"><label>Icon</label><ha-icon-picker .hass=${this.hass} .value=${item.icon ?? DEFAULT_ICONS[item.type]} @value-changed=${(event: CustomEvent<{ value?: string }>) => this.updateEquipment(index, { icon: event.detail.value })}></ha-icon-picker></div>
              <div class="field"><label for="equipment-label-${index}">Label</label><select id="equipment-label-${index}" @change=${(event: Event) => updateSelect("label", event)}>${[["icon_name", "Icon & Name"], ["icon", "Icon Only"], ["name", "Name Only"]].map(([value, label]) => html`<option value=${value} ?selected=${(item.label ?? "icon_name") === value}>${label}</option>`)}</select></div>
              <div class="field"><label for="equipment-show-${index}">Show</label><select id="equipment-show-${index}" @change=${(event: Event) => updateSelect("show", event)}>${[["both", "Illustration & Control"], ["illustration", "Illustration Only"], ["control", "Control Only"]].map(([value, label]) => html`<option value=${value} ?selected=${(item.show ?? "both") === value}>${label}</option>`)}</select></div>
              <div class="field"><label for="equipment-control-${index}">Control Type</label><select id="equipment-control-${index}" @change=${(event: Event) => updateSelect("control_type", event)}>${[["allow", "Allow control"], ["view", "View Only"], ["more_info", "More Info"]].filter(([value]) => value !== "allow" || !item.entity?.startsWith("binary_sensor.")).map(([value, label]) => html`<option value=${value} ?selected=${equipmentControlType(item) === value}>${label}</option>`)}</select></div>
              <div class="field"><label for="equipment-position-${index}">Position</label><select id="equipment-position-${index}" @change=${(event: Event) => updateSelect("position", event)}>${positionOptions.map(({ value, label }) => html`<option value=${value} ?selected=${selectedPosition === value}>${label}</option>`)}</select></div>
            ` : nothing}
          </div>`}</div></div>`;
        })}</div>
        <button class="equipment-button" id="add-equipment" type="button" @click=${() => {
          const equipment = [...(this.config.equipment ?? []), {}];
          this.selectedEquipment = equipment.length - 1;
          this.fireConfig({ ...this.config, equipment });
        }}>Add Equipment</button>
      </details>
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