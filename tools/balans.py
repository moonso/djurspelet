#!/usr/bin/env python3
"""Hur snabbt går spelet? Simulerar en smart spelare som alltid köper det
djur som betalar tillbaka sig snabbast i varje hage, och skriver ut när hen når delmålen.

Kör:   python3 tools/balans.py
Läser priser och inkomster direkt från game.js, så ändrar du siffrorna där
och kör igen ser du hur takten ändras. En riktig spelare är oftast 2-3 gånger
långsammare än den här, som aldrig tvekar.
"""
import re
from pathlib import Path

GAME = Path(__file__).resolve().parent.parent / "game.js"
UPPLASNING = {"space": 1000, "aquarium": 15000}   # samma som unlockCost i game.js
PRISOKNING = 1.25                                  # priset x1,25 för varje köp

def las_lista(src, namn):
    block = src[src.index(f"const {namn} = ["):]
    block = block[:block.index("];")]
    return re.findall(r'id:"(\w+)",name:"[^"]+",cost:(\d+),income:(\d+)', block)

def las_djur():
    src = GAME.read_text(encoding="utf-8")
    hagar = {"farm": "farmAnimals", "space": "spaceAliens", "aquarium": "aquaticAnimals"}
    return {h: [(i, int(c), int(inc)) for i, c, inc in las_lista(src, n)] for h, n in hagar.items()}

def simulera(djur, timmar=40):
    """Tre var sin plånbok: mynt (gården), stjärntoken (rymden) och sand dollars
    (akvariet). Hagarna låses upp med mynt och ger då en startsumma i sin egen valuta."""
    uppl = {"farm": True, "space": False, "aquarium": False}
    plan = {h: 0.0 for h in djur}                    # pengar i hagens egen valuta
    inkomst = {h: 0.0 for h in djur}
    items = {h: [dict(id=i, cost=c, inc=inc) for i, c, inc in l] for h, l in djur.items()}
    t = 0
    delmal = {}
    def notera(namn):
        delmal.setdefault(namn, t)
    while t < timmar * 3600:
        for h, pris in UPPLASNING.items():
            if not uppl[h] and plan["farm"] >= pris:
                plan["farm"] -= pris; uppl[h] = True
                plan[h] += items[h][0]["cost"]       # startsumman
                notera("låser upp " + h)
        for h in djur:
            if not uppl[h]:
                continue
            bast = min(items[h], key=lambda x: x["cost"] / x["inc"])
            vantar_upplasning = h == "farm" and any(
                not uppl[k] and inkomst["farm"] > 0 and (p - plan["farm"]) / inkomst["farm"] < (bast["cost"] - plan["farm"]) / inkomst["farm"]
                for k, p in UPPLASNING.items())
            if plan[h] >= bast["cost"] and not vantar_upplasning:
                plan[h] -= bast["cost"]; inkomst[h] += bast["inc"]
                bast["cost"] = round(bast["cost"] * PRISOKNING)
                if bast["id"] in ("unicorn", "ufo", "bluewhale"):
                    notera("första " + bast["id"])
        if inkomst["farm"] == 0:                     # de första mynten klickar man ihop (1 per sekund)
            plan["farm"] += 1
        for h in djur:
            plan[h] += inkomst[h]
        t += 1
    return delmal

def tid(s):
    s = int(s)
    return (f"{s // 3600} h " if s >= 3600 else "") + (f"{s % 3600 // 60} min " if s >= 60 else "") + f"{s % 60} s"

if __name__ == "__main__":
    djur = las_djur()
    print("Återbetalningstid (pris / inkomst, i sekunder):")
    for h, l in djur.items():
        print(f"  {h:9}", ", ".join(f"{i} {c // inc} s" for i, c, inc in l))
    print("\nSmart spelare når:")
    for namn, t in sorted(simulera(djur).items(), key=lambda kv: kv[1]):
        print(f"  {namn:22} efter {tid(t)}")
