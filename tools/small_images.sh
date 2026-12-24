#!/bin/sh
# Light copies of the photos (images/s) for phones. Run after adding or replacing a photo in images/.
one() { f=$(basename "$1"); m=$(sips -g pixelWidth -g pixelHeight "$1" | awk '/pixel/{if($2>m)m=$2}END{print m}'); [ "$m" -gt 720 ] && m=720
  sips -s format jpeg -s formatOptions 50 -Z "$m" "$1" --out "images/s/$f" >/dev/null; }
cd "$(dirname "$0")/.." && mkdir -p images/s
n=0; for i in images/*.jpg; do one "$i" & n=$((n+1)); [ $((n % 8)) = 0 ] && wait; done; wait
