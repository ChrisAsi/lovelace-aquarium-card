# Aquarium Card

A Home Assistant Lovelace card for a planted aquarium. It includes a configurable square, rectangular, or bowl-shaped illustrated tank; optional animated livestock; configurable substrate, hardscape, and layered plants; and controls for aquarium equipment.

## Install with HACS

Add this repository in HACS as a custom repository with the **Dashboard** category. Install Aquarium Card. If the resource is not added automatically, add it under **Settings > Dashboards > Resources**:

```yaml
url: /hacsfiles/aquarium-cards/aquarium-card.js
type: module
```

## Configure

Add **Planted Aquarium** from the dashboard card picker. Its visual editor lets you configure aquarium equipment, its controls, and a card title. The equivalent YAML is:

```yaml
type: custom:planted-aquarium-card
name: Planted aquarium
show_title: true
show_tank: true
controls_position: auto
tank_shape: rectangle
tank_click_action: none
show_maintenance: true
maintenance_entity: input_datetime.aquarium_maintenance
maintenance_position: top
livestock:
  - type: tetra
    color: "#58c4d5"
    size: 100
    count: 6
    schooling: true
  - type: shrimp
    count: 2
substrate_type: gravel
substrate_color: "#867761"
rocks_stones: none
driftwood: none
background_plants: none
midground_plants: none
foreground_plants: none
carpet_plants: none
equipment:
  - type: light
    entity: light.aquarium
    style: led_bar
    position: top_center
  - type: heater
    entity: switch.aquarium_heater
    name: Heater
    icon: mdi:thermometer
    label: icon_name
    show: both
    control_type: allow
    position: middle_left
  - type: filter
    entity: binary_sensor.filter_running
    style: sponge
    control_type: view
    position: bottom_right
```

The Tank section's **Tank click action** controls what happens when the illustration is clicked or activated with the keyboard. It defaults to Nothing. Choose More info or Toggle entity and select an entity, Navigate and select a destination, or Open URL and enter an HTTP(S) URL. The navigation picker also accepts custom paths; if it is unavailable in your Home Assistant version, enter the path directly. In YAML, `tank_click_action` accepts `none`, `more_info`, `toggle`, `navigate`, or `url`; configure the corresponding `tank_click_entity`, `tank_click_path`, or `tank_click_url`. Navigation stays within the current Home Assistant origin; URLs open in a new tab.

The maintenance status is optional and disabled by default. To enable it, create a Home Assistant **Date and/or time** helper with the date enabled, turn on **Show days since last maintenance** in the Tank section, and select the helper. Set its date to the last maintenance date; the card displays the number of calendar days since then. Choose whether the status appears at the top or bottom of the card; it defaults to the top. The reset button sets the helper's date to today in Home Assistant's time zone. The helper stores the date centrally, so it is shared across devices and persists after reloads. Use a separate helper for each tank. In YAML, set `show_maintenance: true` and `maintenance_entity` to the helper's entity ID; optionally set `maintenance_position` to `top` or `bottom`.

