# 🐾 Djurgården & Rymdhagen

Ett spel av Abbe. Spela här: https://moonso.github.io/djurspelet/

## Filerna

| Fil | Vad den gör |
|-----|-------------|
| `index.html` | **Skelettet.** Rubriker, knappar och rutor som finns på sidan. |
| `style.css` | **Utseendet.** Färger, storlekar och animationer. |
| `game.js` | **Hjärnan.** Allt som händer: köpa djur, tjäna mynt, minispel, spara. |

Tänk på en människa: HTML är skelettet, CSS är kläderna och JavaScript är hjärnan.

## Att prova

- Ändra en färg i `style.css` (till exempel `#e8f5e9` på första raden) och ladda om sidan.
- Ändra `cost` eller `income` för ett djur högst upp i `game.js`.
- Lägg till ett eget djur i listan `farmAnimals` (och rita det som en SVG i `svgs`).

## Git på 5 kommandon

```bash
git status                 # vad har jag ändrat?
git diff                   # visa exakt vad som ändrats
git add game.js            # välj vilka ändringar som ska med
git commit -m "Nytt djur: giraff"   # spara ett steg, med en bra beskrivning
git log --oneline          # se alla sparade steg
```

Gör gärna en ny **gren** för varje större idé, så förstör man inte spelet som fungerar:

```bash
git switch -c nytt-djur    # skapa en gren och byt till den
git switch main            # gå tillbaka till spelet som fungerar
git merge nytt-djur        # lägg in idén när den är klar
git push                   # skicka upp, så uppdateras webbsidan
```

Taggarna `v16` och `v17` är versionerna från förr. `git diff v16 v17` visar vad som ändrades.
