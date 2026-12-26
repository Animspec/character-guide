# Ember, Clover and Lumi

Three original drawings and motion studies for the AnimSpec Character Field Guide, created with ChatGPT. Each study includes an editable SVG, a transparent 960 × 1120 PNG and its matching AnimSpec JSON. The three share one renderer. These examples do not include Juno’s source material.

Use Node.js 22+ and npm. In the extracted studies directory, run the following.

```sh
npm install
npm start -- ember
npm start -- clover
npm start -- lumi
```

Look in `frames/<name>/` for 120 frames at 600 × 700, 30 fps. The script checks the PNG dimensions and digest, validates the spec, checks for motion at frame 15, then compares frame 0 with a second render and with the four-second endpoint. Frame 120 is a test frame. Leave it out of the film to avoid a pause at the loop boundary.

## Change one thing at a time

- **Ember** has five bones in the order body, head, tail, tip and paws. The tail rotates ±5.5° and the tip adds ±7°. In render.mjs, change `wave(t - 0.15)` to `wave(t)`. See how the tip stops trailing the base. Keep the paws still and watch the right edge at full swing.
- **Clover** has four bones in the order pot, stem, flower and leaf. The stem leans ±7° and carries the flower and leaf with it. Set the flower’s `r2.out` to `[0, 0]` in clover.json to isolate the motion inherited from the stem. Excessive bending can distort the pot rim.
- **Lumi** uses just two bones, bell and skirt. In lumi.json, the bell stretches on a two-second cycle while the whole image floats on a four-second cycle. Set `swayAmount` to 0 and compare the five ribbons. They share one mesh, so moving just one ribbon would take a different rig.

Run the matching command again after each edit. To change the drawing, first save a copy. Edit its SVG and use `npm start -- ember --repaint` with the appropriate name. This overwrites the PNG and updates the digest in its JSON. Revisit the joints if the silhouette changes.

## Reproduce the preview

The renderer uses AnimSpec 1.1.1, @animspec/puppet 0.1.0, @napi-rs/canvas 1.0.11, creative mode and seed 27. Time is the frame index divided by 30. The two input bands for Ember are sine waves with a two-second period. The other characters use oscillators in their specs.

With FFmpeg and libx264 installed, substitute the desired name in both paths.

```sh
ffmpeg -framerate 30 -i frames/ember/%03d.png -c:v libx264 -pix_fmt yuv420p -crf 15 -movflags +faststart ember.mp4
```

[Watch all five examples](https://animspec.github.io/character-guide/#gallery) · [Contribute your own character](https://github.com/Animspec/character-guide/blob/main/CONTRIBUTING.md)

## Licensing and reuse

The drawings, example JSON and instructions are by AnimSpec under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). For adaptations, credit “[Ember, Clover and Lumi by AnimSpec](https://github.com/Animspec/character-guide/tree/main/studies)”, link the license, retain any notices and say what changed. The renderer uses [Apache 2.0](../LICENSE). Both [content terms](../CC-BY-4.0.txt) and the software license are included at the archive root. Dependencies keep their own licenses. Juno is preview only and is excluded from this download.
