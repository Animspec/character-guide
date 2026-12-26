# AnimSpec character field guide

[Open the guide](https://animspec.github.io/character-guide/) · [Download the drawing and runnable exercise](https://animspec.github.io/character-guide/pip-starter.zip) · [Read the plugin documentation](https://github.com/Animspec/puppet)

Design a pose, place bones on your own PNG, and explore three performances rendered with AnimSpec and the puppet plugin. The sketchbook runs in the browser and keeps selected files on the device.

This branch contains a static GitHub Pages site. For local testing, run `python3 -m http.server 8088` from this directory and open http://localhost:8088. The editable exercise lives in kit/. Its README covers rendering. Keep the ZIP and three example films in sync with the exercise.
Run `python3 package-exercises.py` from the repository root to rebuild both downloads with their licenses. Use `python3 package-exercises.py --check` to check the inventory and file contents. Test from a clean extraction before sharing.

## Licensing and reuse

The original code is licensed under [Apache 2.0](LICENSE). Guide text, exercises, the Pip, Ember, Clover and Lumi studies and the 20 Casting Call briefs and illustrations are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) to the extent the contributors hold the rights. Juno is preview only, including her thumbnail and film. AnimSpec logos and branding are reserved. See [Licensing & reuse](https://animspec.github.io/character-guide/licensing.html) for scope, exceptions and a credit example.

## Direct the look and the set

[Compare eleven takes on a station clock](https://animspec.github.io/character-guide/staging/).
Four decades have matching Pen recipes. The other seven are drawing exercises. The guide covers
[anime portraits and pose changes](https://animspec.github.io/character-guide/staging/#anime)
and a [three-layer background exercise](https://animspec.github.io/character-guide/staging/#backgrounds).
In the starter kit, run `npm start -- hello --station` to render Pip between the train and a suitcase.

## Casting Call

[Draw a character brief](https://animspec.github.io/character-guide/casting-call/) or [read the JSON](casting-call/briefs.json).
The 20 writing prompts cover 11 decades with an animal, human and object in each setting. Use Blind draw to compare two models with the same prompt, or recast a scene to change who drives the action. The page builds prompts locally. You decide where to paste them.

Each card has an AI-generated concept illustration made with OpenAI image generation for this guide. These stills illustrate the brief independently of the Pen renderer. Select a card image to open the gallery and use the arrow keys to browse the filtered results. Blind prompts omit the example image and text.

The WebP files in `casting-call/art/` each contain four panels. Match the stable ID in `deck.js` to its sheet number, corner (nw, ne, sw, se) and image description. Keep image data out of the JSON prompts.

Serve the guide over HTTP as described above. The deck reads `casting-call/briefs.json` directly. Keep a stable ID per example, match the role to the chosen cast member and use `null` for custom studies. To check an edit, try a random draw, a blind draw and all three recasts, then compare the downloaded JSON with the source.

## Explore the cast

[Watch Juno, Pip, Ember, Clover and Lumi](https://animspec.github.io/character-guide/#gallery). Juno is a rendered demonstration only. Her original concept and AI artwork were created in ChatGPT. Her source artwork and rig are private. [Download the three motion studies](https://animspec.github.io/character-guide/motion-studies.zip) or [read the exercise notes](studies/README.md).

[Pitch a character](https://github.com/Animspec/character-guide/issues/new?template=character.md) with a single gesture. Artists and developers can use the [contribution guide](CONTRIBUTING.md) and [character template](kit/CHARACTER.md).

[Copy an optional AI prompt](https://animspec.github.io/character-guide/#ai-prompt) to draft a proposal or check the project handoff. Only the checklist choices go into the prompt. No files are uploaded.

## AI reference and maintenance

The [AI guide](https://animspec.github.io/character-guide/llms.txt) is also available at [llm.txt](https://animspec.github.io/character-guide/llm.txt). Keep both files identical with `cp llms.txt llm.txt`. After editing a motion study, regenerate its film and poster, then rebuild both downloads as described above.
