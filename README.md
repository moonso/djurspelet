# 🐾 Djurgården & Rymdhagen

Ett spel av Abbe. Spela här: https://moonso.github.io/djurspelet/

## Filerna

| Fil | Vad den gör |
|-----|-------------|
| `index.html` | **Skelettet.** Rubriker, knappar och rutor som finns på sidan. |
| `style.css` | **Utseendet.** Färger, storlekar och animationer. |
| `game.js` | **Hjärnan.** Allt som händer: köpa djur, tjäna mynt, minispel, spara. |
| `topplista.js` | **Topplistan** på nätet. Avstängd tills man följt `TOPPLISTA.md`. |
| `avatar.js` | **Min figur** (menyn bakom knappen 🧍). Figuren går runt i hagarna och går dit man trycker på marken. och kläderna man kan köpa (listan `WEAR`). |
| `schack.js` | **Schacket.** Reglerna, roboten (`BOT_LEVELS`) vinsten (`chessReward`) och köpbara teman (`CHESS_THEMES`). |
| `manifest.webmanifest` | **Appens namn och ikon** när den ligger på hemskärmen. |
| `sw.js` | **Offline-hjälparen.** Sparar spelet i telefonen så att det startar utan internet. |
| `icons/` | Appikonen. `icon.svg` är ritningen, PNG-filerna är gjorda av den. |

Tänk på en människa: HTML är skelettet, CSS är kläderna och JavaScript är hjärnan.

## Spela som en app på mobilen

Öppna https://moonso.github.io/djurspelet/ på telefonen:
- **iPhone (Safari):** tryck på Dela-knappen, sedan **Lägg till på hemskärmen**.
- **Android (Chrome):** tryck på menyn ⋮, sedan **Installera app** eller **Lägg till på startskärmen**.

## Hagar och djur

Spelet har tre hagar: **bondgården**, **rymdhagen** och **akvariet**. Alla finns i listan `HABITATS` i `game.js`, med lista över djur, pris att låsa upp, hur mycket ett klick ger och hur djuren rör sig.

### Valutor

Varje hage har sin egen valuta (`CURRENCIES` i `game.js`): 💰 mynt på gården, ⭐ stjärntoken i rymden och 🐚 sand dollars i akvariet. Djuren i en hage kostar hagens valuta och ger den. Rymdhagen låses upp med mynt och akvariet med stjärntoken (`unlockCurrency`). Då får man en startsumma i hagens valuta (priset på det billigaste djuret) så att man kan köpa sitt första.

Jobben ligger i listan `JOBS`. Varje hage har fyra egna jobb, med egna bilder och texter, och de ger hagens valuta. Vill du ha ett nytt jobb lägger du till en rad där.

- Vill du lägga till ett djur? Lägg en rad i rätt lista (`farmAnimals`, `spaceAliens` eller `aquaticAnimals`) och rita det som en SVG i `svgs`.
- Vill du lägga till en ny hage? Lägg till en post i `HABITATS`, en sektion i `index.html` och färger i `style.css`. Titta på hur akvariet gjordes: `git log --oneline --grep akvarium`.

### När man ändrar spelet

Appen på telefonen sparar en egen kopia av spelet, så att den startar snabbt och funkar utan internet. När du har pushat en ny version dyker en orange knapp upp i appen: **🔄 Ny version finns – tryck här**. Tryck på den, så hämtas allt nytt och sidan laddas om. Gården sparas först.

Du behöver inte ändra något i `sw.js` för det. Den jämför själv filerna med det som ligger på nätet.

## Skötsel

Ibland blir ett djur 🍎 hungrigt, 🧼 smutsigt eller 💊 sjukt. Då ger det ingen inkomst förrän man har tryckt på det (och klarar ett minispel: fånga äpplet, tvätta bort fläckarna eller pricka det gröna med medicinen). Det går åt en mat, tvål eller medicin, som man köper under hagen med hagens valuta (priserna finns i `SUPPLY_PRICES`). Sjuka djur står stilla. Sjuka djur kan smitta andra i samma hage (`SPREAD_CHANCE`), upp till fem sjuka åt gången, så bota dem snabbt. Ett botat djur kan inte smittas på en minut. Annars kan högst tre djur per hage behöva hjälp samtidigt. Vill du ändra hur ofta det händer, ändra `NEED_CHANCE` i `game.js`.

## Dekorationer

Växter och inredning ligger i listan `DECORATIONS` i `game.js`. De köps med hagens valuta och ger ingen inkomst. Efter Köp trycker man i hagen där saken ska stå (man betalar först då), och med **✋ Flytta saker** kan man flytta det man redan har. Vill du ha en ny sak lägger du till en rad där, med en SVG-bild och en bredd (`w`).

## Hur snabbt ska det gå?

Ett djurs inkomst bestäms av hur lång tid det ska ta att tjäna in dess pris. Billiga djur betalar sig på några sekunder och dyra på flera minuter. Kör `python3 tools/balans.py` för att se hur lång tid en smart spelare behöver för att nå enhörningen, UFO:t och blåvalen (varje hage har sin egen plånbok i simuleringen). Ändra `income` i `game.js`, kör igen och se vad som händer.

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
