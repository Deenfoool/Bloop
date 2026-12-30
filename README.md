# Bloop

*A little life in the void.*

Bloop is a Wi-Fi-connected miniature digital aquarium named after its first fish. The web version runs on a static site; the physical version uses an ESP32 and a 3.5-inch SPI TFT display with a 45-degree Pepper's Ghost optical reflector.

## Targets

- Web: static HTML/CSS/JavaScript site, deployable through GitHub Pages.
- Hardware: ESP32 Basic Starter Kit with Wi-Fi; 3.5-inch 480×320 ILI9488 SPI TFT.
- Enclosure: 100 mm wide × 80 mm high × 60 mm deep (provisional).
- Optics: 1 mm transparent PET, semi-transparent reflective film, 45° reflector.
- Sync: static JSON configuration and assets downloaded over Wi-Fi; native on-device rendering (ESP32 does not run a desktop HTML browser).
- Offline: locally cached configuration and autonomous fish behavior.

## Development direction

1. Build a working browser aquarium with Bloop, feeding, motion, and persistent state.
2. Define a small versioned device JSON schema and a pixel/ASCII rendering specification shared with the firmware.
3. Add ESP32 firmware to draw directly to the TFT and sync configuration via HTTPS.
4. Test optical reflection and then finalize the enclosure around measured module dimensions.

GitHub Pages is intended to serve this repository from `https://deenfoool.github.io/Bloop/` once enabled in repository settings.

## Scope

The display is **not** an HTML browser. The static site serves the browser simulation and the device's data/configuration; the ESP32 renders its own scene.
