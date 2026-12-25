# AnimSpec character field guide

[Open the guide](https://animspec.github.io/character-guide/) · [Download the drawing and runnable exercise](https://animspec.github.io/character-guide/pip-starter.zip) · [Read the plugin documentation](https://github.com/Animspec/puppet)

Design a pose, place bones on your own PNG, and explore three performances rendered with AnimSpec and the puppet plugin. The sketchbook runs in the browser and keeps selected files on the device.

This branch contains a static GitHub Pages site. For local testing, run `python3 -m http.server 8088` from this directory and open http://localhost:8088. The editable exercise lives in kit/. Its README covers rendering. Keep the ZIP and three example films in sync with the exercise.
Rebuild the starter from the repository root with
`zip -X pip-starter.zip kit/*.{md,json,mjs,svg,png} -x kit/package-lock.json` in Bash.
Check the archive inventory and test from a clean extraction before sharing.

## Direct the look and the set

[Compare eleven takes on a station clock](https://animspec.github.io/character-guide/staging/).
Four decades have matching Pen recipes. The other seven are drawing exercises. The guide covers
[anime portraits and pose changes](https://animspec.github.io/character-guide/staging/#anime)
and a [three-layer background exercise](https://animspec.github.io/character-guide/staging/#backgrounds).
In the starter kit, run `npm start -- hello --station` to render Pip between the train and a suitcase.

## Explore the cast

[Watch Juno, Pip, Ember, Clover and Lumi](https://animspec.github.io/character-guide/#gallery). Juno is a rendered demonstration only. Her original concept and AI artwork were created in ChatGPT. Her source artwork and rig are private. [Download the three motion studies](https://animspec.github.io/character-guide/motion-studies.zip) or [read the exercise notes](studies/README.md).

[Pitch a character](https://github.com/Animspec/character-guide/issues/new?template=character.md) with a single gesture. Artists and developers can use the [contribution guide](CONTRIBUTING.md) and [character template](kit/CHARACTER.md).

[Copy an optional AI prompt](https://animspec.github.io/character-guide/#ai-prompt) to draft a proposal or check the project handoff. Only the checklist choices go into the prompt. No files are uploaded.

## AI reference and maintenance

The [AI guide](https://animspec.github.io/character-guide/llms.txt) is also available at [llm.txt](https://animspec.github.io/character-guide/llm.txt). Keep both files identical with `cp llms.txt llm.txt`. After editing a motion study, regenerate its film and poster, then rebuild the download with `zip -q motion-studies.zip studies/*.{svg,png,json,mjs,md}` in Bash from a clean tree.
