# Aquarium Card

A Home Assistant Lovelace card for a planted aquarium. It includes an illustrated tank, a paintball-style CO₂ cylinder and hose routed to an in-tank diffuser, two animated fish that move lower when the light is off, and controls for Light, Filter, and CO₂ switches.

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
entities:
  light: switch.aquarium_light
  filter: switch.aquarium_filter
  co2: switch.aquarium_co2
```

The title is shown by default; set `show_title: false` to hide the header. Choose `bottom` or `right` for `controls_position`; right-side controls use a compact, side-by-side layout. In Sections dashboards, the card exposes standard grid resizing with a compact right-side default and adjustable width and height. Each control calls the matching Home Assistant `switch.turn_on` or `switch.turn_off` service. The filter spray, tank lighting, and CO₂ bubbles reflect their current entity states.

## Development

Requires Node.js.

```sh
npm install
npm run build
```