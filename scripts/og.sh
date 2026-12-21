#!/bin/sh
# Makes the share pictures in public/og/ (1200×630) with headless Chrome.
# Run again if the wording or logo changes: sh scripts/og.sh
set -e
cd "$(dirname "$0")/.."
L="$(ls -d node_modules/.pnpm/@fontsource+lato@*/node_modules/@fontsource/lato | head -1)/files"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
make() { # file headline line
  cat > /tmp/keston-og.html <<HTML
<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Lato;font-weight:700;src:url(file://$PWD/$L/lato-latin-700-normal.woff2)}
@font-face{font-family:Lato;font-weight:400;src:url(file://$PWD/$L/lato-latin-400-normal.woff2)}
html,body{margin:0;width:1200px;height:630px;background:#14161a;color:#f5f5f5;font-family:Lato,sans-serif}
body{display:flex;flex-direction:column;justify-content:center;padding:0 96px;box-sizing:border-box;gap:28px}
.top{display:flex;align-items:center;gap:20px;font-size:34px;font-weight:700}
.top img{width:64px;height:64px;background:#fff;border-radius:14px;padding:8px;box-sizing:border-box}
h1{margin:0;text-wrap:balance;font-size:84px;line-height:1.05;letter-spacing:-1.5px;font-weight:700}
p{margin:0;font-size:34px;color:#f5f5f5a6}
</style></head><body><div class="top"><img src="file://$PWD/public/favicon.svg">The Keston Group</div><h1>$2</h1><p>$3</p></body></html>
HTML
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --screenshot="$PWD/public/og/$1" file:///tmp/keston-og.html >/dev/null 2>&1
  echo "made public/og/$1"
}
make home.png "Everything your organisation runs on. Connected." "Keston ID · Keston Admin · Keston Social"
make id.png "Keston ID: one login. Every app." "Single sign-on for UK businesses. Free to get started."
make admin.png "Keston Admin: easy admin, all in one place." "Change it once, and it updates everywhere."
make social.png "Keston Social: your organisation's social hub." "Chats, servers and a feed for your whole team."
