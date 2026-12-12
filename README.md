# Sledovanie zásielky

Responzívny a prístupný React prototyp aplikácie **Sledovanie zásielky** v slovenskom jazyku, postavený na dizajnovom jazyku **Material Design 3** a pravidlách **WCAG 2.2 AA** (podpora zväčšenia písma `100 %–200 %`, ovládanie klávesnicou, podpora mobilov, tabletov a zmeny orientácie).

Aplikácia pokrýva používateľské príbehy a scenáre definované v predchádzajúcich fázach zadania:
- **PP01:** Rýchle zistenie stavu zásielky a ďalšieho kroku jednou jasnou vetou po zadaní čísla.
- **PP02:** Plynulé zväčšenie textu až na `200 %` bez straty obsahu, orezania či horizontálneho posúvania.
- **PP03:** História zásielok so stavmi vyjadrenými slovom aj ikonou (nikdy nie iba farbou).
- **PP04 + neštandardný stav:** Zotavenie sa z výpadku pripojenia a z neplatného formátu čísla zásielky.

---

## Návod na inštaláciu a spustenie projektu

### Požiadavky
- Node.js 18+ a npm

### Inštalácia a lokálne spustenie
```bash
npm install
npm run dev
```
Aplikácia sa spustí na lokálnom vývojovom serveri (predvolene `http://localhost:5173/`).

### Kontrola typov a produkčný build
```bash
npx tsc --noEmit
npm run build
```

### Overenie scenárov v prototypovej aplikácii (vrátane ovládania klávesnicou)
- **Hlavný scenár (`PP01`, `PP02`, `PP03`):**
  1. Na obrazovke **Domov** zadajte platné číslo (napr. `Z 3209367876`) alebo použite tlačidlo **Vložiť**, potom stlačte **Vložiť číslo** (`Tab` / `Enter`).
  2. Na obrazovke **Detail** sa zobrazí jasná veta o stave, ďalší krok a miesto doručenia.
  3. Kliknutím na **Aa 100 %** v hornej lište alebo tlačidlo **Veľkosť písma** sa vysunie spodný panel s výberom veľkosti textu `100 %`, `125 %`, `150 %`, `175 %`, `200 %` (zatvára sa aj klávesou `Esc`).
  4. Cez tlačidlo **Zobraziť históriu** (alebo ikonu hodín v hornej lište) otvoríte **Históriu** so stavmi slovom aj ikonou a tlačidlom **Späť** sa vrátite na detail.
- **Problémový a neštandardný scenár (`PP04`):**
  1. Na obrazovke **Domov** v sekcii *Simulácia stavov (prototyp)* aktivujte **Výpadok pripojenia (PP04)** a vráťte sa tlačidlom **Skúsiť znova**.
  2. Odošlite prázdny/chybný vstup alebo aktivujte **Neplatný formát čísla**, následne môžete číslo upraviť a overiť (**Overiť upravené číslo**), vymazať (**Vymazať a zadať znova**) alebo vložiť ukážkové číslo.

---

## Videoprezentácia finálneho prototypu

- **Odkaz na verejné video (YouTube Unlisted, max. 3 minúty):** `[DOPLNIŤ ODKAZ NA YOUTUBE UNLISTED VIDEO — max. 3 minúty]`

Video demonštruje:
1. Prechod hlavným scenárom (`PP01–PP03`) od zadania čísla po detail a históriu zásielok.
2. Prechod problémovým scenárom (`PP04` – výpadok pripojenia a neplatný formát čísla) vrátane zotavenia z chyby.
3. Responzivitu na mobile, tablete a pri zmene orientácie (portrét ↔ landscape), ako aj plynulú zmenu veľkosti písma (`100 % – 200 %`).

---

## Kritická reflexia výsledku a najdôležitejších zmien oproti digitálnemu prototypu

### 1. Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne
- **Duplicitná navigácia do histórie a binárne prepínanie písma:** Prvá vygenerovaná verzia pridala spodnú navigačnú lištu (`BottomNavBar`), ktorá duplikovala tlačidlo histórie z hornej lišty (`TopAppBar`) a nebola súčasťou otestovaného digitálneho prototypu. Zároveň pôvodné riešenie prepínalo veľkosť písma iba binárne (`100 % / 200 %`). Spodnú lištu sme odstránili a nahradili prepínanie výsuvným spodným panelom s krokmi `100 %`, `125 %`, `150 %`, `175 %`, `200 %`, aby si používateľ zvolil mierku podľa svojich potrieb.
- **Slabá viditeľnosť vstupného poľa a chýbajúci formát kódu (z testovania v 2. odovzdávke):** Pôvodný návrh bez výraznej fokusovej karty a formátovej nápovedy spôsoboval zaváhanie používateľov; v React prototype sme preto zachovali fokusovú kartu s `2px` rámikom, jasným štítkom, nápovedou formátu `Z + 10 číslic` a tlačidlom rýchleho vloženia.

