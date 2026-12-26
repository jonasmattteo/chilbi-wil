# Chilbi Wil

Webseite des Chilbivereins Wil ZH, gebaut mit [Astro](https://astro.build), veröffentlicht mit GitHub Pages.

## Lokal starten

    npm install
    npm run dev

## Jedes Jahr anpassen

Alles steht in `src/data/chilbi.ts`:

1. `naechsteChilbi`: neues Datum.
2. `programm`, `lageplan`, `bus`: Inhalte und `jahr` anpassen. Solange `jahr` älter ist als die nächste Chilbi, zeigt die Seite einen Hinweis «Programm … folgt».
3. `anmeldung`: neuer Formularlink und `jahr`. Erst dann erscheint der Knopf.
4. `verein.gv`: Datum der Generalversammlung.

Lageplan: Die Karte `public/karte.svg` ist aus OpenStreetMap-Daten gezeichnet und unbeschriftet (der Hinweis «© OpenStreetMap» muss stehen bleiben), die Punkte kommen aus `lageplan` in `src/data/chilbi.ts`. Solange der Flyer-Plan denselben Ausschnitt zeigt, genügt es, Namen und Koordinaten (Pixel auf dem Flyer-Plan) nachzuführen.

Die Seite besteht aus einer einzigen Seite mit Sprungpunkten (`#lageplan`, `#programm`, `#anfahrt`, `#verein`, `#links`, `#anmeldung`). Die früheren Adressen wie `/verein/` leiten dorthin weiter.

## Veröffentlichen

Jeder Push auf `main` baut und veröffentlicht die Seite (`.github/workflows/deploy.yml`).

Einmalig einrichten:

1. Im GitHub-Repository unter Settings → Pages → Source «GitHub Actions» wählen.
2. Für die eigene Domain dort unter «Custom domain» `chilbi-wil.ch` eintragen.
3. Beim Domain-Anbieter die DNS-Einträge auf GitHub Pages umstellen
   ([Anleitung](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)). Mail-Einträge (MX) nicht ändern.
4. «Enforce HTTPS» aktivieren, sobald das Zertifikat bereit ist.

Der Pfad (`/repo-name/` oder eigene Domain) wird beim Bauen automatisch erkannt. Nach dem Eintragen der Domain den Workflow einmal neu starten.
