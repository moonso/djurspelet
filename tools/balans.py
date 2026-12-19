#!/usr/bin/env python3
"""Hur snabbt går spelet? Simulerar en smart spelare som alltid köper det
djur som betalar tillbaka sig snabbast, och skriver ut när hen når delmålen.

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
    uppl = {"farm": True, "space": False, "aquarium": False}
    items = [dict(h=h, id=i, cost=c, inc=inc) for h, l in djur.items() for i, c, inc in l]
    t = coins = income = 0.0
    delmal = {}
    def notera(namn):
        delmal.setdefault(namn, t)
    while t < timmar * 3600:
        for h, pris in UPPLASNING.items():
            if not uppl[h] and coins >= pris:
                coins -= pris; uppl[h] = True; notera("låser upp " + h)
        bast = min((x for x in items if uppl[x["h"]]), key=lambda x: x["cost"] / x["inc"])
        if income == 0:                       # de första mynten klickar man ihop (1 per sekund)
            if coins < bast["cost"]:
                coins += 1; t += 1; continue
            vantetid = 0
        else:
            vantetid = max(0, (bast["cost"] - coins) / income)
            nasta = [(p - coins) / income for h, p in UPPLASNING.items() if not uppl[h]]
            if nasta and min(nasta) < vantetid:   # en upplåsning hinner före
                w = max(0, min(nasta)); t += w; coins += income * w; continue
        t += vantetid; coins += income * vantetid - bast["cost"]
        income += bast["inc"]; bast["cost"] = round(bast["cost"] * PRISOKNING)
        if bast["id"] in ("unicorn", "ufo", "bluewhale"):
            notera("första " + bast["id"])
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
