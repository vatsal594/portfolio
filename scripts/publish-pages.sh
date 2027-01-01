#!/usr/bin/env bash
# Publish only the public build of the tested, pushed main revision.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
git fetch origin main gh-pages
if [[ $(git branch --show-current) != main || $(git rev-parse HEAD) != "$(git rev-parse origin/main)" || -n $(git status --porcelain) ]]; then
  echo "Start with a clean main checkout matching origin/main." >&2
  exit 1
fi
previous=$(git rev-parse origin/gh-pages)
source=$(git rev-parse HEAD)
# Build in a fresh folder so stale or untracked files cannot enter the release.
stage=$(mktemp -d "$(git rev-parse --absolute-git-dir)/pages.XXXXXXXX")
trap 'rm -rf -- "$stage"' EXIT
git archive "$source" site build.mjs | tar -x -C "$stage"
(cd "$stage" && SITE_URL=https://vatsal594.github.io/portfolio/ node build.mjs)
touch "$stage/dist/.nojekyll"
export GIT_INDEX_FILE="$stage/index"
git --work-tree="$stage/dist" add -f --all
tree=$(git write-tree)
if [[ "$tree" == "$(git rev-parse "$previous^{tree}")" ]]; then
  echo 'Pages already has this build.'
  exit 0
fi
release=$(git commit-tree "$tree" -p "$previous" -m "Publish portfolio from main at $source")
git push origin "$release:refs/heads/gh-pages"
