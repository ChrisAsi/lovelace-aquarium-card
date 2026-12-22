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
hardscape_type: rocks
hardscape_amount: some
hardscape_color: "#756d60"
show_background_plants: true
show_midground_plants: true
foreground_plants: some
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

The Accessories section includes Light, Filter, CO₂, Heater, Air Pump, Powerhead, Wavemaker, UV Sterilizer, Protein Skimmer, and Chiller. Each can use a `switch` or `input_boolean`; Light also supports `light`, and all accessories support read-only `binary_sensor` entities. Per-accessory settings support `name`, `icon`, `show_icon`, `show_name`, `show_in_illustration`, `show_control`, and `view_only`. Icons, illustrations, controls, and names default to visible, and view-only defaults to false. Powerhead and Wavemaker also support `illustration_side` (`left` or `right`) and `illustration_size` (`small`, `medium`, or `large`); they default to left/large and right/large, respectively. Binary sensors are always read-only. Legacy `entities:` entries remain supported.

The title is shown by default; set `show_title: false` to hide the header. `controls_position` defaults to `auto`, which chooses the right side or bottom based on the card's current size and updates as the layout changes. Set it to `bottom` or `right` to pin the position; right-side controls use a compact layout. When the card is too small or there are too many controls to fit, an Accessories button opens a scrollable control dialog. Hiding accessory names lets more controls fit inline. Each switch-like control calls the selected entity domain's `turn_on` or `turn_off` service. The filter spray, tank lighting, and CO₂ bubbles reflect their current entity states. The visual editor groups settings into Card, Tank, Livestock, Aquascape, and Accessories sections. Regular fish counts can be set from 1 to 5 and shrimp counts from 1 to 3; both use random colors. Schooling fish counts can be set from 1 to 10 and share a selectable color and synchronized movement. Betta remains a single fish with a selectable color, while goldfish counts can be set from 1 to 5 with no color option. Substrate can be Gravel, Sand, Soil, or None with a selectable color. Hardscape can be Rocks, Coral, or None; Rocks and Coral support Few, Some, and Many, and Rocks have a selectable color. Background and midground plants can be shown independently, while foreground and carpet plants each support None, Few, Some, or Many. Plant layers use distinct shades of green. Older `show_substrate`, `show_sand`, `show_gravel`, `sand_color`, `gravel_color`, and `show_plants` settings remain recognized as fallbacks when their newer settings are not specified. Gravel, Rocks/Some, visible background and midground plants, and Some foreground plants are the defaults; carpet plants are off. Rectangle tanks and two regular fish are the defaults; shrimp, schooling fish, goldfish, and betta are off by default.

## Development

Requires Node.js.

```sh
npm install
npm run build
```