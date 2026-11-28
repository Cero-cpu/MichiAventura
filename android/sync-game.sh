#!/usr/bin/env bash
# Copia el juego actualizado (generado por el editor) dentro del proyecto Android.
set -e
cd "$(dirname "$0")"
SRC="${1:-../game/michi-aventura.html}"
[ -f "$SRC" ] || { echo "No encuentro $SRC"; exit 1; }
cp "$SRC" app/src/main/assets/index.html
echo "Juego copiado a app/src/main/assets/index.html"
