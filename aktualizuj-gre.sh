#!/bin/sh
# Buduje Hulaj Brokuła (wersja itch) i kopiuje do gry/hulaj-brokul/ na stronie.
set -e
cd "$(dirname "$0")"
(cd ../hulaj-brokul && python3 zbuduj.py >/dev/null)
rm -rf gry/hulaj-brokul && mkdir -p gry/hulaj-brokul
cp -r ../hulaj-brokul/dist/itch/index.html ../hulaj-brokul/dist/itch/fonts gry/hulaj-brokul/
echo "Gra skopiowana do gry/hulaj-brokul/"
# Statystyki GoatCounter w grze (liczy uruchomienia gry, tylko na szamanzit.pl)
python3 - <<'PY'
p='gry/hulaj-brokul/index.html'; s=open(p,encoding='utf8').read()
if 'goatcounter' not in s:
    snip=open('js/statystyki-snippet-gra.html',encoding='utf8').read()
    i=s.find('</head>'); s=s[:i]+snip+s[i:]; open(p,'w',encoding='utf8').write(s)
PY
