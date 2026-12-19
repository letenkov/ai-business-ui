#!/bin/sh
# Run from the AI Business UI root. Only disposable frontend copies are built.
set -eu
mkdir -p test-results
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
build() {
  src="../$1"
  test "$(git -C "$src" rev-parse HEAD)" = "$2" || { echo "Recheck SHA for $1" >&2; exit 1; }
  mkdir "$work/$1"
  git -C "$src" archive --output="$work/source.tar" "$2" frontend
  tar -xf "$work/source.tar" -C "$work/$1"
  (cd "$work/$1/frontend" && npm ci --offline --ignore-scripts --no-fund --no-audit && npm run build)
}
build ai-revenue-recovery-starter 61794a692f067481de5bd22985a1027a4f96f7a2
build ai-decision-memory-starter 97c0c8e53d99f422e9ef96f6dc95240723200415
python3 docs/audit/gallery.py "$work/ai-revenue-recovery-starter/frontend/dist" "$work/ai-decision-memory-starter/frontend/dist"
