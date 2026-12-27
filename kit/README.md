# Pip, a courier who spots a friend

Use Node.js 22+ and npm. Open a terminal in this folder and run the following.

```sh
npm install
npm start
npm start -- curious
npm start -- excited
```

The three variants share pip.png. The editable drawing is pip.svg. The six slots are spine, head, upper arm, forearm, hand and base. For a first edit change r4 in hello.json from a period of 1 to 2. Run npm start again. Each clip writes 120 PNGs at 30 fps, a four-second loop. The script compares frame 0 against a repeat and against frame 120. Use periods that divide four seconds evenly for a clean loop.

To make a movie, install FFmpeg with libx264 and run the following.

```sh
ffmpeg -framerate 30 -i frames/hello/%03d.png -c:v libx264 -pix_fmt yuv420p hello.mp4
```

## Add a background and foreground

The optional station exercise uses the same three moods. Compare the [layer study](https://animspec.github.io/character-guide/staging/#backgrounds) with the rendered loop.

```sh
npm start -- hello --station
ffmpeg -framerate 30 -i frames/hello-station/%03d.png -c:v libx264 -pix_fmt yuv420p station.mp4
```

The output folder also contains `scene.json`, the assembled input spec. To reuse it, load the PNG files from the kit by asset ID, register the same puppet plugin and use the frame settings in `render.mjs`. The original mood files stay unchanged.

1. **Behind** — `station.png` fills the 600 × 700 stage. The platform shadow matches Pip's feet. Move the shadow if the character changes position.
2. **Actor** — `pip.png` is the transparent 6:7 artwork. Only the middle layer bends.
3. **In front** — `luggage.png` is a transparent 600 × 700 overlay. Keep important gestures visible at every extreme.

The two scenery layers use `type: "image"`, `colour: "asset"` and `drive: "none"` so the background stays fixed. To change the scene, replace the two scenery PNGs in a working copy. The renderer recomputes their dimensions and digests each run. The editable sources are `station.svg` and `luggage.svg`. Export them at 600 × 700 after editing. Keep a copy of the matching PNGs with the spec.

## Change the actor

For your own character make a fresh copy. Use the [bone sketchbook](https://animspec.github.io/character-guide/#rig) to generate hello.json and place your PNG beside it as pip.png. Only hello.json will match the new artwork. Rebuild the other two specs if you want more moods. After intentionally editing pip.png, update the digest with npm start -- hello --update-art. Check joint placement whenever the crop changes.

The host uses AnimSpec 1.1.1, @animspec/puppet 0.1.0, @napi-rs/canvas 1.0.11, creative mode, a neutral signal and seed 27. It sizes the canvas to the image aspect ratio at 700 px high. Keep the glove away from the headset and the base still. One image cannot reveal hidden parts. See CHARACTER.md for a suggested handoff.

## Licensing and reuse

The Pip artwork, station scenery, example JSON and instructions are by AnimSpec under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). For adaptations, credit “[Pip by AnimSpec](https://github.com/Animspec/character-guide/tree/main/kit)”, link the license, retain any notices and say what changed. The renderer uses [Apache 2.0](../LICENSE). Both [content terms](../CC-BY-4.0.txt) and the software license are included at the archive root. Dependencies keep their own licenses. Juno is preview only and is excluded from this download.
