"""Build or check the two licensed, standalone Character Field Guide downloads."""
import argparse
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent
EXERCISES = {
    "pip-starter.zip": ("kit", "CHARACTER.md curious.json excited.json hello.json "
                        "luggage.png luggage.svg pip.png pip.svg station.png station.svg"),
    "motion-studies.zip": ("studies", "clover.json clover.png clover.svg ember.json "
                           "ember.png ember.svg lumi.json lumi.png lumi.svg"),
}


def package(name, directory, assets, check):
    files = ["LICENSE", "CC-BY-4.0.txt"]
    files += [f"{directory}/{path}" for path in
              ["README.md", "package.json", "render.mjs", *assets.split()]]
    expected = {path: (ROOT / path).read_bytes() for path in files}
    if not check:
        with ZipFile(ROOT / name, "w") as archive:
            for path, data in expected.items():
                entry = ZipInfo(path)
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(ROOT / name) as archive:
        if sorted(archive.namelist()) != sorted(expected):
            raise ValueError(f"Unexpected files in {name}")
        for path, data in expected.items():
            if archive.read(path) != data:
                raise ValueError(f"Stale file in {name}: {path}")
    print(f"{name}: verified {len(files)} files")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verify without writing")
    args = parser.parse_args()
    for filename, (folder, examples) in EXERCISES.items():
        package(filename, folder, examples, args.check)