Use **Add Equipment** to add any number of Light, Filter, CO₂, Heater, Air Pump, Powerhead, Wavemaker, UV Sterilizer, Protein Skimmer, or Chiller entries. Expand an equipment entry to edit it; newly added entries open automatically. Use the up and down arrows to change the order of equipment and its controls. Each accepts a `switch`, `input_boolean`, or `binary_sensor`; Light also accepts a `light` entity. Names and icons default to the equipment type. `label` is `icon_name` (default), `icon`, or `name`; `show` is `both` (default), `illustration`, or `control`. `control_type` is `allow` (a switch), `view` (On/Off), or `more_info` (opens Home Assistant's entity dialog). Binary sensors default to view-only and cannot be switched. `position` defaults to `middle_center` and accepts `top_left`, `top_center`, `top_right`, `middle_left`, `middle_center`, `middle_right`, `bottom_left`, `bottom_center`, or `bottom_right`. Styles with fixed vertical placement expose only Left, Center, and Right in the editor. Separate external equipment is not illustrated.

Each equipment entry has a `style` selector with three illustrated designs. The first is the default when `style` is omitted:

| Equipment | Style values |
| --- | --- |
| Light | `led_bar`, `clip_on`, `pendant` |
| Filter | `hang_on_back`, `canister` (spray nozzle), `sponge` |
| CO₂ | `ceramic_diffuser`, `glass_diffuser`, `reactor` |
| Heater | `glass`, `titanium`, `guarded` |
| Air Pump | `air_stone`, `bubble_bar`, `ring` |
| Powerhead | `submersible`, `directional`, `venturi` |
| Wavemaker | `propeller`, `gyre`, `compact` |
| UV Sterilizer | `internal`, `inline`, `hang_on` |
| Protein Skimmer | `hang_on_back`, `internal`, `nano` |
| Chiller | `compressor`, `thermoelectric`, `cooling_fan` |

Lights and cooling fans sit above the water; hang-on filters, hang-on UV units, and protein skimmers span the rim and waterline. These top-mounted styles remain at the top regardless of the vertical position selected; the horizontal position still applies. The canister filter is illustrated as a spray nozzle just below the waterline: left and right positions spray inward, while center sprays in both directions. Other interior equipment can be positioned at the top, middle, or bottom of the tank. Air-pump styles depict an air stone, bubble bar, or bubble ring inside the tank. Equipment illustrations are informed by references including [aquarium lights](https://www.aquariumcoop.com/blogs/aquarium/aquarium-lighting), [filter types](https://en.wikipedia.org/wiki/Aquarium_filter), [heaters](https://www.aquariumcoop.com/blogs/aquarium/aquarium-heater), [air pumps](https://www.aquariumcoop.com/blogs/aquarium/aquarium-air-pump), and [protein skimmers](https://en.wikipedia.org/wiki/Protein_skimmer).

Each illustrated item shows animated activity while its entity is on. Off and unavailable items appear inactive, with activity stopped. Unavailable, unknown, or missing equipment entities show an Unavailable status in place of their controls; the Equipment button also shows the unavailable count when controls are collapsed. Controls return when the entities become available. Reduced-motion settings keep the on indicator visible without animation.

The title is shown by default; set `show_title: false` to hide the header. The tank illustration is also shown by default; turn off **Show tank illustration** in the Card section or set `show_tank: false` to hide it. Equipment controls and maintenance status remain available, and controls use the full card width while the illustration is hidden. `controls_position` defaults to `auto`, which chooses the right side or bottom based on the card's current size and updates as the layout changes. Set it to `bottom` or `right` to pin the position when the illustration is visible; right-side controls use a compact layout. When the card is too small or there are too many controls to fit, an Equipment button opens a scrollable control dialog with icons and names. Hiding equipment names lets more controls fit inline. Each switch-like control calls the selected entity domain's `turn_on` or `turn_off` service. The filter spray, tank lighting, and CO₂ bubbles reflect their current entity states. The visual editor groups settings into collapsed Card, Tank, Substrate, Hardscape, Softscape, Livestock, and Equipment sections.

Use **Add Livestock** to add and remove individual entries. Each entry has a species, color, size (50–150%, default 100%), count (1–10, default 1), and schooling setting (default false). Size is relative to each species' illustrated default, not an actual measurement. Schooling synchronizes the movement of members of that entry; it does not indicate whether a real animal should be kept in a group. Available `type` values are `betta`, `tetra`, `guppy`, `molly`, `barb`, `platy`, `corydoras`, `angelfish`, `goldfish`, `dwarf_gourami`, `discus`, `shrimp`, `clown_loach`, `kuhli_loach`, `tiger_loach`, `nerite_snail`, `mystery_snail`, `assassin_snail`, `electric_yellow_cichlid`, `convict_cichlid`, `peacock_cichlid`, `flowerhorn_cichlid`, and `demasoni_cichlid`. Each uses a representative aquarium variety and a species-specific default color, size, and tank depth. These are stylized illustrations, not stocking or compatibility advice. The [livestock preview](http://127.0.0.1:5173/livestock-preview.html) includes links to species references.

Expand a livestock entry to edit it; newly added entries open automatically.

All snail types crawl along the bottom and climb both walls, following the selected tank shape. Reduced-motion settings stop their movement.

The cichlid illustrations use the yellow morph of [Labidochromis caeruleus](https://www.seriouslyfish.com/species/labidochromis-caeruleus/), the wild-type [convict](https://www.seriouslyfish.com/species/amatitlania-nigrofasciata/), the male Ngara [Grant's peacock](https://www.seriouslyfish.com/species/aulonocara-stuartgranti/), a pearled [flowerhorn](https://en.wikipedia.org/wiki/Flowerhorn_cichlid), and [Chindongo demasoni](https://www.seriouslyfish.com/species/chindongo-demasoni/) as references. Peacock cichlids and flowerhorns have many other color forms. The generic `snail` type has been removed; select a named snail type instead.

New cards start with no livestock. Set `livestock: []` for an empty tank.

Substrate has one style selector with ten popular profiles: Gravel, Fine Gravel, Pea Gravel, Black Aquarium Gravel, Small River Pebbles, Coarse Sand, Fine Sand, Aragonite Sand, Active Aquasoil, and Clay-Based Gravel. All profiles use the same default color (`#867761`); `substrate_color` overrides it for the selected style. Aquarium substrate choices depend on livestock, plants, and water chemistry; see Aquarium Co-Op's [substrate guide](https://www.aquariumcoop.com/blogs/aquarium/aquarium-substrate). The [substrate study](http://127.0.0.1:5173/substrate-preview.html) compares all ten textures.

Hardscape has independent `None`-by-default selectors for Rocks and Stones (Seiryu, Dragon, Lava, Slate, River) and Wood (Spider, Manzanita, Mopani, Malaysian Driftwood, Cholla). Each style has a distinct illustration and can be combined with a style from the other category. Softscape has independent `None`-by-default style selectors for background (Vallisneria, Rotala, Limnophila, Amazon Sword, Hygrophila), midground (Cryptocoryne wendtii, Anubias nana, Java Fern, Bucephalandra, Staurogyne repens), foreground (Dwarf Hairgrass, Helanthium tenellum, Marsilea hirsuta, Glossostigma, Pogostemon helferi), and carpet plants (Monte Carlo, HC Cuba, Java Moss, Riccia fluitans, Fissidens fontanus). Each selected species has a distinct illustration; plant layers render back-to-front, with carpet plants in front. Layer placement follows Aquarium Co-Op's [plant size and placement guidance](https://www.aquariumcoop.com/blogs/aquarium/how-to-choose-aquarium-plants). All plant and hardscape categories default to None; the default tank shape is rectangle.

## Development

Requires Node.js.

```sh
npm install
npm run typecheck
npm run build
npm test
```

The test command checks that the committed distribution bundle matches the current build; run `npm run build` after source changes before testing.

For the plant review gallery, run `npx vite --host 127.0.0.1` and open `http://127.0.0.1:5173/plant-preview.html`.

For the hardscape style gallery, use the same Vite server and open `http://127.0.0.1:5173/hardscape-preview.html`.

For the substrate study, use the same Vite server and open `http://127.0.0.1:5173/substrate-preview.html`.

For the equipment position gallery and interactive editor, open `http://127.0.0.1:5173/equipment-preview.html`.

For the livestock gallery and interactive editor, open `http://127.0.0.1:5173/livestock-preview.html`.