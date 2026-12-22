# Bring a character to the field guide

[Propose a character on GitHub](https://github.com/Animspec/character-guide/issues/new?template=character.md) with a sentence about an original character and a movement. No code, finished illustration or animation experience is required.

> A little lighthouse spots a boat in the fog. Its lamp dips twice while its stone base stays planted.

What makes the gesture theirs? A nervous lamp might hesitate between dips. A delighted one might overshoot, then settle. Try describing the same action with two different feelings. The five [gallery studies](https://animspec.github.io/character-guide/#gallery) are examples. Choose your own subject, style, timing and number of joints.

## Sharing work safely

GitHub issues and pull requests are public. Share only material you can post. Name the creator, collaborators, tools and sources, and state the permissions or license for each asset and any separate code. Say whether others can display, modify or redistribute it. If you can only share a rendered preview, mark it **preview only** and leave out the source files. Juno is an example of this distinction. A submission does not guarantee inclusion.

## Turning an idea into a working study

If you want to contribute files, link a pull request to your proposal. You can also ask for help with a particular step in the issue.

1. Start with a clear pose and one gesture. Draw a transparent PNG with space for movement and try the [bone sketchbook](https://animspec.github.io/character-guide/#rig). Keep the same crop after placing joints.
2. Give your character a separate folder, such as `characters/<name>/`. Copy the [character notes template](kit/CHARACTER.md) into it. Include the PNG, JSON, reproducible frame inputs or generator, a preview, credits and setup instructions. Include editable art only when its terms allow it.
3. Follow [Pip’s starter](kit/) or [the motion studies](studies/) for a runnable example. Specify engine and plugin versions, dimensions, seed, frame rate and duration. Explain one change a reader can make and what to watch for.
4. Test from a clean extraction. Validate the spec and image digest. Render the first frame twice and compare it with the endpoint for a loop. For our four-second, 30 fps examples, compare frames 0 and 120, then encode 0 through 119. Other lengths can work too.
5. Inspect the extremes and the loop transition. Mention visible distortions or poses that need another drawing. Remove local paths, credentials, dependency folders and intermediate frames before submitting.
