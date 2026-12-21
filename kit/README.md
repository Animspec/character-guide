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

For your own character make a fresh copy. Use the [bone sketchbook](https://animspec.github.io/character-guide/#rig) to generate hello.json and place your PNG beside it as pip.png. Only hello.json will match the new artwork. Rebuild the other two specs if you want more moods. After intentionally editing pip.png, update the digest with npm start -- hello --update-art. Check joint placement whenever the crop changes.

The host uses AnimSpec 1.1.1, @animspec/puppet 0.1.0, @napi-rs/canvas 1.0.11, creative mode, a neutral signal and seed 27. It sizes the canvas to the image aspect ratio at 700 px high. Keep the glove away from the headset and the base still. One image cannot reveal hidden parts. See CHARACTER.md for a suggested handoff.
