#!/bin/sh
# Rebuild the converter's wasm from the ZigZag checkout and copy it in.
#   ./build.sh [path to zigzag checkout]
# Needs Rust's wasm32-unknown-unknown target and wasm-bindgen-cli 0.2.130.
set -e
zigzag=${1:-/Users/mcpbackuplaptop/zigzag-logo-satin}
here=$(cd "$(dirname "$0")" && pwd)

(cd "$zigzag/wasm" && ./build.sh)

rm -rf "$here/pkg/editor"
mkdir -p "$here/pkg"
cp -R "$zigzag/wasm/pkg/editor" "$here/pkg/editor"

echo
echo "pkg/editor updated. Bump CACHE in sw.js before deploying."
