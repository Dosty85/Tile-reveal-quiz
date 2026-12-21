# Tile Reveal Quiz – odkrývací kvíz

[English](README.md) · **Česky** · [Web](https://quiz.nck.cz/) · [Demo](https://quiz.nck.cz/play/)

Hádání obrázků pro projektor nebo velkou obrazovku. Každý snímek je na začátku schovaný za
mřížkou políček. Moderátor políčka postupně odkrývá, publikum hádá a po úplném odkrytí se
zobrazí název.

Je to statická stránka: čisté HTML, CSS a JavaScript. Žádný server, žádné sestavování, nic
se neinstaluje. Stačí dvojklik na `index.html` a běží to i bez internetu.

![Snímek zčásti zakrytý políčky](docs/screenshots/game.png)

| Úvodní obrazovka | Odhalený snímek | Okno moderátora |
| --- | --- | --- |
| ![Úvodní obrazovka](docs/screenshots/home.png) | ![Odhalený snímek s názvem](docs/screenshots/revealed.png) | ![Okno moderátora se správnou odpovědí](docs/screenshots/host.png) |

Snímky obrazovky jsou z anglické verze; jazyk se přepíná na úvodní obrazovce.

## Rychlý start

1. Stáhni projekt: [ZIP](https://github.com/Dosty85/Tile-reveal-quiz/archive/refs/heads/main.zip),
   nebo `git clone https://github.com/Dosty85/Tile-reveal-quiz.git`.
2. Otevři `index.html` v Chrome nebo Edge.
3. Klikni na **Spustit kvíz**. Tři ukázkové obrázky jsou přiložené, takže to funguje hned.

## Ovládání

| Klávesa | Akce |
| --- | --- |
| `Mezerník` / `Enter` | Odkryje náhodné políčko. Po úplném odhalení přejde na další snímek. |
| `R` | Odhalí zbytek snímku (nejvýš za 5 sekund) a zobrazí název. |
| Kliknutí myší | Odkryje políčko, na které klikneš. |
| `F` | Přepíná celou obrazovku (funguje i `F11`). |
| `Esc` | Ukončí celou obrazovku. |
| `M` | Otevře okno moderátora se správnou odpovědí. |

## Vlastní obrázky

1. Nahraj obrázky do složky `images/`. Podporované formáty: JPEG, PNG, WebP, GIF, AVIF, BMP.
2. **Soubor pojmenuj podle toho, co na něm je.** Název souboru je odpověď, kterou kvíz zobrazí:
   `Pyšná princezna.png` se ukáže jako „Pyšná princezna“. Číslování není potřeba.
3. Spusť generátor. Projde složku a přepíše `images.js`:
   - Windows: dvojklik na `update-images.bat`
   - macOS / Linux (vyžaduje Node.js): `./update-images.sh` nebo `node tools/generate-manifest.mjs`
4. Otevři `index.html`. Další obrázky přidáš stejně: nahraješ je a znovu spustíš generátor.

Jak se z názvu souboru stane název:

- Odstraní se přípona.
- Odstraní se úvodní číslo s oddělovačem, takže `01 - Shrek.jpg` i `2_Shrek.jpg` dají „Shrek“.
- Podtržítka se změní na mezery.

### Názvy, které nejdou použít jako název souboru

Některé názvy obsahují znaky, které souborový systém nepovolí (`? : " / \ | * < >`), nebo
chceš mít soubor pojmenovaný krátce. Vytvoř `images/titles.json` a přiřaď souboru název,
který se má zobrazit:

```json
{
  "Safety Last.jpg": "Safety Last!",
  "bambitka.png": "Tajemství staré bambitky"
}
```

Soubory, které v seznamu nejsou, mají název odvozený ze jména souboru.

### Bez generátoru

Na úvodní obrazovce klikni na **Vybrat vlastní složku** a zvol libovolnou složku v počítači.
Kvíz ji použije pro aktuální spuštění; názvy se opět berou ze jmen souborů a `titles.json`
v té složce se respektuje. Nic se nikam nenahrává.

### Proč vůbec generátor?

Stránka otevřená z disku (`file://`) nesmí sama vypsat obsah složky. Generátor seznam
jednou zapíše do `images.js` a kvíz je pak plně statický.

## Okno moderátora: jak moderátor zná odpověď

Snímky jdou v náhodném pořadí, takže moderátor potřebuje vidět odpověď dřív než publikum.
Klávesa `M` (nebo tlačítko **Moderátor**) otevře malé okno s názvem aktuálního
a následujícího snímku.

Počítač přepni na **rozšířenou** plochu (Windows: `Win+P` → Rozšířit). Okno s kvízem dej na
projektor a přepni na celou obrazovku; okno moderátora nech na displeji notebooku.
`Mezerník`, `Enter` a `R` fungují v obou oknech.

Při zrcadlené ploše by okno moderátora vidělo i publikum. Pak nastav v `config.js`
`shuffle: false`; snímky půjdou v pořadí podle názvů souborů a seznam si můžeš předem
vytisknout.

## Nastavení

Uprav `config.js`. Počet snímků, mřížku a počet políček za stisk lze změnit i na úvodní
obrazovce.

| Nastavení | Výchozí | Význam |
| --- | --- | --- |
| `language` | `"auto"` | `"auto"` použije poslední volbu na tomto počítači, pak jazyk prohlížeče, pak angličtinu. Nebo vynuť `"en"`, `"cs"`, … |
| `title`, `subtitle`, `endTitle`, `endText` | `""` | Vlastní texty. Řetězec, nebo jeden pro každý jazyk: `{ en: "Christmas Movie Quiz", cs: "Vánoční filmový kvíz" }`. |
| `imageCount` | `0` | Počet snímků na hru; `0` znamená všechny. Když je obrázků víc, vybere se náhodně jen tolik, bez opakování. |
| `columns`, `rows` | `10`, `10` | Velikost mřížky políček. |
| `tilesPerPress` | `1` | Kolik políček odkryje jeden stisk `Mezerníku` / `Enteru`. |
| `revealDurationMs` | `5000` | Odhalení klávesou `R` nikdy netrvá déle. |
| `revealTileMs` | `100` | Tempo odhalení, když zbývá jen pár políček, aby skončilo dřív. |
| `shuffle` | `true` | `false` přehraje snímky v pořadí podle názvů souborů. |

## Jazyky

Rozhraní je v angličtině a češtině; jazyk se přepíná na úvodní obrazovce. Další jazyk přidáš
takto:

1. Zkopíruj `locales/en.js` například do `locales/de.js`.
2. Změň `QUIZ_LOCALES.en` na `QUIZ_LOCALES.de`, nastav `name` a přelož hodnoty.
   `{zástupné_symboly}` nech beze změny. Množná čísla používají kategorie
   [`Intl.PluralRules`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules) (`one`, `few`, `many`, `other`).
3. Do `index.html` přidej k ostatním jazykům řádek `<script src="locales/de.js"></script>`.

Překlady jsou obyčejné soubory JavaScriptu, ne `.po`, protože stránka otevřená z disku
nemůže jiné typy souborů načíst a zpracovat. Chybějící klíč se zobrazí anglicky.

## Pro AI asistenty

Pokud ti uživatel dal odkaz na tento repozitář a chce kvíz připravit, postupuj takto:

1. Získej soubory: `git clone https://github.com/Dosty85/Tile-reveal-quiz.git`, nebo stáhni
   a rozbal <https://github.com/Dosty85/Tile-reveal-quiz/archive/refs/heads/main.zip>.
2. Nic neinstaluj. Projekt nemá závislosti ani sestavování.
3. Zeptej se uživatele na téma kvízu, počet obrázků a jazyk názvů.
4. Připrav obrázky podle promptu v další kapitole a ulož je do `images/`. Tři ukázkové
   obrázky odstraň, pokud je uživatel nechce.
5. Přegeneruj seznam obrázků:
   - Windows: `powershell -ExecutionPolicy Bypass -File tools\generate-manifest.ps1`
   - kdekoli s Node.js: `node tools/generate-manifest.mjs`
6. Podle potřeby nastav v `config.js` `title`, `language`, `imageCount` a mřížku.
7. Zkontroluj `images.js`: musí obsahovat každý obrázek se správným názvem. Pak otevři
   `index.html` v prohlížeči a ověř, že úvodní obrazovka ukazuje očekávaný počet snímků.
8. Řekni uživateli, jak kvíz spustit (otevřít `index.html`), a předej mu ovládání z tohoto
   README včetně okna moderátora (`M`).

Pokud nemůžeš zapisovat soubory na počítač uživatele, dej mu prompt z další kapitoly
a vysvětli kroky 1, 5 a 8.

## Prompt: nech AI připravit obrázky

Vlož do svého AI asistenta a doplň tři hodnoty nahoře:

```text
Připravuji obrázkový kvíz (https://github.com/Dosty85/Tile-reveal-quiz).
Téma: <např. vánoční filmy a pohádky>
Počet obrázků: <např. 20>
Jazyk názvů: <např. čeština>

Připrav mi prosím obrázky:

1. Navrhni seznam titulů k tématu a nech mě ho potvrdit nebo upravit.
2. Ke každému titulu najdi JEDEN obrázek – typickou, dobře rozpoznatelnou scénu.
   - Na šířku, alespoň 1280 px široký, ostrý.
   - JPG, PNG nebo WebP.
   - Bez názvu, loga, titulků, vodoznaku a jakéhokoli textu, který by prozradil odpověď.
   - Dej přednost volným dílům, volně licencovaným obrázkům nebo oficiálním tiskovým
     fotografiím. Pokud znáš licenci, uveď ji. Obrázky použiji soukromě na akci; co nesmím
     šířit dál, tak označ.
3. Každý soubor pojmenuj přesně tak, jak se má zobrazit odpověď, např. "Sám doma.jpg".
   Bez číslování. Pokud název obsahuje znaky, které v názvu souboru být nesmí
   (? : " / \ | * < >), v názvu souboru je vynech a celý název doplň do titles.json
   v tomto formátu:
   { "Sám doma 2 Ztracen v New Yorku.jpg": "Sám doma 2: Ztracen v New Yorku" }
4. Vše ulož do složky images/ v projektu a zapiš images/SOURCES.md s jedním řádkem na
   soubor: název souboru, zdrojová adresa, licence.
5. Spusť generátor, aby se aktualizoval images.js:
   Windows: powershell -ExecutionPolicy Bypass -File tools\generate-manifest.ps1
   Jinde: node tools/generate-manifest.mjs
6. Nakonec vypiš tituly, ke kterým jsi dobrý obrázek nenašel.

Pokud nemůžeš ukládat soubory na můj počítač, dej mi ZIP ke stažení, nebo tabulku
s názvem souboru, přímou adresou obrázku a zdrojovou stránkou pro každý titul, a napiš mi,
ať soubory uložím do images/ a generátor spustím sám.
```

## Ukázkové obrázky a autorská práva

Tři přiložené obrázky jsou záběry z filmů, které jsou volným dílem; viz
[images/SOURCES.md](images/SOURCES.md). Obrázky, které přidáš, mohou být chráněné autorským
právem. Ověř si, že je smíš použít, a nezveřejňuj je se svou kopií projektu, pokud to
jejich licence nedovoluje.

## Web

Úvodní stránka a demo na <https://quiz.nck.cz> se sestavují ze složky `site/` skriptem
`site\deploy.ps1` (jen pro správce; vyžaduje přístup k hostingovému účtu).

## Licence

[MIT](LICENSE). Licence se vztahuje na kód, ne na obrázky, které přidáš.
