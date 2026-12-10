(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))t(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function i(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function t(e){if(e.ep)return;e.ep=!0;const r=i(e);fetch(e.href,r)}})();const w=`# Tubeum Maker – Anleitung\r
\r
Mit dem Tubeum Maker baust du aus Fotos deines Röhrenradios ein Radio für Tubeum. Danach\r
leuchtet die Skala, der Zeiger läuft, die Tasten rasten ein, das magische Auge zuckt und es\r
klingt wie das echte Gerät. Diese Anleitung führt Schritt für Schritt durch den Bau und dient\r
danach als Nachschlagewerk.\r
\r
Die Bilder zeigen das **OWF Groß-Super-Stereo 56**, das Vorführradio von Tubeum (ein\r
Fantasiegerät). Ein Klick auf ein Bild zeigt es groß.\r
\r
**Inhalt:**\r
- [Überblick](#ueberblick)\r
- [Fotos von deinem Radio machen](#fotos-von-deinem-radio-machen)\r
- [Das Fenster des Makers](#das-fenster-des-makers)\r
- [Ein neues Radio mit dem Assistenten](#ein-neues-radio-mit-dem-assistenten)\r
- [Bearbeiten – die Grundlagen](#bearbeiten-die-grundlagen)\r
- [Foto „ein“ ausrichten](#foto-ein-ausrichten)\r
- [Die Skala leuchten lassen](#die-skala-leuchten-lassen)\r
- [Der Zeiger](#der-zeiger)\r
- [Skala eichen](#skala-eichen)\r
- [Das magische Auge](#das-magische-auge)\r
- [Tastenreihe und Tasten](#tastenreihe-und-tasten)\r
- [Bilder gedrückter Tasten](#bilder-gedrueckter-tasten)\r
- [Weitere Bilder: Rückseite, Rückwand offen, Chassis](#weitere-bilder-rueckseite-rueckwand-offen-chassis)\r
- [Ausprobieren, Klang, Notizen](#ausprobieren-klang-notizen)\r
- [Prüfung](#pruefung)\r
- [Speichern und weitergeben](#speichern-und-weitergeben)\r
- [Mit einer KI arbeiten](#mit-einer-ki-arbeiten)\r
- [Folgt in einer späteren Fassung](#folgt-in-einer-spaeteren-fassung)\r
- [Was der Maker (noch) nicht kann](#was-der-maker-noch-nicht-kann)\r
- [Datenschutz](#datenschutz)\r
\r
## Überblick\r
\r
Ein Radio in Tubeum besteht aus Fotos und einer Beschreibung des Geräts (\`manifest.json\`).\r
Die Beschreibung legt fest, wo jeder Knopf sitzt, was er bewirkt, welches Bild wann leuchtet und\r
wie jedes Band klingt. Der Maker zeigt das Radio genau so, wie es in Tubeum aussieht und klingt,\r
und du stellst alles am Foto und in Formularen ein, ohne Programmierkenntnisse.\r
\r
Der Weg zum fertigen Radio:\r
1. **Fotos machen**: Das ist der wichtigste Schritt, gute Fotos sparen später viel Arbeit.\r
2. **Assistent**: Er fragt die Ausstattung ab und legt ein spielbares Radio an.\r
3. **Feinarbeit im Maker**: Skala leuchten lassen, Zeiger und Skala eichen, Tasten mit echten\r
   Bildern, magisches Auge, Klang.\r
4. **Als .radio-Datei speichern**: Diese Datei öffnet man in Tubeum und kann sie weitergeben.\r
\r
**Wo die Radios liegen:**\r
- Als **Web-App**: im Speicher deines Browsers. Speichern (Strg+S) sichert nur dort. Zum\r
  Sichern und Weitergeben immer **Radio → Als .radio-Datei speichern**.\r
- In der **Entwicklung** (\`npm.cmd run dev:editor\`, <http://localhost:5180>): im Ordner\r
  \`skins/<id>/\` des Projekts. Mit \`?browser\` an der Adresse arbeitet der Maker wie die Web-App,\r
  \`#<id>\` hinten an der Adresse öffnet gleich dieses Radio.\r
\r
## Fotos von deinem Radio machen\r
\r
Der Maker arbeitet mit dem, was auf den Fotos ist. Je sorgfältiger die Fotos, desto weniger\r
musst du später ausgleichen. Plane eine Stunde ein und mache alle Fotos in einem Durchgang, bei\r
gleichem Licht.\r
\r
### Vorbereitung: das Radio\r
\r
- **Reinigen**, so gut es geht: Staub auf Skalenglas, Knöpfen, Tasten und Stoffbespannung,\r
  Fingerabdrücke auf Lack und Chrom. Jedes Staubkorn und jeder Fleck ist später auf jedem Bild\r
  zu sehen – im Foto wegretuschieren ist viel mühsamer als vorher abwischen.\r
- **Blenden, Schieber und Klappen öffnen**: Alles, was vor beleuchteten Teilen liegt (z. B. eine\r
  Tonblende im Skalenfenster, Schieber, Abdeckungen, ein Klangregister-Fenster), so weit wie\r
  möglich öffnen, damit die Hinterleuchtung im Foto „ein“ voll wirken kann. Sollen diese Teile\r
  in Tubeum beweglich sein, zusätzlich ein Foto im **geschlossenen** Zustand aufnehmen (aus\r
  derselben Kameraposition).\r
- **Zeiger aus der Skala drehen**: Den Senderknopf möglichst so weit drehen, dass der Zeiger\r
  hinter dem Rand verschwindet und nicht über der sichtbaren Skala steht. Der Maker zeichnet\r
  den Zeiger selbst – ein echter Zeiger im Foto müsste sonst wegretuschiert werden. Geht das\r
  nicht, den Zeiger an eine Stelle ohne Zahlen und Striche stellen, z. B. ganz an den Rand.\r
\r
### Ausrüstung\r
\r
- **Stativ**: das wichtigste Hilfsmittel. Fotos „aus“, „ein“ und mit gedrückten Tasten\r
  müssen aus **genau derselben Kameraposition** kommen. Ohne Stativ geht es auch (der Maker\r
  kann ausrichten), aber jedes Ausrichten kostet Zeit und Genauigkeit.\r
- **Kamera oder Handy**: Ein aktuelles Handy reicht völlig. Selbstauslöser (2 s) oder\r
  Fernauslöser benutzen, damit das Antippen die Kamera nicht bewegt.\r
- **Licht**: Gleichmäßiges, weiches Licht von vorn, z. B. Tageslicht durchs Fenster ohne direkte\r
  Sonne oder zwei Lampen links und rechts. Kein Blitz – er macht Spiegelungen auf Glas und\r
  Lack.\r
- **Auf Spiegelungen achten**: Vor allem im **Skalenglas**, aber auch auf Lack- und\r
  Chromflächen stören helle Flecken, Fensterkreuze, Lampen oder der Fotograf selbst sehr – im\r
  Foto „ein“ sehen sie wie Licht aus. Vor dem Auslösen auf dem Bildschirm prüfen. Abhilfe:\r
  Lampen seitlich und etwas höher stellen, Fenster hinter der Kamera abdunkeln, dunkle\r
  Kleidung tragen, notfalls ein schwarzes Tuch oder einen Karton hinter der Kamera aufstellen.\r
  Ein Polfilter (gibt es auch zum Aufstecken fürs Handy) nimmt Spiegelungen auf Glas weg.\r
- **Ruhiger Hintergrund**: ein einfarbiges Tuch oder eine Wand. Das erleichtert später das\r
  Freistellen.\r
\r
### Kamera einrichten\r
\r
- Kamera **gerade vor das Radio**, in Höhe der Skalenmitte, das Objektiv parallel zur\r
  Vorderseite. Schräg von oben fotografiert wirkt das Radio in Tubeum verzerrt.\r
- Lieber etwas **Abstand** und leicht heranzoomen (z. B. 2× am Handy) als nah mit Weitwinkel –\r
  so bleiben die Kanten gerade.\r
- **Bildschärfe** auf die Skala. Der Fokus darf sich zwischen den Fotos nicht ändern:\r
  am Handy lange auf die Skala tippen (Fokus/Belichtung sperren).\r
- **Belichtung und Weißabgleich fest**, wenn die Kamera es kann. Sonst wird das Foto „ein“\r
  dunkler gerechnet, weil die Skala leuchtet.\r
- Das Radio soll das Bild gut füllen, mit etwas Rand rundherum. Höchste Auflösung wählen – der\r
  Maker verkleinert selbst auf höchstens 2400 Pixel.\r
\r
### Die Fotos der Vorderseite\r
\r
Alle diese Fotos **ohne die Kamera zu bewegen**:\r
\r
1. **Foto „aus“**: Radio ausgeschaltet, alle Tasten nicht gedrückt (soweit möglich), Knöpfe in\r
   Grundstellung, Blenden offen, Zeiger aus der sichtbaren Skala gedreht (siehe\r
   [Vorbereitung](#vorbereitung-das-radio)). Das ist das Hauptfoto.\r
2. **Foto „ein“**: Radio eingeschaltet, Skala leuchtet, magisches Auge glüht. Kurz warten, bis\r
   die Lampen voll leuchten. Zeiger, Blenden und Knöpfe dabei **nicht** verstellen – nur\r
   einschalten. Daraus wird die Leuchtebene.\r
3. **Blenden und Schieber geschlossen** (falls vorhanden): dasselbe Bild mit geschlossener\r
   Blende, ausgeschaltet.\r
4. **Fotos mit gedrückten Tasten**: je ein Foto, in dem eine Taste gedrückt ist (bei\r
   Tastenreihen, die sich gegenseitig auslösen, ergibt jede Stellung ein Foto). Daraus\r
   schneidet der Maker das Bild jeder gedrückten Taste aus. Reicht die Zeit nicht: Ein Foto mit\r
   einer gedrückten Taste genügt – der Maker kann es auf andere Tasten übertragen.\r
5. Wenn die AUS-Taste nicht einrastet: Die gedrückte UKW-Taste gespiegelt ergibt oft ein\r
   brauchbares Bild (siehe [Bilder gedrückter Tasten](#bilder-gedrueckter-tasten)).\r
\r
Tipp: Fotografiere die Tastenfotos ausgeschaltet, dann stört kein Skalenlicht. Wenn das Radio\r
beim Drücken einer Taste angeht, ist das auch in Ordnung – der Maker gleicht das Licht an.\r
\r
### Weitere Ansichten\r
\r
- **Seiten, Rückseite, oben, unten** und schräge Ansichten: In Tubeum erreicht man sie durch\r
  Wischen. Jede Ansicht ist ein eigenes Foto; mit Stativ in derselben Entfernung wie vorn,\r
  damit der Maßstab ähnlich ist.\r
- **Spezialansichten** wie „Rückwand geöffnet“, Chassis, Typenschild, Röhren: Sie öffnen sich\r
  in Tubeum durch Antippen einer Stelle (z. B. der Schrauben der Rückwand).\r
- Auch für diese Ansichten kann es ein Foto „ein“ geben (z. B. glühende Röhren bei offener\r
  Rückwand) – wieder aus derselben Kameraposition.\r
- Höchstens 20 Fotos je Radio, damit die .radio-Datei auf dem Handy schnell lädt.\r
\r
### Freistellen\r
\r
Das Hauptfoto jeder Ansicht soll **freigestellt** sein: das Radio auf durchsichtigem\r
Hintergrund, als PNG oder WebP. Das geht z. B. mit Photoroom (App oder Webseite) oder einem\r
Bildprogramm.\r
\r
Wichtig: Fotos „ein“ und Tastenfotos **nicht** freistellen und **nicht** zuschneiden – der\r
Maker braucht sie in voller Größe, genau wie aufgenommen. Das Foto „aus“ beim Freistellen\r
nicht verkleinern, drehen oder beschneiden; sonst passen die anderen Fotos nicht mehr ohne\r
Ausrichten.\r
\r
### Checkliste\r
\r
- Radio gereinigt, Blenden und Schieber offen, Zeiger aus der sichtbaren Skala gedreht.\r
- Stativ, Selbstauslöser, Fokus und Belichtung fest; keine Spiegelungen im Skalenglas und auf\r
  Lackflächen.\r
- Vorderseite aus · ein · Blenden geschlossen · je eine gedrückte Taste (gleiche\r
  Kameraposition).\r
- Seiten, Rückseite, oben/unten nach Wunsch; Rückwand offen, Chassis, Typenschild nach Wunsch.\r
- Außenmaße des Geräts in mm (Breite, Höhe, Tiefe) – für das Radioregal und den Klang.\r
- Was auf der Skala steht (Frequenzen bzw. Meter) – für das Eichen.\r
- Röhrenbestückung, besonders das magische Auge (z. B. EM80, EM34) – für Auge und Klang.\r
- Hauptfotos freistellen, alle anderen unverändert lassen.\r
\r
## Das Fenster des Makers\r
\r
![Beim ersten Start: Willkommen im Tubeum Maker](anleitung/willkommen.webp)\r
\r
Ohne Radio zeigt der Maker die Willkommensseite mit **Neues Radio …** und\r
**.radio-Datei öffnen …**. Ist ein Radio offen, sieht das Fenster so aus:\r
\r
![Das Fenster mit einem Radio: links der Aufbau, in der Mitte das Radio, rechts die Eigenschaften](anleitung/fenster-neu.webp)\r
\r
- **Oben**, von links:\r
  - Versionsnummer des Makers.\r
  - Menü **Radio ▾** (neu, Assistent, Kopie, öffnen, speichern, Bilder und Dateien, schließen,\r
    entfernen, Radios verwalten).\r
  - Auswahl des Radios.\r
  - **Bearbeiten / Bedienen**: Griffe am Foto oder Radio spielen.\r
  - **↶ ↷** Rückgängig und Wiederholen.\r
  - **Gesamtansicht** zeigt wieder das ganze Radio.\r
  - **Erklärungen** blendet die Kurzhilfe unter den Feldern ein oder aus.\r
  - Sprache, **Speichern** (zeigt „Speichern •“, solange etwas offen ist) und **?** für\r
    diese Anleitung.\r
- **Links: Aufbau des Radios**, ein Baum:\r
  - **Allgemein**: Name, Hersteller, Baujahr, Maße, Hintergrund.\r
  - **Ansichten**: Vorderseite, Rückseite usw. Die geöffnete Ansicht zeigt ihre **Ebenen**\r
    (Bilder), **Bedienelemente** (Knöpfe, Tasten, Schieber …) und **Anzeigen** (magisches\r
    Auge). Das **+** neben einer Gruppe legt etwas Neues an.\r
  - **Bänder**: LW, MW, KW, UKW mit Skala und Klang.\r
  - **Klang**: alles, was für das ganze Gerät gilt.\r
  - **Notizen**.\r
- **Mitte**: das Radio. Strg + Mausrad zoomt, Strg + Ziehen verschiebt den Ausschnitt.\r
- **Rechts: Eigenschaften** des gewählten Elements als Formular.\r
- **Unten**: Statuszeile (Lage des gewählten Elements) und die **Prüfung**.\r
\r
## Ein neues Radio mit dem Assistenten\r
\r
**Radio → Neues Radio …** öffnet den Assistenten. Er fragt in acht Schritten alles ab und legt\r
ein spielbares Radio an. Mit **← Zurück** kommst du jederzeit zurück, nichts geht verloren.\r
Schließen lässt sich der Assistent nur mit **Abbrechen**, damit keine Arbeit versehentlich\r
verloren geht.\r
\r
### 1. Angaben\r
\r
![Schritt 1: Angaben](anleitung/assistent-1-angaben.webp)\r
\r
- **Name des Radios** (Pflicht), **Hersteller**, **Baujahr**.\r
- **Außenmaße** in mm: Breite, Höhe, Tiefe. Tubeum stellt das Radio damit im Radioregal in\r
  echter Größe neben die anderen, und der Assistent schätzt daraus Gehäuse und Lautsprecher.\r
- **Für Tubeum gebaut von** (freiwillig): Autor und E-Mail. Die Adresse steht in der\r
  .radio-Datei – alle, die sie bekommen, sehen sie.\r
- **Weblink** (freiwillig), z. B. die Seite bei radiomuseum.org (nur https), mit Beschriftung.\r
\r
### 2. Fotos\r
\r
![Schritt 2: Fotos – Vorderseite mit Foto „ein“, Rückseite und Rückwand geöffnet](anleitung/assistent-2-fotos.webp)\r
\r
- **Vorderseite** (Pflicht): das freigestellte Foto „aus“. Seine Größe wird zur Größe der\r
  Ansicht.\r
- **Foto eingeschaltet** (freiwillig, gleiche Kameraposition): Daraus entsteht die\r
  Leuchtebene mit Maske – die Skala leuchtet, und der Zeiger läuft hinter der Bedruckung.\r
- Ist die Kamera zwischen den Fotos verrutscht: **Foto ausrichten …** (siehe\r
  [Foto „ein“ ausrichten](#foto-ein-ausrichten)). Danach steht „✓ ausgerichtet“ da.\r
- **+ Foto hinzufügen**: weitere Ansichten, höchstens 20 Fotos. Zu jedem Foto die\r
  **Ansicht** wählen:\r
  - **per Wischen erreichbar**: rechte/linke Seite, Rückseite, schräg vorne/hinten\r
    rechts/links, von oben/unten und schräg von oben/unten aus jeder Richtung. Jede Richtung\r
    gibt es einmal.\r
  - **nur über eine Tippfläche**: **Spezialansicht** mit eigenem Namen, z. B.\r
    „Rückwand geöffnet“, „Chassis“, „Typenschild“. Wo man tippt, um sie zu öffnen, fragt der\r
    Assistent beim Platzieren.\r
- **Anderes Foto wählen** tauscht ein Foto aus, **× entfernen** nimmt es heraus.\r
\r
### 3. Ausstattung\r
\r
![Schritt 3: Ausstattung](anleitung/assistent-3-ausstattung.webp)\r
\r
- **Empfänger**:\r
  - **Superhet**: fast alle Radios ab etwa 1935.\r
  - **Einkreiser mit Rückkopplung** (z. B. Volksempfänger): bekommt einen eigenen\r
    Rückkopplungsknopf – mehr Rückkopplung macht lauter und trennschärfer, zu viel pfeift.\r
  - **Kleinsuper mit ZF-Rückkopplung** (z. B. RFT Zaunkönig): Trimmer\r
    „Empfindlichkeit/Trennschärfe“, meist hinten, keine Schwundregelung.\r
- **Wellenbereiche**: LW, MW, KW, UKW. Bei Kurzwelle die **Anzahl der Kurzwellenbereiche**\r
  (1 bis 4, KW1 … KW4 mit üblichen Bereichen). Die Startwerte der Bereiche lassen sich danach\r
  unter **Bänder** ändern.\r
- **Wellenbereich wählen mit**: **Wellenschalter** (Drehknopf, auch seitlich) oder\r
  **Tastenreihe** – nur bei mehr als einem Bereich.\r
- **Einschalten**:\r
  - **im Lautstärkeregler** (Linksanschlag klickt);\r
  - **AUS-Taste** in der Tastenreihe – jede andere Taste schaltet ein;\r
  - **Ein/Aus-Taste, die nicht einrastet** (z. B. Saba Lindau);\r
  - **Wippe oder zwei Tasten EIN/AUS** (z. B. OE 333);\r
  - **eigener Kipp- oder Drehschalter**, auch hinten (z. B. VE 301 Wn).\r
  - Die Tasten-Arten gibt es nur mit Tastenreihe; wer sie wählt, bekommt auch die Wellenwahl\r
    über Tasten.\r
- **Senderwahl AM / UKW** (wenn AM und UKW da sind):\r
  - **ein Knopf für alle Bereiche**, mit **einem gemeinsamen Zeiger** oder **getrennten\r
    Zeigern** für AM und UKW;\r
  - **Doppelknopf** (zwei Knöpfe auf einer Achse) – vorne AM und hinten UKW oder umgekehrt;\r
  - **zwei getrennte Knöpfe** für AM und UKW. Bei Doppelknopf und zwei Knöpfen bekommt jeder\r
    Knopf seinen eigenen Zeiger.\r
- **drehbare Ferritantenne** (z. B. Ferroceptor, nur mit LW oder MW): Sender werden je nach\r
  Richtung leiser.\r
- **Magisches Auge**: kein Auge oder eine Röhre aus der Bibliothek, sortiert nach Bauform:\r
  **rund, von vorn** (6E5, AM2, EM1, EM4, EM11, EM34), **Fächer, von der Seite** (EM71, EM72,\r
  EM80, EM81, EM85) und **Balken, von der Seite** (EAM86, EM83, EM84, EM87, EM800, EMM801,\r
  EMM803).\r
\r
### 4. Klangregelung und Tastenreihe\r
\r
![Schritt 4: Klangregler und Tastenreihe Taste für Taste](anleitung/assistent-4-klangregelung.webp)\r
\r
- **Anzahl der Klangregler**: keine, 1 (Tonblende), 2 (Bass, Höhen), 3, 4 oder 5 Bänder.\r
  **Bauform**: Drehregler, Schieber oder Rändelräder.\r
- **Klangtasten bzw. Klangregister**: Normal, Sprache, Musik, Orchester, Jazz, Solo, Bass,\r
  Hell, Dunkel. Mit Tastenreihe werden es Tasten, sonst ein Drehschalter. Namen und Klang lassen\r
  sich danach unter **Klang → Klangregelung** ändern.\r
- **Tastenreihe** (wenn es eine gibt): **Anzahl der Tasten** (bis 20), dann von links nach\r
  rechts jede Taste belegen:\r
  - Einschalter, Wellenbereiche und Klangtasten ergeben sich aus der Ausstattung und bleiben\r
    immer in der Reihe. Wählt man eine davon an anderer Stelle, tauschen die beiden die Plätze.\r
  - **TA – Plattenspieler**, **TB – Tonband**: Tubeum spielt dort eigene Musikdateien als\r
    Schallplatte bzw. Band.\r
  - **freie Taste** mit eigenem Namen (z. B. FA, Nah, HA, Mono): Was sie bewirkt, stellst du\r
    danach unter **Klang → Wirkung freier Tasten** ein.\r
  - **Suchlauf vorwärts / rückwärts**.\r
  - **Lücke davor** beginnt einen neuen Block (geteilte Tastenreihe). Beim Platzieren klickt\r
    man jeden Block einzeln an. Im Beispiel sind es drei Blöcke: die Haupttasten, die zwei\r
    Suchlauftasten darunter und die runde Mono-Taste rechts oben.\r
\r
### 5. Klang\r
\r
![Schritt 5: Klang und Lautsprecher](anleitung/assistent-5-klang.webp)\r
\r
- **Gehäuse** klein / mittel / groß (aus den Außenmaßen geschätzt), **Material** Holz oder\r
  Bakelit/Pressstoff, **Wiedergabe** Mono oder Stereo.\r
- **Röhrenheizung**: Wechselstrom (ca. 25 s), Allstrom (ca. 40 s) oder Batterieröhren (sofort,\r
  kein Brummen). Die **Aufwärmzeit** in Sekunden ist damit vorbelegt.\r
- **Gleichrichtung** (bestimmt den Brummton: Einweg 50 Hz, Zweiweg 100 Hz) und **Brummen**\r
  (kaum, hörbar, deutlich).\r
- **Lautsprecher**: Anzahl vorn und seitlich, eigener Hochtöner, Form (rund/oval) und Größe\r
  des Hauptlautsprechers. Der Assistent schätzt die Größe; mit eigenem Wert holt\r
  **↺ Schätzung übernehmen** sie zurück. Die Leistung in Watt spielt keine Rolle.\r
\r
### 6. Platzieren\r
\r
![Schritt 6: Platzieren – der Assistent fragt nach jedem Bedienelement](anleitung/assistent-6-platzieren.webp)\r
\r
Der Assistent fragt nacheinander nach jedem Bedienelement: „Klicke auf: …“. Darunter steht,\r
**wozu** der Punkt dient.\r
\r
- Ggf. erst das Foto wählen (**auf welchem Foto?**), dann einmal hineinklicken. Ein weiterer\r
  Klick versetzt den Punkt. **Ungefähr genügt** – alles lässt sich danach am Foto\r
  verschieben.\r
- Jeden Punkt mit **übernehmen & weiter** oder **überspringen & weiter** abschließen.\r
  Übersprungenes wird trotzdem angelegt, an einer Standardstelle.\r
- Die Liste oben zeigt alle Punkte (✓ gesetzt, – übersprungen, • offen); ein Klick springt\r
  hin.\r
- Zoom mit **−/+** oder Strg + Mausrad, verschieben mit Strg + Ziehen.\r
- Typische Punkte: Mitte von Lautstärke- und Senderknopf, die linke obere Ecke der ersten und\r
  die rechte untere Ecke der letzten Taste je Tastenblock, Klangregler, Ferritantenne,\r
  magisches Auge, Anfang und Ende des Zeigerwegs auf der Skala und die Stelle, die eine\r
  Spezialansicht öffnet (z. B. eine Schraube der Rückwand auf der Rückseite).\r
\r
![Alle Punkte erledigt](anleitung/assistent-6-platzieren-fertig.webp)\r
\r
### 7. Probehören\r
\r
![Schritt 7: Probehören](anleitung/assistent-7-probehoeren.webp)\r
\r
Das Radio, so wie es angelegt würde. **▶ Probehören** schaltet ein und stimmt einen Sender ab,\r
**◀ ▶** wechselt den Sender. Knöpfe und Tasten der Vorschau funktionieren. Drei Schieber\r
stellen den Klang nach: **dunkler ↔ heller**, **weniger ↔ mehr Bass**, **sauber ↔ röhrig**.\r
**Vergleich: Originalton** schaltet zum unbearbeiteten Sender.\r
\r
### 8. Fertig\r
\r
![Schritt 8: Fertig – Radio anlegen](anleitung/assistent-8-fertig.webp)\r
\r
**Radio anlegen** legt das Radio an; es ist sofort spielbar. Die Liste zeigt, was als Nächstes\r
zu tun ist.\r
\r
### Den Assistenten später noch einmal benutzen\r
\r
**Radio → Assistent für dieses Radio …** öffnet den Assistenten mit den Werten des offenen\r
Radios. Übernommen wird nur, was du dort änderst: Was du inzwischen im Maker verschoben oder\r
eingestellt hast, bleibt erhalten. Auf der letzten Seite zeigt **„Das wird übernommen“** jede\r
Änderung; Tasten mit eigenem gedrückten Bild, deren Rahmen sich verschieben würden, werden rot\r
gewarnt. Auch das lässt sich mit Rückgängig zurücknehmen.\r
\r
## Bearbeiten – die Grundlagen\r
\r
![Ein Drehregler ist gewählt: Rahmen am Foto, rechts seine Eigenschaften](anleitung/bearbeiten-auswahl.webp)\r
\r
### Wählen, verschieben, Größe ändern\r
\r
1. Ein Element wählen: im Baum links anklicken **oder** direkt am Foto. Große Bilder in\r
   voller Fotogröße (das Foto selbst, Masken) wählt man im Baum.\r
2. **Verschieben**: im Rahmen ziehen. **Größe**: an den Griffen ziehen. Kreise (Knöpfe,\r
   magisches Auge) haben einen Griff für den Radius. Die echte Kante des Elements ist als\r
   kräftige blaue Linie zu sehen, der gelbe Rahmen mit Griffen liegt mit etwas Abstand außen.\r
3. **Feinarbeit**: Pfeiltasten verschieben um 1 Pixel, mit Umschalt um 10 Pixel.\r
4. **Esc** hebt die Auswahl auf.\r
\r
Die Statuszeile unten zeigt Lage und Größe in Pixeln des Fotos. **Zoom**: Strg + Mausrad,\r
**Ausschnitt verschieben**: Strg + Ziehen (der Mauszeiger wird zur Hand), **Gesamtansicht**\r
zeigt wieder alles.\r
\r
### Das Formular rechts\r
\r
- Ein Feld gilt beim Verlassen oder mit Enter.\r
- **Graue Werte** sind Standardwerte: Sie gelten, ohne in der Datei zu stehen. **×** neben\r
  einem Feld entfernt den Eintrag, dann gilt wieder der Standard.\r
- **Beschriftung DE / EN**: Das englische Feld zeigt grau die Übersetzung, die Tubeum selbst\r
  verwendet; nur bei Bedarf eintragen.\r
- **Auswahllisten** statt Tippen: Bänder, Ansichten, Klangregler, Funktionen. Felder, die bei\r
  der gewählten Funktion nichts bewirken, sind ausgeblendet.\r
- **Listen** (Bindungen, Klangregler, Schalterstellungen …): je Eintrag aufklappbar, rechts\r
  ↑ ↓ verschieben, ⧉ kopieren, × löschen; **+ Eintrag** übernimmt den letzten als Vorlage.\r
- **Kennlinien und Eichpunkte** sind kleine Tabellen mit **+ Zeile**.\r
- Mit **Erklärungen** (oben) steht unter jedem Feld eine Kurzhilfe; sonst zeigt sie der\r
  Hinweis am Feldnamen.\r
\r
### Anlegen, kopieren, löschen\r
\r
- **+** neben „Ebenen“, „Bedienelemente“, „Anzeigen“, „Ansichten“ oder „Bänder“ legt etwas\r
  Neues an. Bei Bedienelementen wählst du die Art (Drehregler, Schalter, Tastenreihe,\r
  Schieber, Rändelrad, Tippfläche), bei Anzeigen magisches Auge oder Glimmen. Das Neue liegt\r
  in der Mitte der Ansicht und ist gleich gewählt.\r
- Über dem Formular:\r
  - **Kopieren**: Kopie mit neuer Kennung, leicht versetzt.\r
  - **▲ / ▼**: Reihenfolge. Was weiter unten in der Liste steht, liegt im Bild darüber und wird\r
    bei Überlappung zuerst bedient (z. B. der innere Knopf eines Doppelknopfs).\r
  - **Löschen** (mit Rückfrage).\r
  - **Art ändern …**: z. B. Schieber → Drehregler. Lage, Beschriftung und Funktion bleiben.\r
\r
### Rückgängig, Speichern, Entwürfe\r
\r
- **Strg+Z / Strg+Y** (oder ↶ ↷): rückgängig und wiederholen, bis zu 200 Schritte. Jedes\r
  Ziehen, jede Eingabe und jedes neue Bild ist ein Schritt.\r
- **Strg+S** speichert. Auch ein Radio mit Fehlern wird gespeichert, damit du weiterarbeiten\r
  kannst – Tubeum lädt es dann aber nicht.\r
- **Nichts geht verloren**: Ungespeicherte Änderungen sichert der Maker laufend als Entwurf.\r
  Nach einem Absturz oder geschlossenen Tab fragt er beim nächsten Öffnen: **Entwurf\r
  wiederherstellen** oder **Entwurf verwerfen**.\r
- Beim Wechsel des Radios fragt der Maker nach ungespeicherten Änderungen: **Änderungen\r
  verwerfen**, **Speichern** oder **Zurück**.\r
- Ändert jemand anders die Datei, während du arbeitest (in der Entwicklung z. B. ein Skript),\r
  erscheint ein gelber Hinweis: **Neu laden** oder **Meine behalten**.\r
\r
## Foto „ein“ ausrichten\r
\r
Ohne Stativ verrutscht die Kamera zwischen den Fotos fast immer ein wenig. Dann liegen Foto\r
„ein“ (oder ein Tastenfoto) und Foto „aus“ nicht genau übereinander, und die Leuchtebene zeigt\r
helle Doppelkanten. **Foto ausrichten …** rechnet Verschiebung, Drehung, Größe und Perspektive\r
heraus. Der Knopf steht im Assistenten (Fotos), in der Leuchtebene, bei „Foto eingeschaltet“\r
und im Tastenbild-Dialog.\r
\r
![Der Dialog „Foto ausrichten“: links Foto aus, rechts Foto ein](anleitung/ausrichten-leer.webp)\r
\r
1. Dieselbe Stelle **abwechselnd** in beiden Fotos anklicken: erst links (aus), dann rechts\r
   (ein). Ab dem ersten Paar zeigen beide Fotos dieselbe Stelle, auch wenn das rechte nur ein\r
   Ausschnitt ist.\r
2. **Mindestens 4 Paare**, weit verteilt, an unverwechselbaren Stellen: Gehäuseecken,\r
   Knopfmitten, Buchstaben, Schrauben. **Nicht** auf Zierleisten, Stoffgitter, Skala oder\r
   magisches Auge – die wiederholen sich oder sehen eingeschaltet anders aus.\r
3. Der Maker gleicht jeden Punkt selbst fein ab. Ab 4 Paaren setzt er den rechten Punkt selbst\r
   – du klickst nur noch links. Höchstens 8 Paare.\r
\r
![Sechs Punktpaare, die Lupen zeigen das gewählte Paar](anleitung/ausrichten-punkte.webp)\r
\r
- Einen Punkt anklicken (weißer Ring) und ziehen oder mit den **Pfeiltasten** verschieben:\r
  1 Pixel, Umschalt 10, Strg 0,1. Die **Lupen** zeigen das gewählte Paar stark vergrößert; ein\r
  Klick in eine Lupe wählt diese Seite.\r
- **Rot** markierte Punkte weichen mehr als 2 Pixel ab: genauer setzen oder entfernen.\r
- Unten steht die **mittlere Abweichung** – unter 1 Pixel ist sehr gut.\r
- **letzten Punkt entfernen** / **alle Punkte entfernen**. Zoom mit dem Mausrad (beide Fotos\r
  gleich), **ganzes Foto** zeigt wieder alles.\r
\r
![Vorschau „Differenz“: fast schwarz, nur das Licht bleibt](anleitung/ausrichten-differenz.webp)\r
\r
Die Vorschau **Differenz zeigen** ist fast schwarz, wenn alles passt – nur was eingeschaltet\r
anders aussieht (Skala, Auge), bleibt hell. Helle Doppelkanten zeigen einen Versatz.\r
**Ausrichtung übernehmen** (ab 4 Paaren) – das Foto „ein“ hat danach die Größe des Fotos „aus“.\r
\r
## Die Skala leuchten lassen\r
\r
Hat der Assistent ein Foto „ein“ bekommen, legt er die Leuchtebene schon an. Für eine neue oder\r
bessere: im Baum bei **Ebenen** auf **+** → **Leuchtebene für die Skala …**.\r
\r
![Leuchtebene, Art „Ausschnitt“: ein Rahmen über Skala und Auge](anleitung/leuchtebene-ausschnitt.webp)\r
\r
### Die drei Arten\r
\r
- **Ausschnitt aus dem Foto „ein“** (empfohlen): Die beleuchtete Skala wird aus dem Foto „ein“\r
  ausgeschnitten und mit weichem Rand über das Foto „aus“ gelegt. Wirkt am echtesten. Braucht\r
  mindestens einen Rahmen.\r
- **Unterschied der Fotos**: Was eingeschaltet heller ist, wird zu Licht (Überblendung\r
  „screen“). Rahmen sind freiwillig; ohne Rahmen zählt das ganze Foto. Zusätzliche Regler:\r
  **Rauschschwelle** (kleine Unterschiede ignorieren), **Verstärkung**, **Weichzeichnen** und\r
  **nur warmes Licht** (filtert bläuliche Spiegelungen heraus).\r
- **Licht zeichnen**: ganz ohne Foto „ein“ – die helle Bedruckung des Fotos „aus“ leuchtet in\r
  einer Farbe mit Lichthof. Nichts kann verrutschen. Regler: **Lichtfarbe**, **Bedruckung ab\r
  Helligkeit**, **Übergang**, **Stärke**, **Lichthof** und **Lichthof-Größe**, **Schein des\r
  Glases**.\r
\r
![Art „Unterschied der Fotos“](anleitung/leuchtebene-unterschied.webp)\r
\r
![Art „Licht zeichnen“ – ohne Foto „ein“](anleitung/leuchtebene-zeichnen.webp)\r
\r
### So geht's\r
\r
1. **Foto ausgeschaltet** ist schon gewählt (das Foto dieser Ansicht).\r
2. **Foto eingeschaltet: vom Computer wählen**. Es wird nicht gespeichert, nur das Licht\r
   daraus. Bei verrutschter Kamera: **Foto ausrichten …**.\r
3. In der Vorschau einen **Rahmen über die Skala ziehen**. Weitere Rahmen für andere\r
   beleuchtete Teile (z. B. ein Klangfenster); ein Klick in einen Rahmen entfernt ihn. Mausrad\r
   zoomt, Strg + Ziehen verschiebt.\r
4. **Rand weich (px)**: wie sanft das Licht am Rahmen ausläuft.\r
5. **nur das Licht zeigen** zeigt in der Vorschau nur die Leuchtebene:\r
\r
![Nur das Licht](anleitung/leuchtebene-nur-licht.webp)\r
\r
6. **Nachführen** (bei Ausschnitt und Unterschied): Liegt das Licht noch nicht ganz genau,\r
   mit **verschieben waagerecht/senkrecht**, **Zoom** und **Drehung** nachhelfen – am besten\r
   mit „nur das Licht zeigen“ aus. Bei stärkerem Versatz lieber **Foto ausrichten …**.\r
7. **Zeiger hinter die Skala legen**: erzeugt eine Maske, und vorhandene Zeiger sind nur noch\r
   dort sichtbar, wo Licht durchscheint – wie beim echten Gerät hinter der bedruckten Scheibe.\r
8. **Anlegen**. Fehlt noch etwas, steht der Grund neben dem Knopf.\r
\r
### Prüfen\r
\r
Wähle die Leuchtebene im Baum und hake **Licht zeigen** an: Sie wird im Maker angezeigt wie\r
eingeschaltet (nur Anzeige, ändert nichts am Radio). Beim Eichen gibt es dafür\r
„Skalenlicht beim Eichen“.\r
\r
![Licht zeigen bei der gewählten Leuchtebene](anleitung/leuchtebene-licht-zeigen.webp)\r
\r
## Der Zeiger\r
\r
Der Assistent legt den Zeiger aus den beiden Skala-Punkten an. Weitere Zeiger: **Ebenen → + →\r
Zeiger …**.\r
\r
![Zeiger anlegen](anleitung/zeiger-dialog.webp)\r
\r
- **Bewegung**: senkrechter Zeiger, der waagerecht wandert; waagerechter Zeiger, der senkrecht\r
  wandert; oder drehender Zeiger (wie ein Uhrzeiger, mit **Winkel Anfang/Ende**).\r
- **Skala**: Bänder mit derselben Skala teilen sich die Zeigerstellung (z. B. „am“ und „fm“\r
  bei getrennten Zeigern).\r
- **Farbe**, **Dicke**, **Länge**, **Weg** in Pixeln.\r
- **Maske**: Mit der Leuchtmaske ist der Zeiger nur dort zu sehen, wo Licht durchscheint.\r
\r
![Gewählter Zeiger: Griffe an Anfang und Ende des Wegs, rechts die Farbe](anleitung/zeiger-auswahl.webp)\r
\r
Ist der Zeiger gewählt, zeigt das Foto seinen **Weg** mit den Anschlägen:\r
- **Ende ziehen** macht den Weg länger oder kürzer.\r
- **Anfang ziehen** verschiebt den Zeiger; das Ende bleibt stehen.\r
- Die Markierung folgt der aktuellen Zeigerstellung.\r
- **Farbe** (oben im Formular) wird sofort in die Zeigerdatei geschrieben; rückgängig machbar.\r
- **Flackern** in der Bindung lässt den Zeiger leicht zittern (1 = ± eine Zeigerbreite).\r
\r
## Skala eichen\r
\r
Eichen heißt: festlegen, welche Frequenz bei welcher Zeigerstellung auf der Skala steht. Erst\r
dann empfängt das Radio die Sender an der richtigen Stelle.\r
\r
![Skala eichen für UKW: vier Eichpunkte, Skalenlicht an](anleitung/eichen.webp)\r
\r
1. Links unter **Bänder** das Band anklicken. Das Band wird dabei am Radio eingestellt, oben\r
   rechts steht der Kasten **Skala eichen**.\r
2. **Skalenlicht beim Eichen** anhaken – die Skala ist dann gut lesbar, ohne das Radio\r
   einzuschalten.\r
3. Den **Zeiger** mit dem Schieber genau auf eine Zahl der Skala stellen: « ‹ und › » bewegen\r
   in kleinen Schritten (0,01 bzw. 0,001). Am Foto prüfen (zoomen!).\r
4. Bei **Auf der Skala steht** die aufgedruckte Frequenz eintragen (Komma geht), **Eichpunkt\r
   setzen** oder Enter.\r
5. Das für mehrere Zahlen über die ganze Skala wiederholen – je mehr Punkte, desto genauer.\r
   **◎** stellt den Zeiger auf einen vorhandenen Punkt, **×** löscht ihn.\r
\r
„Laut Eichung jetzt“ zeigt, welche Frequenz an der aktuellen Stellung herauskommt. Steht die\r
Skala in Metern (alte Geräte): kHz = 299 792 ÷ Meter. Die Eichpunkte lassen sich auch im\r
Formular als Tabelle **Eichung** bearbeiten.\r
\r
## Das magische Auge\r
\r
![Das magische Auge EMM803 ist gewählt](anleitung/auge.webp)\r
\r
Das Auge liegt unter **Anzeigen**. Beim Bearbeiten leuchtet es immer mit Vollausschlag, damit\r
man es sieht; im Modus **Bedienen** verhält es sich wie im Radio (leuchtet erst eingeschaltet und\r
warm, geht beim Abstimmen zu).\r
\r
- Rahmen ziehen bzw. am Griff die Größe ändern.\r
- **Röhre**: jede Röhre der Bibliothek. Runde Augen von vorn, Fächer und Balken von der Seite.\r
- **Drehung** in Grad, **Blickwinkel** in Grad (0–85, wenn man schräg auf den Schirm schaut),\r
  **Unschärfe** 0…1 (wenn die Röhre tief im Gehäuse sitzt).\r
- **Leuchtfarbe**: Grün (Leuchtschirm), Blaugrün (Leuchtband), Gelbgrün oder eigene Farbe.\r
- **Sichtfenster**: der Ausschnitt, durch den man das Auge sieht.\r
- **Leuchtwinkel NF-moduliert**: das Auge zuckt mit der Musik. EM83 kann zusätzlich die\r
  Stereo-Aussteuerung zeigen; EMM801 und EMM803 haben ihre Doppel- bzw. Stereoanzeige\r
  eingebaut.\r
\r
## Tastenreihe und Tasten\r
\r
![Die Tastenreihe ist gewählt](anleitung/tastenreihe.webp)\r
\r
Die Tastenreihe ist ein Bedienelement; ihre Tasten stehen im Baum eingerückt darunter.\r
\r
- **Tastenreihe wählen**: ganze Reihe verschieben (alle Tasten gehen mit), Art des Drückens\r
  (**rückt weiter** oder **sinkt ein**) und Weg in Pixeln.\r
- **+ Taste** fügt rechts eine Taste an. Bei einer Taste: **Taste kopieren**, **▲ ▼**,\r
  **Taste löschen**.\r
- **Taste wählen**: Rahmen genau auf die Taste ziehen (die blaue Linie ist die echte Kante),\r
  **Beschriftung** und **Funktion**:\r
  - **band**: Wellenbereich;\r
  - **source**: Quelle Radio, TA (Plattenspieler) oder TB (Tonband);\r
  - **power**: Ein/Aus bzw. AUS-Taste;\r
  - **toneRegister**: Klangregister;\r
  - **flag**: freie Taste, rastet ein und aus. Was sie bewirkt, steht unter **Klang → Wirkung\r
    freier Tasten**: Faktoren für Höhen (Tiefpass), Trennschärfe, Empfangsstärke und Rauschen,\r
    Ferritantenne an/aus, nur auf bestimmten Bändern, **Mono** (z. B. Nah/Fern, Antenne,\r
    Mono-Taste);\r
  - **seek**: Suchlauf vorwärts oder rückwärts – rastet nicht ein, der Zeiger fährt stumm zum\r
    nächsten gut empfangbaren Sender.\r
\r
## Bilder gedrückter Tasten\r
\r
Ohne eigenes Bild zeichnet Tubeum eine gedrückte Taste nach der Art der Tastenreihe (rückt /\r
sinkt). Echt sieht es mit einem **Bild der gedrückten Taste** aus dem Foto aus.\r
\r
![Die gewählte Taste TA: Feld „Foto gedrückt“ mit Bildauswahl und „Bild erstellen oder bearbeiten …“](anleitung/taste-eigenschaften.webp)\r
\r
Taste wählen, im Formular bei **Foto gedrückt**: die Auswahl zeigt das vorhandene Bild (oder\r
„ohne eigenes Bild“), **Bild erstellen oder bearbeiten …** öffnet den Dialog. Das Feld\r
**Bildbereich gedrückt (gelb)** gehört zum Bild und verschwindet mit ihm (× beim Bild).\r
\r
### Woher kommt das Bild?\r
\r
- **aus einem Foto ausschneiden**: Foto mit gedrückter Taste wählen (vom Computer oder ein\r
  schon ausgerichtetes Foto aus dem Radio, „gedrueckt-foto…“). Erst **Foto ausrichten …** –\r
  das ausgerichtete Foto wird für weitere Tasten im Radio-Ordner abgelegt (nicht im Export).\r
  Der Maker sucht den Unterschied zum Foto „aus“, der an der Taste hängt.\r
- **von einer anderen Taste übernehmen (Kopie)**: Das Bild einer fertigen Taste als eigene\r
  Kopie – unabhängig anpassbar. Ideal für gleich aussehende Tasten.\r
- **bisheriges Bild bearbeiten**: das vorhandene Bild der Taste weiter bearbeiten.\r
- **ohne eigenes Bild**: zurück zur gezeichneten Darstellung.\r
\r
![Ausschneiden aus dem Foto mit gedrückter TA-Taste](anleitung/tastenbild-foto.webp)\r
\r
### Die Vorschau\r
\r
- **Blau** = die Taste (Sensorfläche, hier wird gedrückt). **Gelb gestrichelt** = das Bild der\r
  gedrückten Taste.\r
- Gegriffen wird der Rahmen, dessen Kante man trifft: in der Fläche ziehen = verschieben, an\r
  Kanten und Ecken = Größe (Gelb streckt das Bild). Pfeiltasten auf den zuletzt gegriffenen\r
  Rahmen: 1 px, Umschalt 10, Strg = Größe.\r
- Mausrad zoomt, Strg + Ziehen verschiebt. **gedrückt zeigen** schaltet zum Vergleich um.\r
\r
### Ausschnitt und Licht\r
\r
- **Ausschnitt automatisch** mit **Empfindlichkeit** und **Suchbereich**; wer den gelben\r
  Rahmen von Hand zieht, bekommt ein Rechteck mit weichem Rand (**wieder automatisch** holt\r
  die Automatik zurück). **Weicher Rand** in Pixeln.\r
- **1. Licht automatisch angleichen**: Wurde das Tastenfoto bei anderem Licht aufgenommen,\r
  gleicht der Maker Helligkeit, Kontrast und Farbstich an das Foto „aus“ an. **Stärke** 0 = aus,\r
  1 = voll.\r
- **2. Feinkorrektur von Hand**: **Helligkeit**, **Kontrast**, **Sättigung**, **Farbe (kälter …\r
  wärmer)** – wirkt zusätzlich auf das Ergebnis von Schritt 1. **zurücksetzen**.\r
\r
![Kopie des TA-Bildes für LW, Werkzeug „Radieren“](anleitung/tastenbild-kopie.webp)\r
\r
### Radieren und Spiegeln\r
\r
- **Radieren**: über Reste der Nachbartaste malen – dort wird das Bild durchsichtig, das Foto\r
  „aus“ scheint durch. **Zurückmalen** holt zu viel Radiertes zurück. **Pinsel** 1–40.\r
- **↶ letzter Pinselzug** (oder Strg+Z im Dialog), **alles Radierte zurücknehmen**.\r
- **waagerecht spiegeln** (bei Kopie und bisherigem Bild): Eine AUS-Taste, die nicht\r
  einrastet, bekommt so z. B. das gespiegelte Bild der UKW-Taste am anderen Ende der Reihe.\r
\r
**Übernehmen** schreibt das Bild und setzt Bild, Bildbereich und Tastenrahmen. Alles lässt\r
sich rückgängig machen. Esc oder ✕ schließen den Dialog ohne Änderung.\r
\r
## Weitere Bilder: Rückseite, Rückwand offen, Chassis\r
\r
### Foto eingeschaltet für ein ganzes Bild\r
\r
![Foto eingeschaltet (ganzes Bild)](anleitung/foto-eingeschaltet.webp)\r
\r
**Ebenen → + → Foto eingeschaltet (ganzes Bild) …**: Ist das Radio an, zeigt Tubeum dieses\r
Foto statt des ausgeschalteten – z. B. die offene Rückwand mit glühenden Röhren. Foto aus\r
derselben Kameraposition (sonst **Foto ausrichten …**). **Foto eingeschaltet entfernen** nimmt\r
es wieder heraus. Für Bilder mit Zeiger oder magischem Auge (Vorderseite) besser die\r
Leuchtebene nehmen, sonst stehen Zeiger und Auge fest im Bild.\r
\r
### Verknüpfte Bilder: ins Radio hineinschauen\r
\r
![Verknüpftes Bild „Chassis“ auf der offenen Rückwand](anleitung/verknuepftes-bild.webp)\r
\r
Das Bild öffnen, von dem es weitergehen soll (z. B. „Rückwand geöffnet“), dann **Ansichten → +\r
→ Verknüpftes Bild an einer Stelle …**:\r
- **Name** (z. B. Chassis, Röhren, Typenschild), **Foto (ausgeschaltet)**, optional **Foto\r
  eingeschaltet**.\r
- **Stelle antippen**, die das Bild öffnet, dann **Bild verknüpfen**.\r
\r
Es entsteht ein neues Bild und auf dem aktuellen eine Tippfläche dorthin. Das neue Bild kann\r
selbst wieder verknüpfte Bilder bekommen, beliebig tief. In Tubeum geht es mit „←“ unten oder\r
der Zurück-Taste jeweils ein Bild zurück. Weitere Tippflächen: **Bedienelemente → + →\r
Tippfläche** mit Ziel-Auswahl. Auf der Vorderseite besser keine Verknüpfungen – dort sind die\r
Bedienelemente. **Leere Ansicht** legt eine Ansicht ohne Foto an.\r
\r
### Bilder und Dateien\r
\r
![Radio → Bilder und Dateien](anleitung/bilder-und-dateien.webp)\r
\r
**Radio → Bilder und Dateien …** zeigt alle Dateien des Radios mit Größe und ob sie verwendet\r
werden. **Bilder hinzufügen …** (PNG, WebP, JPEG, SVG – große Fotos werden auf 2400 Pixel\r
verkleinert und als WebP gespeichert); hinzugefügte Bilder schlägt das Formular bei „Bilddatei“\r
usw. vor. **🗑** löscht unbenutzte Dateien – verwendete erst im Formular austragen.\r
\r
## Ausprobieren, Klang, Notizen\r
\r
- **Bedienen** (oben): Das Radio spielt wie in Tubeum. Das erste Antippen schaltet den Ton\r
  frei. Gespielt wird die Startbelegung von Tubeum (öffentlich-rechtliche Sender), verteilt auf\r
  die Bänder des Radios.\r
- **Klang eines Bandes**: links unter **Bänder** das Band wählen, rechts z. B. Hochpass/Tiefpass\r
  (Bässe/Höhen), Rauschen, Pfeifen zwischen Sendern, Schwund (KW). Änderungen wirken nach einer\r
  kurzen Pause – ändern, hören, nachstellen.\r
- **Klang des Geräts** (Baum: **Klang**): Röhren, Lautsprecher, Brummen, Mono/Stereo,\r
  Ein-/Ausschaltzeiten für Ton und Licht, Knacken beim Umschalten, Klangregelung und die\r
  Wirkung freier Tasten.\r
\r
![Notizen](anleitung/notizen.webp)\r
\r
**Notizen** (unten im Baum): Messungen, Begründungen, offene Fragen. **Notizen speichern**\r
schreibt sofort. Sie reisen in der .radio-Datei mit; Tubeum zeigt sie nicht an.\r
\r
## Prüfung\r
\r
![Ein Fehler: „Winkel Ende“ fehlt – Feld, Baum und Prüfung sind rot markiert](anleitung/pruefung.webp)\r
\r
Unten steht **✓ Manifest gültig** oder eine Liste von Fehlern in Worten, z. B. „Lautstärke\r
(Drehregler) › Winkel Ende: fehlt“. Ein Klick springt zum Element; betroffene Felder und\r
Einträge im Baum sind rot markiert. Ein ungültiges Radio zeigt der Maker im letzten gültigen\r
Stand, bis der Fehler behoben ist.\r
\r
## Speichern und weitergeben\r
\r
Im Menü **Radio ▾**:\r
- **Als .radio-Datei speichern**: das Radio als eine Datei mit Beschreibung, allen\r
  verwendeten Bildern und den Notizen (ohne Senderlisten). Diese Datei öffnet man in Tubeum\r
  und gibt sie weiter. Ist das Radio noch fehlerhaft, fragt der Maker vorher.\r
- **.radio-Datei öffnen …**: ein Radio in den Maker holen. Gibt es die Kennung schon, bietet der\r
  Maker einen freien Namen an. Ältere Dateien werden beim Öffnen auf den aktuellen Stand\r
  gebracht; Dateien aus einem neueren Maker lehnt er mit Hinweis ab.\r
- **Kopie als neues Radio …**: alles übernehmen, unter neuem Namen weiterbauen – z. B. für ein\r
  Schwestermodell.\r
- **Radio schließen**: kein Radio mehr offen (bei ungespeicherten Änderungen fragt der Maker);\r
  auch beim nächsten Start bleibt es zu, bis du oben eines wählst.\r
- **Radio aus dem Maker entfernen …** (nur Web-App): vorher als .radio-Datei sichern.\r
- **Radios verwalten …**: alle Radios im Maker auf einen Blick – öffnen, als .radio-Datei\r
  speichern (ohne es zu öffnen) und entfernen, auch mehrere auf einmal (ankreuzen, dann\r
  **Ausgewählte entfernen**). So wirst du auch Radios los, die sich nicht öffnen lassen.\r
\r
### Wo liegen meine Radios?\r
\r
Die Web-App speichert ihre Radios **im Speicher des Browsers** – nicht als Dateien auf dem\r
Rechner, und getrennt je Browser. Öffnest du eine .radio-Datei, legt der Maker eine Kopie an; die\r
Datei selbst ändert er nie. Was du behalten oder weitergeben willst, speicherst du als\r
.radio-Datei. **Entfernen** löscht nur die Kopie im Maker. Auch das Löschen der Browserdaten für\r
die Seite des Makers entfernt alle Radios – vorher sichern.\r
\r
## Mit einer KI arbeiten\r
\r
Manches kann eine KI mit Bildbearbeitung (z. B. Claude) schneller und besser als die Arbeit von\r
Hand im Maker. Dafür gibt es den **KI-Skill „tubeum-radio“**: eine Sammlung von Anleitungen,\r
Feldbeschreibungen, einem Beispielradio und Python-Werkzeugen, die einer KI erklärt, wie\r
Tubeum-Radios aufgebaut sind.\r
\r
[KI-Skill herunterladen (tubeum-radio-skill.zip)](tubeum-radio-skill.zip) – auch im Menü\r
**Radio ▾ → KI-Skill herunterladen (ZIP)**. Der Skill passt zur Formatstufe dieses Makers; nach\r
einem Maker-Update am besten neu herunterladen.\r
\r
### Wofür die KI gut ist, wofür der Maker\r
\r
Gut für die KI:\r
- **Drehknöpfe modellieren** – Stirnfläche, Rändel, Kappe, Markierung nach Fotos, so dass sie\r
  sich in Tubeum drehen.\r
- **Fotos vorbereiten** – auf gleichen Maßstab bringen, schräge Fotos entzerren, Ein-Foto mit\r
  Drehung oder anderem Maßstab ausrichten, verkleinern.\r
- **Retusche** – einen fest im Foto stehenden Zeiger entfernen, Masken für schwierige Skalen,\r
  Leuchtebenen aus verrauschten Fotos.\r
- **Messen und Ausfüllen** – viele Koordinaten auf einmal, Recherche zum Gerät (Röhren,\r
  Baujahr, Bänder), ein Klang aus Röhren- und Lautsprecherdaten als Ausgangspunkt.\r
\r
Besser im Maker:\r
- Elemente **pixelgenau am Foto** schieben und prüfen, ob alles bedienbar ist.\r
- **Skala eichen** – Zeiger auf die Zahl, Frequenz eintragen.\r
- **Klang nach Gehör** und alles, was man sehen oder hören muss.\r
\r
**Freistellen** macht keiner von beiden gut: dafür Photoroom oder ein Bildprogramm.\r
\r
### Den Skill der KI geben\r
\r
- **Claude (claude.ai oder Desktop-App)**: In den Einstellungen bei den **Skills** die ZIP-Datei\r
  unverändert hochladen; die Code-Ausführung muss eingeschaltet sein. Danach erkennt Claude von\r
  selbst, wann der Skill gebraucht wird.\r
- **Claude Code**: Die ZIP entpacken und den Ordner \`tubeum-radio\` nach \`~/.claude/skills/\`\r
  legen.\r
- **Andere KIs**: Die ZIP-Datei in den Chat hochladen und schreiben: „Lies zuerst SKILL.md und\r
  halte dich daran.“ Die KI braucht Python mit Pillow und numpy (Code-Ausführung oder\r
  Datenanalyse einschalten).\r
\r
In der ZIP liegt eine Datei \`LIES-MICH.md\` mit denselben Hinweisen.\r
\r
Woher weiß die KI, was Tubeum kann? Der Skill enthält eine vollständige Liste aller Felder (aus\r
dem Format der App erzeugt), eine Liste der Grenzen der App und ein Prüfprogramm, das genauso\r
prüft wie der Maker. Kann die KI Node ausführen (Claude meist ja), findet sie ihre Fehler damit\r
selbst, bevor du die Datei öffnest.\r
\r
### Hin und zurück\r
\r
1. Im Maker das Radio so weit bauen, wie es bequem geht – oft genügt der Assistent – und\r
   **Radio ▾ → Als .radio-Datei speichern**.\r
2. Der KI die \`.radio\`-Datei, die nötigen Fotos und einen klaren Auftrag geben.\r
3. Das Ergebnis der KI mit **Radio ▾ → .radio-Datei öffnen …** in den Maker holen. Gibt es die\r
   Kennung schon, bietet der Maker einen freien Namen an – so bleiben altes und neues Radio\r
   nebeneinander, bis du dich entschieden hast.\r
4. Unten die [Prüfung](#pruefung) ansehen, ausprobieren, nachschieben.\r
5. Fehlermeldungen (gern als Screenshot) und Wünsche an die KI zurückgeben – zusammen mit der\r
   **zuletzt im Maker gespeicherten** \`.radio\`-Datei, damit deine Verschiebungen erhalten bleiben.\r
\r
Ein Beispiel-Auftrag:\r
\r
> Hier ist mein Radio „Grundig 2147“ als .radio-Datei aus dem Tubeum Maker und je ein Foto der\r
> beiden Drehknöpfe von vorn und von der Seite. Modelliere die Knöpfe (Lautstärke links,\r
> Senderwahl rechts) nach den Fotos, so dass sie sich in Tubeum drehen, und gib mir die\r
> geänderte .radio-Datei zurück. Frag nach, wenn etwas unklar ist.\r
\r
Je genauer der Auftrag, desto besser: welches Element, welche Fotos, was es bewirken soll. Lass\r
die KI immer die ganze \`.radio\`-Datei zurückgeben, nicht nur einzelne Bilder.\r
\r
## Folgt in einer späteren Fassung\r
\r
Diese Anleitung beschreibt den Stand bis zu den Tastenbildern. Ausführlich folgen noch:\r
- Drehregler und Doppelknöpfe (Lautstärke, Senderwahl, Ferritantenne mit Peilanzeige),\r
  gezeichnete Knöpfe und eigene Knopfbilder.\r
- Rändelräder und Schieber, Klangregler am Gerät, bewegte Marken und Blenden (z. B. ein\r
  Tonblenden-Fenster).\r
- Seiten- und Rückansichten im richtigen Maßstab.\r
\r
## Was der Maker (noch) nicht kann\r
\r
- **Freistellen** – dafür z. B. Photoroom oder ein Bildprogramm verwenden.\r
- **Zuschneiden, drehen, Perspektive geraderichten** eines einzelnen Fotos und mehrere Ansichten\r
  auf denselben Maßstab bringen.\r
- **Retusche** – etwa einen echten Zeiger oder Hebel aus dem Foto entfernen, Masken von Hand\r
  malen. Dafür ein Bildprogramm (GIMP, Photopea).\r
\r
Zuschneiden, Ausrichten, Retusche und Knöpfe erledigt auch eine KI mit dem Skill – siehe\r
[Mit einer KI arbeiten](#mit-einer-ki-arbeiten).\r
\r
## Datenschutz\r
\r
- **Deine Radios und Fotos bleiben auf deinem Gerät** – im Speicher des Browsers bzw. in den\r
  \`.radio\`-Dateien, die du speicherst. Der Maker lädt nichts davon irgendwohin hoch. Kein Konto,\r
  keine Werbung, kein Tracking.\r
- **Einmalige Zählung:** Beim ersten Start fragt der Maker, ob er **einmal** eine anonyme Meldung\r
  an GoatCounter schicken darf (Sprache, Betriebssystem, ungefähres Land – keine Cookies, kein\r
  Wiedererkennen). Ohne Zustimmung lässt er sich nicht nutzen; danach kommt keine weitere\r
  Meldung. Datenschutz bei [GoatCounter](https://www.goatcounter.com/help/privacy).\r
- Wer Browserdaten löscht, verliert auch die dort gespeicherten Radios – fertige Radios deshalb\r
  als \`.radio\`-Datei speichern.\r
`,z=`# Tubeum Maker – Guide\r
\r
The Maker shows a radio exactly as it looks and sounds in Tubeum and opens up the description\r
of the set (\`manifest.json\`): where each knob sits, which layer lights up when, how each band\r
sounds.\r
\r
**Note:** a detailed, illustrated guide (taking photos, wizard, aligning, light layer, pointer,\r
calibration, magic eye, keys and pressed-key images) is so far only available in German – switch\r
the language to Deutsch or open it as a separate page. This English guide is a short version.\r
\r
**Where radios are kept:**\r
- As a **web app** (built): in your browser’s storage. Radios come in as a **.radio file**\r
  (Radio → Open .radio file) and go out as a .radio file (Radio → Save as .radio file). Save\r
  (Ctrl+S) only stores in the browser – to share or back up, always save as a .radio file.\r
- In **development** (\`npm.cmd run dev:editor\`, <http://localhost:5180>): in the repo folder\r
  \`skins/<id>/\`. With \`?browser\` in the address the Maker behaves like the web app.\r
  \`#capella663\` at the end of the address jumps straight to that radio.\r
\r
## Radio: new, open, save, images\r
\r
The **Radio ▾** menu at the top left:\r
- **New radio …**: a wizard in seven steps:\r
  1. **Details**: name, manufacturer, year, outer dimensions in mm; optionally author, e-mail (stored in the .radio file, visible to\r
     everyone) and a web link, e.g. to the page at radiomuseum.org (https only).\r
  2. **Photos**: only the front is required, cut out (PNG or WebP with a transparent\r
     background, e.g. with Photoroom). Optionally back, sides, top/bottom, back panel open and\r
     further views with their own name (e.g. chassis) – at most 20. For each view optionally a\r
     photo **switched on** from the same camera position: it yields light layer and mask, the\r
     dial lights up and the pointer runs behind it.\r
  3. **Equipment**: superhet, regenerative receiver or small superhet with IF regeneration\r
     (e.g. RFT Zaunkönig: trimmer “sensitivity/selectivity” at the back), bands (also several short-wave bands\r
     SW1–SW4), band selection (switch or key row; skipped with a single band), **switching on** (in the volume knob, OFF key, non-latching on/off key, ON/OFF\r
     rocker, own toggle/rotary switch), with AM and FM the **tuning** (one knob, dual knob, two\r
     knobs) and shared or separate **pointers**, rotatable **ferrite antenna**, magic eye.\r
  4. **Tone control**: number of controls (0–5) and their form (rotary, slider, thumb wheel),\r
     tone keys or registers.\r
  5. **Sound**: cabinet size, material, mono/stereo, tube heating with a pre-filled warm-up\r
     time, hum. **Speakers**: number at the front/sides, tweeter, shape (round or oval) and size\r
     of the main speaker – the wizard estimates it from cabinet, outer size and count and fills\r
     it in for you to confirm; “↺ Use estimate” resets your own value. **Advanced**: rectifier.\r
  6. **Place**: the wizard asks for each control in turn – first pick the photo (e.g. the back\r
     for the VE's power switch), then click into it once. Roughly is enough. Finally (can be\r
     skipped): where to tap to open the open back or further pictures.\r
  7. **Listen**: the radio as it would be created – “▶ Listen” switches on and tunes a station;\r
     knobs and keys work. Three sliders adjust (darker ↔ brighter, bass, clean ↔ tube-like),\r
     “Compare: original sound” switches to the unprocessed station.\r
  8. **Create**: the radio plays right away. Then drag knobs into place, calibrate the dial\r
     for each band, adjust the sound by ear.\r
- **Copy as new radio …**: take everything over and continue under a new name.\r
- **Open .radio file …** / **Save as .radio file**: exchange radios, back up, open in Tubeum.\r
- **Images and files …**: add images (light layer, knob, back …) and delete unused ones. Added\r
  images are suggested in “Image file”, “Image” etc.\r
- **Close radio**: no radio open any more (asks about unsaved changes); it stays closed on the\r
  next start until you pick one at the top.\r
- **Remove radio from the Maker …** (web app only).\r
- **Manage radios …**: all radios in the Maker at a glance – open, save as .radio file (without\r
  opening it) and remove, also several at once. This also gets rid of radios that cannot be opened.\r
\r
**Where are my radios?** The web app keeps its radios **in the browser’s storage** – not as files\r
on your computer, and separately for each browser. Opening a .radio file makes a copy; the file\r
itself is never changed. Save what you want to keep or share as a .radio file. Removing only\r
deletes the copy in the Maker; clearing the browser data for the Maker’s site removes all radios.\r
\r
\r
## The window\r
\r
- **Top**: the radio selection, next to it **Edit / Play**, undo ↶ and redo ↷, “Fit to view”,\r
  **Explanations** (short help below the fields), the language, then **Save** and **?** (this guide).\r
- **Left: structure of the radio.** It is a tree:\r
  - **General**: name, manufacturer, year, dimensions, background colour …\r
  - **Views**: the front and further sides, e.g. back or back panel removed.\r
    Each view contains its **layers** (images), **controls** (knobs, keys, sliders …)\r
    and **indicators** (e.g. magic eyes).\r
  - **Bands**: LW, MW, SW, FM with dial and sound.\r
  - **Sound**: everything that applies to the whole set, e.g. tubes, speaker, hum,\r
    tone controls and power on/off.\r
- **Centre**: the radio itself. Ctrl + mouse wheel zooms, “Fit to view” shows everything again.\r
- **Right: properties** of the selected element, as a form. Each field shows its name and a\r
  short explanation; the technical name (as in the file) appears when you hover over the field name.\r
- **Bottom: check.** “✓ Manifest valid” or a list of errors. Clicking an error jumps to the\r
  affected place.\r
\r
## Edit: move and adjust things\r
\r
1. Select an element: click it in the tree on the left **or** directly on the photo.\r
   It gets a frame with handles.\r
2. **Move**: drag inside the frame. **Resize**: drag the handles.\r
   Circles (rotary knobs, magic eyes) have a handle for the radius.\r
3. **Fine adjustment**: arrow keys move by 1 pixel, with Shift by 10 pixels.\r
4. **Enter exact numbers**: in the form on the right. A field applies when you leave it or press Enter.\r
   - **Grey values** are defaults. They apply without being in the file.\r
   - **×** next to a field removes the entry, then the default applies again.\r
   - **Lists** (tone controls, tone registers, speaker EQ, switch positions, hotspots, links,\r
     bindings …) show a collapsible form per entry. On the right of each entry: ↑ ↓ move,\r
     ⧉ duplicate, × delete; below **+ Entry** (takes the last one as a template; new tone\r
     controls and EQ points get a free frequency in the largest gap).\r
   - **Curves** and calibration points are small tables (input/output or position/frequency)\r
     with **+ Row**, the hum **harmonics** single number fields.\r
   - **Free key effects** (Sound): one entry per key – pick the key from the list (all keys with\r
     function “flag”), below it the factors.\r
5. **Esc** clears the selection.\r
\r
The status line at the bottom shows position and size of the selected element in photo pixels.\r
\r
## Create, duplicate, delete elements\r
\r
- **Add**: in the tree, the **+** next to “Views”, “Layers”, “Controls”, “Indicators” or\r
  “Bands”. For controls and indicators you choose the type (rotary, switch, key row, slider,\r
  thumbwheel, hotspot, magic eye …). The new element sits in the centre of the view and is\r
  selected right away – drag it into place, adjust it on the right.\r
- Above the form of the selected element:\r
  - **Duplicate**: copy with a new ID, slightly offset (e.g. five identical tone controls).\r
  - **Delete** (with confirmation; Ctrl+Z brings it back).\r
  - **Change type**: e.g. slider → rotary. Position, label and function are kept, the rest\r
    gets default values of the new type.\r
  - For a key row: **+ Key** appends a key on the right.\r
- New layers and views need an image file: add it under **Radio → Images and files** first,\r
  then pick it in the “Image file” field.\r
\r
## Notes\r
\r
- Stations are not part of a radio: Tubeum keeps one station list for all radios. In the Maker,\r
  **Play** uses Tubeum’s default stations, spread over the bands of the radio.\r
- **Notes**: measurements, reasons, open questions (\`NOTES.md\`) – they travel in the .radio\r
  file, Tubeum does not show them.\r
\r
## Check\r
\r
At the bottom you see in words what is still wrong with the radio: “Volume (Rotary) › End\r
angle: missing”. A click jumps to the element. The technical path is shown small behind it.\r
\r
## Play: try it out and listen\r
\r
With **Play** the radio works as in the app. The first tap enables sound.\r
The stations come from Tubeum’s default station list.\r
\r
Changes to bands and sound take effect after a short pause. The typical workflow is:\r
change a value (e.g. a band’s “High cut” or the hum), listen, readjust.\r
\r
## Save, undo, working with Claude\r
\r
- **Ctrl+S** saves. The button shows “Save •” while something is unsaved.\r
- **Nothing gets lost:** the Maker keeps unsaved changes as a draft in the browser. If it is\r
  reloaded (tab closed, crash, development server reloads), it asks the next time you open the\r
  radio whether to restore them.\r
- **Ctrl+Z / Ctrl+Y**: undo / redo.\r
- An **invalid** manifest is saved too, so you can keep working. Tubeum will not load it,\r
  though. Before a commit, \`npm.cmd test\` checks all radios.\r
- **If Claude (or a script) changes the file** while the Maker is open, it reloads it.\r
  If you have unsaved changes yourself, a yellow notice appears:\r
  - **Reload** discards your changes and takes the file.\r
  - **Keep mine**: your next save overwrites the file.\r
- Saving always uses the same layout. \`git diff\` therefore only shows values that really\r
  changed. If you edit the file by hand, \`npm.cmd run format:manifest -- <id>\` tidies it up.\r
- **Why** something is set the way it is (measurements, comparison with the real set) is\r
  written in \`skins/<id>/NOTES.md\`.\r
\r
## Working with an AI\r
\r
Some jobs an AI with image tools (e.g. Claude) does faster and better than you by hand in the\r
Maker: modelling knobs, preparing and aligning photos, retouching a fixed pointer out of the\r
photo, masks and light layers for difficult scales. The **AI skill “tubeum-radio”** explains\r
Tubeum radios to an AI: [Download the AI skill (tubeum-radio-skill.zip)](tubeum-radio-skill.zip),\r
also in **Radio ▾ → Download AI skill (ZIP)**.\r
\r
- **Claude**: upload the ZIP unchanged under Settings → Skills (code execution on).\r
- **Claude Code**: unpack it and put the folder \`tubeum-radio\` into \`~/.claude/skills/\`.\r
- **Other AIs**: upload the ZIP and say “Read SKILL.md first and follow it.” Python with Pillow\r
  and numpy is needed.\r
\r
Round trip: **Radio ▾ → Save as .radio file**, give the file, the photos and a clear request to\r
the AI, open its result with **Radio ▾ → Open .radio file …**, check and fine-tune it. Send\r
errors back together with the .radio file you saved last in the Maker. The skill is written in\r
German; AIs read it without problems.\r
\r
## Typical tasks\r
\r
**A knob does not sit exactly on the photo.**\r
Click the knob on the photo, drag it, fine-tune with the arrow keys, Ctrl+S.\r
\r
**A magic eye is too large or crooked.**\r
Click the eye (in the tree under **Indicators**), then drag the frame or resize with the handles.\r
Rotation and tube type are in the form on the right.\r
\r
**Calibrate the dial (which frequency at which pointer position).**\r
Select the band under **Bands** on the left. At the top right is **Calibrate dial**: “Switch the\r
radio to this band”, then set the pointer exactly onto a number of the dial with the slider or\r
arrows (check on the photo), enter the frequency printed there, **Set point**. Repeat for\r
several numbers across the whole dial. ◎ moves the pointer to an existing point, × deletes it.\r
If the dial shows metres (old sets): kHz = 299,792 ÷ metres.\r
\r
**The dial should light up.**\r
Photograph the radio twice, switched off and on, without moving the camera (tripod, same room\r
light). In the tree at **Layers** click **+** → **Light layer for the dial …**. Three kinds:\r
**Cut-out of the “on” photo** (recommended: drag a frame over the dial, the lit dial is laid\r
over the “off” photo with a soft edge), **Difference of the photos** (what is brighter when on\r
becomes light; noise threshold, gain, softening, warm light only) and **Draw the light** (no “on”\r
photo needed: the bright printing of the “off” photo glows in a colour with a halo). If the camera\r
moved, use **Align photo …** first; small offsets can be corrected with the follow sliders\r
(shift, zoom, rotation). With “Put pointers behind the dial” the Maker creates a **mask**, and\r
existing pointers are only visible where light shines through. Select the light layer and tick\r
**Show the light** to check it in the Maker.\r
\r
**A pointer should run across the dial.**\r
**Layers → + → Pointer**: movement (horizontal, vertical or rotating), dial, colour, thickness,\r
length, travel; choose the light mask as mask and the pointer is only visible where light shines\r
through (as on the real set behind the printed glass). Then drag it to the start of the dial on\r
the photo and set the exact travel in the binding’s curve.\r
\r
**Define tone controls (bass, treble or several bands).**\r
1. **Sound → Tone control** (“create” if needed) → **Tone controls**: **Insert preset …** (bass +\r
   treble, tone control, 3 or 5 bands) or **+ Entry**. Per control: type (lowshelf = bass,\r
   highshelf = treble, peaking = bell for mids), frequency, Q, minimum/maximum in dB.\r
2. Below each control you see which knob operates it (→ …). If it says “no control”, **+ knob**\r
   creates a matching rotary knob (centre of the front – drag it into place).\r
3. Or the other way round on the knob: function “tone”, then pick from the list in the\r
   **Tone control** field.\r
\r
Elsewhere too you choose instead of typing: bands and registers for keys and switches, the\r
target view of a hotspot, what drives a layer, band lists as checkboxes. Fields that have no\r
effect with the chosen function are hidden.\r
\r
**A band sounds too good or too bad.**\r
Select the band under **Bands** on the left. On the right, change the band’s sound:\r
- Low cut / High cut (Hz): bass and treble\r
- Noise\r
- Whistle (between stations)\r
- Fading (on SW)\r
\r
Switch to **Play** to listen.\r
\r
**A picture should look different when switched on (e.g. open back with glowing tubes).**\r
In the tree at **Layers** click **+** → **Switched-on photo (whole picture) …** and pick a photo\r
from the same camera position. When the radio is on, Tubeum shows this photo, otherwise the\r
switched-off one; with only one photo, always that one. For pictures with a pointer or magic eye\r
(front) better use the light layer, otherwise pointer and eye are frozen in the picture.\r
\r
**Looking into the radio: linked pictures by tapping.**\r
Open the picture to start from (e.g. “Back panel open”), then at **Views** click **+** →\r
**Linked picture at a spot …**: name, photo (optionally also switched on) and tap the spot. A new\r
picture is created plus a tap area on the current one – like the screws of the back panel. The\r
new picture can have linked pictures itself, as deep as you like. In Tubeum “← …” at the bottom\r
or the back key goes back one picture. More tap areas: **Controls → + → viewLink** with target\r
selection (also back to the previous picture). Better no links on the front – the controls are\r
there.\r
\r
**The radio should have the right size on the radio shelf.**\r
Under **General**, enter the real outer dimensions in mm (width, height, depth).\r
\r
**Hum, warm-up time, click when switching.**\r
Under **Sound** you find the mains hum and “Power on/off” (times for sound and lamp when\r
switching on and off). The click when switching band, source or tone key is there too.\r
\r
**Mono or stereo.**\r
Under **Sound** → Channels. Default is mono (almost all tube radios): stereo stations are mixed\r
to one channel. Use stereo only for real stereo sets. Stations without sound processing\r
(original sound) and the web radio sound always stay as the station sends them.\r
\r
## What the Maker cannot do (yet)\r
\r
- **Cut-outs** – use e.g. Photoroom or an image editor.\r
- **Crop, rotate, straighten** a single photo, or bring several views to the same scale.\r
- **Retouching** – e.g. removing a real pointer from the photo. Use an image editor (GIMP,\r
  Photopea).\r
\r
## Privacy\r
\r
- **Your radios and photos stay on your device** – in the browser's storage or in the \`.radio\`\r
  files you save. The Maker uploads none of it. No account, no ads, no tracking.\r
- **One-time count:** On first start the Maker asks whether it may send **one** anonymous message\r
  to GoatCounter (language, operating system, approximate country – no cookies, no recognition).\r
  It cannot be used without consent; no further messages are sent afterwards. See\r
  [GoatCounter privacy](https://www.goatcounter.com/help/privacy).\r
- Clearing browser data also deletes radios stored there – save finished radios as \`.radio\` files.\r
\r
`,S="tubeum-radio-skill.zip",g=a=>a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function k(a){return a.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[`*]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}const p=a=>/^anleitung\/[a-z0-9][a-z0-9._-]*\.(webp|png|jpg|svg)$/i.test(a)&&!a.includes("..");function h(a,n){return g(a).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\[([^\]]+)\]\((#[a-z0-9-]+)\)/g,'<a href="$2">$1</a>').replace(/\[([^\]]+)\]\(([a-z0-9-]+\.zip)\)/g,`<a href="${g(n)}$2" download>$1</a>`).replace(/\[([^\]]+)\]\((https:\/\/[^)\s"]+)\)/g,'<a href="$2" target="_blank" rel="noreferrer">$1</a>').replace(/&lt;(https?:\/\/[^&]+)&gt;/g,'<a href="$1" target="_blank" rel="noreferrer">$1</a>')}function v(a){const n=[];for(const i of a.split(/\r?\n/)){const t=/^(#{1,3})\s+(.*)$/.exec(i);t&&n.push({level:t[1].length,text:t[2].replace(/[`*]/g,""),id:k(t[2])})}return n}function B(a,n=""){const i=[],t=[];let e=[],r=[];const s=()=>{e.length&&i.push(`<p>${h(e.join(" "),n)}</p>`),r.length&&i.push(`<blockquote>${h(r.join(" "),n)}</blockquote>`),e=[],r=[]},l=(o=-1)=>{for(;t.length&&t[t.length-1]>o;)i.push("</li></ul>"),t.pop()};for(const o of a.split(/\r?\n/)){const c=/^(#{1,3})\s+(.*)$/.exec(o),f=/^\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$/.exec(o),m=/^(\s*)(?:[-*]|\d+\.)\s+(.*)$/.exec(o),b=/^>\s?(.*)$/.exec(o);if(b)e.length&&s(),l(),r.push(b[1].trim());else if(c){s(),l();const d=c[1].length+1;i.push(`<h${d} id="${k(c[2])}">${h(c[2],n)}</h${d}>`)}else if(f){s(),l();const[,d,u]=f;p(u)?i.push(`<figure><img src="${g(n+u)}" alt="${g(d)}" loading="lazy" />`+(d?`<figcaption>${h(d,n)}</figcaption>`:"")+"</figure>"):i.push(`<p>${h(o.trim(),n)}</p>`)}else if(m){s();const d=m[1].length,u=t[t.length-1];u===void 0||d>u?(i.push("<ul><li>"),t.push(d)):(l(d),i.push("</li><li>")),i.push(h(m[2],n))}else o.trim()?t.length&&/^\s+/.test(o)?i.push(" "+h(o.trim(),n)):(r.length&&s(),l(),e.push(o.trim())):s()}return s(),l(),i.join("")}export{S,w as a,v as h,B as m,z as t};
