# Slå på topplistan

Topplistan behöver en databas på nätet. Det här gör en **vuxen** en gång (man måste vara 18 år för att ha ett Firebase-projekt). Gratisplanen "Spark" räcker och kräver inget betalkort.

1. Gå till https://console.firebase.google.com och skapa ett projekt. Google Analytics behövs inte.
2. **Build → Authentication → Get started → Sign-in method**: slå på **Anonymous**.
3. **Build → Firestore Database → Create database**: välj en plats i Europa och **production mode**.
4. Fliken **Rules**: ersätt allt med innehållet i `firestore.rules` och tryck **Publish**.
5. **Project settings** (kugghjulet): kopiera **Project ID** och **Web API Key**.
6. Klistra in dem i `TOPPLISTA_CONFIG` överst i `topplista.js`, committa och pusha.

Då syns knappen **🏆 Topplista** i spelet.

## Vad som sparas

Bara ett påhittat namn (till exempel "Glada Grisen 42"), antal mynt och antal gulddjur, och först när man själv trycker **Var med**. **Gå ur** tar bort raden. Alla på internet kan läsa listan.

## Fusk

Spelet körs i webbläsaren, så den som kan programmera kan skicka påhittade siffror. Tar någon över listan kan du radera rader i Firebase under **Firestore Database**.
