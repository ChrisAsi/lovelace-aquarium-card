# Aquarium Card

A Home Assistant Lovelace card for a planted aquarium. It includes a configurable square, rectangular, or bowl-shaped illustrated tank; optional animated livestock; configurable substrate, hardscape, and layered plants; and controls for aquarium accessories.

## Install with HACS

Add this repository in HACS as a custom repository with the **Dashboard** category. Install Aquarium Card. If the resource is not added automatically, add it under **Settings > Dashboards > Resources**:

```yaml
url: /hacsfiles/aquarium-cards/aquarium-card.js
type: module
```

## Configure

Add **Planted Aquarium** from the dashboard card picker. Its visual editor lets you configure aquarium accessories, their controls, and a card title. The equivalent YAML is:

```yaml
type: custom:planted-aquarium-card
name: Planted aquarium
show_title: true
controls_position: auto
tank_shape: rectangle
show_fish: true
fish_count: 2
show_schooling_fish: false
schooling_fish_count: 5
schooling_fish_color: "#62c6ca"
show_betta: false
betta_color: "#d24f62"
show_gold_fish: false
gold_fish_count: 1
substrate_type: gravel
substrate_color: "#867761"
rocks_stones: none
driftwood: none
background_plants: none
midground_plants: none
foreground_plants: none
carpet_plants: none
show_shrimp: false
shrimp_count: 1
entities:
  light: switch.aquarium_light
  filter: switch.aquarium_filter
  co2: switch.aquarium_co2
accessories:
  heater:
    entity: switch.aquarium_heater
    name: Heater
    icon: mdi:thermometer
    show_icon: true
    show_name: true
    show_in_illustration: true
    show_control: true
    view_only: false
```

The Equipment section includes Light, Filter, CO₂, Heater, Air Pump, Powerhead, Wavemaker, UV Sterilizer, Protein Skimmer, and Chiller. Each can use a `switch` or `input_boolean`; Light also supports `light`, and all equipment support read-only `binary_sensor` entities. Per-equipment settings support `name`, `icon`, `show_icon`, `show_name`, `show_in_illustration`, `show_control`, and `view_only`. Icons, illustrations, controls, and names default to visible, and view-only defaults to false. Powerhead and Wavemaker also support `illustration_side` (`left` or `right`) and `illustration_size` (`small`, `medium`, or `large`); they default to left/large and right/large, respectively. Binary sensors are always read-only. Legacy `entities:` entries remain supported.

The title is shown by default; set `show_title: false` to hide the header. `controls_position` defaults to `auto`, which chooses the right side or bottom based on the card's current size and updates as the layout changes. Set it to `bottom` or `right` to pin the position; right-side controls use a compact layout. When the card is too small or there are too many controls to fit, an Accessories button opens a scrollable control dialog. Hiding accessory names lets more controls fit inline. Each switch-like control calls the selected entity domain's `turn_on` or `turn_off` service. The filter spray, tank lighting, and CO₂ bubbles reflect their current entity states. The visual editor groups settings into collapsed Card, Tank, Substrate, Hardscape, Softscape, Livestock, and Equipment sections. Regular fish counts can be set from 1 to 5 and shrimp counts from 1 to 3; both use random colors. Schooling fish counts can be set from 1 to 10 and share a selectable color and synchronized movement. Betta remains a single fish with a selectable color, while goldfish counts can be set from 1 to 5 with no color option.

Substrate has one style selector with ten popular profiles: Gravel, Fine Gravel, Pea Gravel, Black Aquarium Gravel, Small River Pebbles, Coarse Sand, Fine Sand, Aragonite Sand, Active Aquasoil, and Clay-Based Gravel. All profiles use the same default color (`#867761`); `substrate_color` overrides it for the selected style. Aquarium substrate choices depend on livestock, plants, and water chemistry; see Aquarium Co-Op's [substrate guide](https://www.aquariumcoop.com/blogs/aquarium/aquarium-substrate). The [substrate study](http://127.0.0.1:5173/substrate-preview.html) compares all ten textures.

Hardscape has independent `None`-by-default selectors for Rocks and Stones (Seiryu, Dragon, Lava, Slate, River) and Wood (Spider, Manzanita, Mopani, Malaysian Driftwood, Cholla). Each style has a distinct illustration and can be combined with a style from the other category. Softscape has independent `None`-by-default style selectors for background (Vallisneria, Rotala, Limnophila, Amazon Sword, Hygrophila), midground (Cryptocoryne wendtii, Anubias nana, Java Fern, Bucephalandra, Staurogyne repens), foreground (Dwarf Hairgrass, Helanthium tenellum, Marsilea hirsuta, Glossostigma, Pogostemon helferi), and carpet plants (Monte Carlo, HC Cuba, Java Moss, Riccia fluitans, Fissidens fontanus). Each selected species has a distinct illustration; plant layers render back-to-front, with carpet plants in front. Layer placement follows Aquarium Co-Op's [plant size and placement guidance](https://www.aquariumcoop.com/blogs/aquarium/how-to-choose-aquarium-plants). All plant and hardscape categories default to None. Rectangle tanks and two regular fish are the defaults; shrimp, schooling fish, goldfish, and betta are off by default.

## Development

Requires Node.js.

```sh
npm install
npm run build
```

For the plant review gallery, run `npx vite --host 127.0.0.1` and open `http://127.0.0.1:5173/plant-preview.html`.

For the hardscape style gallery, use the same Vite server and open `http://127.0.0.1:5173/hardscape-preview.html`.

For the substrate study, use the same Vite server and open `http://127.0.0.1:5173/substrate-preview.html`.