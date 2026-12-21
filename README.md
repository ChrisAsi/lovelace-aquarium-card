# Aquarium Card

A Home Assistant Lovelace card for a planted aquarium. It includes a configurable square, rectangular, or bowl-shaped illustrated tank; optional animated fish and cherry shrimp; adjustable plants, rocks, and sand or gravel substrate; and controls for Light, Filter, and CO₂ switches.

## Install with HACS

Add this repository in HACS as a custom repository with the **Dashboard** category. Install Aquarium Card. If the resource is not added automatically, add it under **Settings > Dashboards > Resources**:

```yaml
url: /hacsfiles/aquarium-cards/aquarium-card.js
type: module
```

## Configure

Add **Planted Aquarium** from the dashboard card picker. Its visual editor lets you choose the three `switch` entities and set a card title. The equivalent YAML is:

```yaml
type: custom:planted-aquarium-card
name: Planted aquarium
show_title: true
controls_position: bottom
tank_shape: rectangle
show_fish: true
fish_count: 2
show_betta: false
betta_color: "#d24f62"
show_plants: true
show_sand: true
sand_color: "#d3bb88"
show_gravel: false
gravel_color: "#867761"
show_shrimp: false
shrimp_count: 1
entities:
  light: switch.aquarium_light
  filter: switch.aquarium_filter
  co2: switch.aquarium_co2
```

The title is shown by default; set `show_title: false` to hide the header. Choose `bottom` or `right` for `controls_position`; right-side controls use a compact, side-by-side layout. In Sections dashboards, the card exposes standard grid resizing with a compact right-side default and adjustable width and height. Each control calls the matching Home Assistant `switch.turn_on` or `switch.turn_off` service. The filter spray, tank lighting, and CO₂ bubbles reflect their current entity states. The visual editor groups settings into Card, Tank, Livestock, Aquascape, Substrate, and Switches sections. Fish counts can be set from 1 to 4, shrimp counts from 1 to 2, and both are assigned random colors when the card config loads. A separate betta can be enabled and given a custom color. Sand and gravel can each be enabled independently, including together, with separate colors. Existing `show_substrate`, `substrate_type`, and `substrate_color` settings are still recognized. Rectangle tanks, plants/rocks, two fish, and sand are the defaults; shrimp and betta are off by default.

## Development

Requires Node.js.

```sh
npm install
npm run build
```