# Changelog

Alle nennenswerten Änderungen am Tubeum Maker. Format nach
[Keep a Changelog](https://keepachangelog.com/de/1.1.0/), Versionen nach
[Semantic Versioning](https://semver.org/lang/de/) – gemeinsam mit Tubeum.

## [0.40.3] – 2026-12-10

### Behoben
- Die Rückfrage beim Entfernen las sich so, als speichere „OK“ das Radio. Jetzt: „… wird
  geschlossen und seine Daten werden aus dem Maker entfernt. Willst du es wirklich schließen und
  löschen?“ – ebenso beim Entfernen mehrerer Radios.

## [0.40.2] – 2026-12-10

### Neu
- Menü **Radio ▾** → **Radio schließen**: kein Radio mehr offen (Rückfrage bei ungespeicherten
  Änderungen); bleibt auch beim nächsten Start zu, bis du oben eines wählst.
- **Radios verwalten …**: alle Radios im Maker mit Öffnen, Als .radio-Datei speichern (ohne
  Öffnen) und Entfernen – auch mehrere auf einmal und auch Radios, die sich nicht öffnen lassen.
  Der Dialog erklärt, wo die Radios liegen: im Speicher des Browsers, nicht als Dateien.
- Anleitung: Abschnitt „Wo liegen meine Radios?“.

### Geändert
- Der wirkungslose erste Eintrag „Radio“ in der aufgeklappten Menüliste ist weg.

## [0.39.1] – 2026-12-10

### Neu
- Der Maker meldet jetzt, wenn eine neue Version bereitliegt (oben in der Leiste: **Jetzt laden**
  oder ✕ für später). Geprüft wird beim Start, beim Zurückkehren ins Fenster und stündlich; vor
  dem Neuladen fragt er nach ungespeicherten Änderungen.

### Behoben
- Bisher wartete eine neue Version still, bis alle Maker-Fenster geschlossen waren – ein
  installierter Maker blieb so auf altem Stand und lehnte neuere Radios ab. Die Meldung bei zu
  neuen Radio-Dateien nennt jetzt den Weg: alle Maker-Fenster schließen und neu öffnen.

## [0.38.0] – 2026-12-09

### Neu
- Bei den Stellungen eines Wellenschalters stehen jetzt auch **TA** (Plattenspieler) und **TB**
  (Tonband) zur Auswahl (Formatstufe 18, braucht Tubeum 0.38.0).
- KI-Skill erweitert: Wellenschalter mit TA/TB, schräg gesehene Hebel (ein Bild je Stellung),
  Bandanzeige, selbst gerenderte Drehknöpfe (Überblendbilder je Riffelteilung, Markierungspunkt
  auf seiner Bahn, getrennt drehbarer Doppelknopf) und das magische Auge in der Schrägansicht.

## [0.37.2] – 2026-12-06

### Behoben
- Der Maker lässt sich jetzt richtig als App installieren (Chrome/Edge, Windows): eigenes
  Web-App-Manifest mit Maker-Icon und fester Adresse, startet auch ohne Netz. Bisher entstand nur
  eine Verknüpfung mit dem Tubeum-Icon, die nach einem Neustart nicht mehr auf die App zeigte.
  Eine alte Verknüpfung bitte einmal entfernen und den Maker neu installieren.

## [0.37.0] – 2026-12-06

Erste öffentliche Version.

### Neu
- Assistent „Neues Radio“ und „Assistent für ein bestehendes Radio“, mit Probehören
- Bearbeiten aller Teile eines Radios: Ansichten und Ebenen, leuchtende Skala, Zeiger, Skala
  eichen, magisches Auge, Tastenreihen mit Bildern gedrückter Tasten (aus Fotos, mit Ausrichten,
  Licht angleichen, Radierer), Knöpfe, Klangregelung, Klang, Ferritantenne
- Prüfung in Worten (Deutsch/Englisch), Entwürfe gehen nicht verloren, Notizen
- Speichern und Öffnen von `.radio`-Dateien; Radios mit Formatstufe bis 17 (brauchen Tubeum ab
  0.37.0)
- Bebilderte Anleitung (Deutsch/Englisch) und KI-Skill zum Herunterladen
- Einmalige, anonyme Zählung nach Zustimmung (GoatCounter)
