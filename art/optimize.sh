#!/bin/sh
# Run from the project root, passing in the transparent Blender render.
set -eu
convert "$1" -resize 1300x -channel A -blur 0x1 -level 5%,100% +channel -define webp:alpha-quality=86 -quality 82 site/images/studio.webp
convert "$1" -resize 800x -channel A -blur 0x0.7 -level 5%,100% +channel -define webp:alpha-quality=86 -quality 80 site/images/studio-small.webp
