HP67 App - GitHub Root Version

Diese Version ist bewusst einfach und direkt:
- alle Module in einer App
- Buchhaltung V3 direkt in app.js integriert
- kein Unterordner fuer Buchhaltung
- kein React, kein Vite, kein Build
- kein Service Worker und kein GitHub Actions Workflow

SO HOCHLADEN:
1. ZIP entpacken.
2. Auf GitHub dein Repository oeffnen.
3. ALLE alten Dateien im Repository loeschen.
4. Den INHALT dieses Ordners hochladen.
   Wichtig: index.html muss direkt im Hauptverzeichnis vom Repository liegen.
   Nicht den Ordner selbst hochladen.
   Nicht die ZIP-Datei selbst hochladen.
5. GitHub -> Settings -> Pages:
   Source: Deploy from branch
   Branch: main
   Folder: /root
6. Save druecken.

DANN TESTEN:
Deine URL muss ungefaehr so aussehen:
https://DEINNAME.github.io/DEIN-REPO/

Wenn es trotzdem noch alt aussieht:
Oeffne den Link einmal mit ?v=neu:
https://DEINNAME.github.io/DEIN-REPO/?v=neu

Auf iPhone/iPad:
Alte Homescreen-App loeschen und danach neu hinzufuegen.
