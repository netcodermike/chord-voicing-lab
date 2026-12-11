# Chord Voicing Lab

Build and audition extended chords, inversions, and voice-leading between two harmonies.

**Language:** TypeScript · **License:** MIT · **Data:** Local by default

## What it does

- Eight chord qualities in all keys
- Independent inversions for both chords and a note-by-note voice motion diagram
- Sequence audition and JSON note export

## Requirements

Node.js 22+ and npm; Python 3 for the optional local HTTP server.

## Install, validate, and run

```sh
npm install --ignore-scripts
npm test
npm start
```

Open http://127.0.0.1:8080 in a modern browser. TypeScript source compiles to `dist/` when running `npm test` or `npm run build`. Start audio with an explicit button click.

## Usage and examples

See [docs/usage.md](docs/usage.md) for a walkthrough and [docs/architecture.md](docs/architecture.md) for implementation details. Tests are deterministic and do not require an exchange, paid API, external model, microphone, or private data.

## Boundaries

Close-position educational voicings; no automatic professional arrangement claims.

## Privacy

No analytics or accounts are built in. Local file tools process only the paths you supply. For model-server and weather apps, the interface and usage guide identify the destination and the data sent. Do not commit personal input files, model credentials, or generated recordings.

## Development

Run the validation commands above before submitting changes. GitHub Actions runs these checks on pushes and pull requests. See the workflow for the reproducible toolchain. A successful workflow verifies the tested paths; manual audio-device behavior is documented separately.

Extended inversions keep pitches in ascending order. If sizes differ, the diagram leaves extra notes unpaired and labels them as entries or releases in the ledger.