### 2. Ktorý problém zostal nevyriešený
- **Simulované lokálne dáta bez živého API a čítania SMS:** Prototyp používa statické lokálne dáta (`src/data/parcels.ts`), takže neoveruje reálnu dostupnosť služieb dopravcov ani automatické vyčítanie trasovacieho čísla z prichádzajúcich SMS správ.
- **Obmedzenia schránky (`Clipboard API`) v prehliadačoch:** Niektoré mobilné prehliadače bez HTTPS kontextu alebo povolenia blokujú `navigator.clipboard.readText()`, vtedy tlačidlo **Vložiť** predvyplní ukážkové číslo.
- **Overenie v reálnych mobilných čítačoch po implementácii:** Hoci sú v kóde použité sémantické elementy, `<dialog>` a `aria-live` regióny, finálna React verzia ešte nebola testovaná priamo v natívnom VoiceOver (iOS) a TalkBack (Android) na fyzických zariadeniach.

### 3. Čo by som testoval alebo zmenil v ďalšej iterácii
- Vykonal by som druhé používateľské testovanie implementovaného React prototypu priamo na mobile a tablete s cieľovými používateľmi so zrakovým znevýhodnením (VoiceOver / TalkBack + testovanie krokov `125 %–200 %`).
- Ukladal by som zvolenú veľkosť písma a naposledy sledované zásielky do `localStorage`, aby používateľ nemusel mierku nastavovať pri každom otvorení aplikácie.
- Pridal by som podporu režimu zvýšeného kontrastu (`prefers-contrast: more`) a tmavého režimu pri zachovaní kontrastného pomeru WCAG 2.2 AA/AAA.

---

## Deklarácia použitia generatívnej AI

- **Použitie AI:** Áno
- **Nástroje:** Figma Make, AI asistent (refaktoring štruktúry projektu a kontrola prístupnosti)
- **Účely:** Vygenerovanie počiatočného React projektu z otestovaného digitálneho prototypu v1.1, refaktoring obrazoviek do `src/pages/` a komponentov do `src/components/`, úprava responzivity pre mobily/tablety/zmenu orientácie a implementácia prístupných ARIA stavov a `<dialog>` panela.
- **Kritické posúdenie (odmietnuté a upravené návrhy AI):**
  1. **Odmietnutý návrh spodnej navigačnej lišty (`BottomNavBar`):** AI počas generovania pridala spodnú lištu, ktorá duplikovala prístup do histórie z `TopAppBar` a nebola v pôvodnom Figma prototype. Lištu som odstránil a zachoval jednotnú navigáciu podľa otestovaného prototypu.
  2. **Upravené prepínanie písma a rozloženie pre orientáciu:** Pôvodný návrh mal iba pevné mobilné zobrazenie a dvojstavové prepínanie `100 % / 200 %`. Upravil som ho na responzívne rozloženie pre mobil aj tablet vrátane landscape orientácie a pridal výsuvný panel s voľbou `100 %`, `125 %`, `150 %`, `175 %`, `200 %`.

---

## Nepovinné podklady

### Podrobný prehľad zmien oproti digitálnemu prototypu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| :--- | :--- | :--- | :--- |
| Nejednotná štruktúra po exporte z Figma Make a duplicitné inline štýly | Rozdelenie aplikácie na `src/pages/` (5 obrazoviek) a `src/components/` (`TopAppBar`, `TextScaleSheet`, `StatusBadge`, `ActionButton`, `AlertBanner`), zjednotenie typografie do CSS premenných v `src/index.css` | Požiadavky 3. odovzdávky a čistá modulárna architektúra | Overené (`tsc --noEmit`, `npm run build`) |
| Chýbajúca adaptácia na tablety a zmenu orientácie zariadenia | Pridané responzívne kontajnery pre mobily a tablety, dvojstĺpcové rozloženie `.orientation-two-col` v landscape orientácii a kompaktný hero pre nízke obrazovky (automaticky 1 stĺpec pri `175 %–200 %`) | Požiadavky responzivity a WCAG 2.2 SC 1.4.10 (Reflow) | Overené buildom a ručnou kontrolou rozloženia |
| Iba binárne prepínanie veľkosti textu (`100 % / 200 %`) | Implementovaný natívny `<dialog>` spodný výsuvný panel (`TextScaleSheet`) s krokmi `100 %`, `125 %`, `150 %`, `175 %`, `200 %` a živou odozvou cez `aria-live` | Požiadavka plynulého zväčšenia textu (PP02, WCAG 2.2 SC 1.4.4) | Overené buildom a klávesnicou (`Esc`, `Tab`, `Enter`) |
| Obrazovka neplatného čísla nemala explicitné tlačidlo na opätovné overenie upraveného kódu | Pridané tlačidlo `Overiť upravené číslo` priamo pod vstupné pole s `aria-invalid="true"` a `role="alert"` | Kontrola ovládania klávesnicou a objaviteľnosti akcie | Overené klávesnicou |
| Skrytý nadpis `<h1>` na obrazovke História narúšal viditeľný fokus pri prechode | Nadpis `<h1>História zásielok</h1>` je viditeľný a karty histórie majú `aria-current` | WCAG 2.4.7 (Visible Focus) a 2.4.2 (dynamický `<title>`) | Overené klávesnicou |

### Odkazy na dizajnové podklady
- **FigJam projekt (výskum, scenáre, testovanie):** https://www.figma.com/board/fKifE5qSacxWPD6VhtKsER/UX-Kotulai-Mykhailo?node-id=0-1
- **Figma Design projekt (digitálny prototyp):** https://www.figma.com/design/KeCHAaCpnR06MsmuABgJny/Digital-Prototype---Kotulai-Mykhailo?node-id=0-1
