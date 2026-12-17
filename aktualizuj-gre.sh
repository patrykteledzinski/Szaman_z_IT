#!/bin/sh
# Buduje Hulaj Brokuła (wersja itch) i kopiuje do gry/hulaj-brokul/ na stronie.
set -e
cd "$(dirname "$0")"
(cd ../hulaj-brokul && python3 zbuduj.py >/dev/null)
rm -rf gry/hulaj-brokul && mkdir -p gry/hulaj-brokul
cp -r ../hulaj-brokul/dist/itch/index.html ../hulaj-brokul/dist/itch/fonts gry/hulaj-brokul/
echo "Gra skopiowana do gry/hulaj-brokul/"
