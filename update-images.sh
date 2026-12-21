#!/bin/sh
# Regenerates images.js from the images/ folder (titles come from file names). Needs Node.js.
cd "$(dirname "$0")" && node tools/generate-manifest.mjs "$@"
