#!/bin/sh
# Builds public/Srinivasan_Arumugham_CV.pdf from the master CV (~/Documents/Resume),
# with the phone number removed. The resume repo itself is not changed.
# Run after editing resume.typ:  npm run cv
set -eu
RESUME="${RESUME:-$HOME/Documents/Resume}"
SITE="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp "$RESUME/resume.typ" "$TMP/"
cp -R "$RESUME/lib" "$RESUME/assets" "$TMP/"
CONTACT="$TMP/lib/contact.typ"
sed -i '' 's/^#let phone = .*/#let phone = ""/' "$CONTACT"
grep -q '^#let phone = ""' "$CONTACT" || { echo "could not blank phone in lib/contact.typ" >&2; exit 1; }
# The About Me section is still lorem ipsum in resume.typ; leave it out until it's written.
HIDE=""
grep -q 'lorem(' "$TMP/resume.typ" && HIDE="about"
typst compile "$TMP/resume.typ" "$SITE/public/Srinivasan_Arumugham_CV.pdf" --input hide="$HIDE" 2>"$TMP/log" || { cat "$TMP/log" >&2; exit 1; }
echo "built public/Srinivasan_Arumugham_CV.pdf"
