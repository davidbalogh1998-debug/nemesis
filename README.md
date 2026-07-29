# Granivel — éles weboldal

Ez a mappa egy **kész, feltöltésre alkalmas statikus weboldal**. Nincs szükség
build-lépésre, Node.js-re, adatbázisra vagy PHP-ra. A mappa teljes tartalmát
másold be a webtárhely gyökérkönyvtárába (általában `public_html`, `www` vagy
`htdocs`), és az oldal azonnal működik.

---

## 1. Gyors indulás — 3 lépés

### 1. lépés — Töltsd fel a fájlokat

A mappa **tartalmát** (nem magát a mappát) másold a tárhely gyökerébe.
Ügyelj arra, hogy a rejtett `.htaccess` fájl is felkerüljön — az FTP-programokban
ehhez általában be kell kapcsolni a „rejtett fájlok megjelenítése" opciót.

**Ezeket viszont ne töltsd fel** (a webhely működéséhez nem kellenek, és
publikusan olvashatók lennének):

- `.git/`, `.gitignore`
- `.claude/` — a Claude Code helyi beállításai. A korábbi csomagban ez
  tartalmazta a szerver IP-címét, a deploy felhasználónevet és a webgyökér
  útvonalát; ilyesmi soha ne kerüljön ki a webre.
- `.DS_Store` — a macOS mappaadatai
- `README.md` — ez a fájl

`rsync`-kel így néz ki:

```bash
rsync -avz --delete \
  --exclude='.git*' --exclude='.claude/' \
  --exclude='.DS_Store' --exclude='README.md' \
  ./ felhasznalo@szerver:/var/www/granivel/
```

A mellékelt `.htaccess` ezeket amúgy is letiltja, ha véletlenül felkerülnének —
de csak Apache alatt (lásd a 6. pontot).

### 2. lépés — Töltsd ki a `config.js` fájlt

Ez az egyetlen fájl, amit a működéshez szerkesztened kell:

```js
window.GRANIVEL_CONFIG = {
  email:        "info@granivel.hu",   // ide érkeznek a megkeresések
  phone:        "",                   // pl. "+36 30 123 4567" — üresen a gomb nem jelenik meg
  web3formsKey: "",                   // lásd lentebb
  formEndpoint: ""                    // csak ha saját backendet használsz
};
```

### 3. lépés — Egészítsd ki az impresszumot

Az `impresszum/index.html` adatai ki vannak töltve, **egy mező kivételével**.
Nyisd meg a fájlt, és keresd meg az egyetlen szaggatott kerettel jelölt sort:

- **egyéni vállalkozói nyilvántartási szám** — ez kötelező impresszum-adat, és
  jelenleg hiányzik. A Belügyminisztérium egyéni vállalkozói nyilvántartásában
  (nyilvantarto.hu) az adószámoddal kikereshető.

Amíg ez nincs kitöltve, a mező feltűnő szaggatott kerettel jelenik meg az
oldalon — szándékosan, hogy ne lehessen véletlenül élesen hagyni.

Érdemes még egyszer átnézni a **tárhelyszolgáltató** blokkot is: jelenleg
`BlazeArts Kft.` szerepel `1096 Budapest, Thaly Kálmán utca 39.` székhellyel.
A két adat nem feltétlenül tartozik össze — a szolgáltatód szerződésében
vagy számláján ellenőrizd a pontos cégnevet és székhelyet.

---

## 2. A kapcsolatfelvételi űrlap bekötése

Az űrlapnak három üzemmódja van, és **magától a megfelelőt választja**:

| Helyzet | Mi történik |
|---|---|
| `web3formsKey` kitöltve | Az űrlap a Web3Forms szolgáltatáson keresztül e-mailt küld. **Ez az ajánlott megoldás.** |
| `formEndpoint` kitöltve | Az űrlap a saját végpontodra küld JSON POST-ot. Elsőbbséget élvez a Web3Forms felett. |
| Mindkettő üres | Az űrlap megnyitja a látogató levelezőprogramját, előre kitöltött üzenettel. Így az oldal beállítás nélkül sem „törik el". |

### A Web3Forms beállítása (ingyenes, ~2 perc)

1. Nyisd meg a <https://web3forms.com> oldalt.
2. Add meg azt az e-mail-címet, ahová a megkereséseket várod.
3. A kapott access key-t másold be a `config.js` `web3formsKey` mezőjébe.
4. Küldj egy próbaüzenetet az oldalról, és ellenőrizd a beérkezését.

**Biztonsági megjegyzés:** a Web3Forms access key kifejezetten nyilvános,
kliensoldali használatra készült — nyugodtan maradhat a `config.js` fájlban.
Ide viszont **soha ne kerüljön** szerverjelszó, SMTP-jelszó vagy privát API-kulcs,
mert a `config.js` a látogató böngészőjében is elolvasható.

---

## 3. Az alapítói fényképek

A szakaszban **két alapító** szerepel:

| Ki | Szerep | A kép helye |
|---|---|---|
| Balogh Dávid | A Granivel fő alapítója | `assets/alapito.jpg` |
| Sárközi Balázs | A Granivel alapítója | `assets/alapito-balazs.jpg` |

Mindkét fájl jelenleg **igényes helyőrző kép**, nem fénykép. A saját portrék
beillesztéséhez egyszerűen **írd felül ezeket a fájlokat** — a nevüknek és a
helyüknek változatlannak kell maradnia.

Ajánlott méret: álló, 4:5 arányú kép (pl. 1000 × 1250 képpont), legfeljebb
kb. 300 kB. Ha egy fájl bármikor hiányzik vagy sérült, az oldal automatikusan
visszaáll a helyőrzőre — üres képkeret nem jelenik meg.

> **Megjegyzés az `assets/photo.jpg` fájlról.** Az eredeti projektben szerepelt egy
> `photo.jpg` nevű fénykép. A Claude Design saját dokumentációja szerint ez a
> tervezői sablon referenciaképe volt, és soha nem volt alapítói képhelyhez
> rendelve — ezért nem használtuk fel egyik alapító fotójaként sem. A fájlt
> meghagytuk az `assets/` mappában: **ha mégis a te fényképed, nevezd át**
> `alapito.jpg`-re vagy `alapito-balazs.jpg`-re. Ha nem az, nyugodtan törölhető.

### Ha bővíteni szeretnéd Sárközi Balázs bemutatkozását

Jelenleg nála csak a név és a szerep szerepel, mert a projektben nem volt hozzá
szöveg. Ha szeretnél alá bemutatkozást, nyisd meg az `index.html` fájlt, keresd
meg a `Sárközi Balázs` nevet tartalmazó `<h3>` elemet, és a `<p>` sor után illessz
be egy új bekezdést:

```html
<p data-reveal style="font-size:16px; line-height:1.9; color:rgba(239,231,219,.62); margin:18px 0 0; max-width:58ch;">
  Ide jöhet a bemutatkozó szöveg.
</p>
```

## 4. Fájlszerkezet

```
/
├── index.html              A főoldal
├── config.js               ← EZT KELL SZERKESZTENED
├── 404.html                Hibaoldal
├── robots.txt              Keresőrobotoknak
├── sitemap.xml             Oldaltérkép
├── site.webmanifest        Mobil „főképernyőre helyezés"
├── .htaccess               Apache: 404, tömörítés, gyorsítótár, fejlécek
│
├── css/
│   └── styles.css          Globális stílusok, animációk, reszponzív szabályok
│
├── js/
│   └── app.js              Menü, animációk, 3D hero, űrlap
│
├── .gitignore              A .DS_Store és a .claude/ kizárása
│
├── assets/
│   ├── alapito.jpg         Balogh Dávid portréja (1000 × 1250)
│   ├── alapito-balazs.jpg  ← Sárközi Balázs portréja (még helyőrző, írd felül)
│   ├── favicon-32.png      Favicon
│   ├── apple-touch-icon.png
│   ├── icon-192.png / icon-512.png        PWA-ikonok
│   ├── icon-512-maskable.png              PWA maskable ikon
│   ├── granivel-cimer.png  A fejléc címere
│   ├── og-image.jpg        Megosztási előnézeti kép
│   └── photo.jpg           (nem használt — lásd a 3. pontot)
│
├── impresszum/index.html   ← EGY mező kitöltendő (nyilvántartási szám)
├── adatkezeles/index.html  Adatkezelési tájékoztató
│
├── weboldal-keszites/index.html   Szolgáltatásoldal (SEO)
│
└── munkaink/               A portfólió-demók
    ├── agas-bogas/index.html
    ├── allatorvos/index.html
    ├── batho-villanyszerelo/index.html   ⚠ lásd lentebb
    ├── bege-asztalos/index.html
    ├── boka-tetofedo/index.html
    ├── fantasy-salon/index.html
    ├── langosos/index.html
    ├── malcar/index.html
    └── power4u/index.html
```

### A demók megjelenítése a főoldalon

A `munkaink/` mappában **kilenc** demó van, de a főoldal jelenleg **hármat**
mutat belőlük: az állatorvosi rendelőt, a lángosost és a tetőfedőt. A többi
`<article hidden>` attribútummal ki van kapcsolva az `index.html`-ben — a
megjelenítéshez elég törölni róluk a `hidden` szót.

A sorszámok (01–08) folytonosak, de a DOM-sorrend nem követi őket. Ha
bekapcsolsz egy rejtett demót, ellenőrizd a sorrendet is, vagy írd át a
sorszámát a helyére.

### ⚠ `munkaink/batho-villanyszerelo/`

Ez a mappa **nem úgy készült, mint a többi demó**, és jelenleg nincs bekötve
sehova: a főoldal nem hivatkozik rá. Amiben eltér:

- egyetlen ~500 kB-os, „bundlerrel" előállított fájl (React 18 + base64-be
  ágyazott betűtípusok), nem kézzel írt HTML/CSS, mint a többi nyolc;
- JavaScript nélkül csak egy angol nyelvű hibaüzenetet mutat;
- szerkesztői funkció maradt benne: a képhelyekre rá lehet húzni fájlt, és a
  komponens egy `.image-slots.state.json` fájlt próbál betölteni, ami nem
  létezik — ez minden betöltésnél egy 404-es kérést eredményez.

**Döntést igényel:** vagy építsd újra a többi demó mintájára, vagy töröld a
mappát. Amíg így marad, ne hivatkozz rá a főoldalról.

---

## 5. Domain beállítása

A fájlokban a `https://www.granivel.hu/` cím szerepel. Ha más domainre kerül az
oldal, ezt három helyen kell átírni:

1. `index.html` — a `<link rel="canonical">`, az `og:url` és a strukturált
   adatok (`application/ld+json`) URL-jei
2. `sitemap.xml` — mindhárom `<loc>` elem
3. `robots.txt` — a `Sitemap:` sor
4. `munkaink/*/index.html` — a láblécben lévő „Készítette" hivatkozás
   (mind a kilenc demóban `https://www.granivel.hu`)

**www vagy www nélkül?** Az oldal mindenhol a `www.granivel.hu` alakot
használja kanonikusként. Ahhoz, hogy a `granivel.hu` is ide irányítson, a
`.htaccess` végén lévő átirányító blokkot ki kell kommentelni — enélkül a
két cím külön oldalként viselkedik, ami rontja a keresőtalálatokat.

---

## 6. Ha nem Apache a webszerver

A mellékelt `.htaccess`-t **kizárólag az Apache olvassa.** Nginx vagy Caddy
alatt a benne lévő beállítások (404-oldal, tömörítés, gyorsítótár,
biztonsági fejlécek) nem lépnek életbe — azokat a szerver saját
konfigurációjába kell felvenni.

Ellenőrizni így tudod, hogy élnek-e a fejlécek:

```bash
curl -sI https://www.granivel.hu/ | grep -i 'x-content-type-options\|x-frame-options'
```

Ha ez nem ad vissza semmit, akkor nem Apache szolgálja ki az oldalt (vagy nincs
engedélyezve az `.htaccess`), és az alábbi konfigurációk valamelyike kell.

### Caddy

```caddy
www.granivel.hu {
    root * /var/www/granivel
    file_server
    encode gzip zstd

    handle_errors {
        @404 expression {http.error.status_code} == 404
        rewrite @404 /404.html
        file_server
    }

    header {
        X-Content-Type-Options "nosniff"
        X-Frame-Options "SAMEORIGIN"
        Referrer-Policy "strict-origin-when-cross-origin"
        Permissions-Policy "geolocation=(), microphone=(), camera=()"
    }
    header /config.js Cache-Control "no-cache, must-revalidate"
    header /assets/* Cache-Control "public, max-age=15552000"
    header /css/* Cache-Control "public, max-age=604800"
    header /js/*  Cache-Control "public, max-age=604800"

    # Fejlesztői fájlok elrejtése
    @rejtett path /.* /README.md
    respond @rejtett 404
}

granivel.hu {
    redir https://www.granivel.hu{uri} permanent
}
```

### Nginx

```nginx
server {
    root /var/www/granivel;
    index index.html;

    error_page 404 /404.html;

    location / {
        try_files $uri $uri/ =404;
    }

    # A config.js ne ragadjon be a böngésző gyorsítótárába
    location = /config.js {
        add_header Cache-Control "no-cache, must-revalidate";
    }

    location ~* \.(css|js)$        { expires 7d; }
    location ~* \.(jpg|png|svg|webp)$ { expires 6M; }

    gzip on;
    gzip_types text/css application/javascript image/svg+xml application/json;

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Fejlesztői fájlok elrejtése
    location ~ /\.        { deny all; }
    location = /README.md { deny all; }
}
```

---

## 7. Élesítés előtti ellenőrzőlista

- [ ] `config.js` — e-mail-cím kitöltve
- [ ] `config.js` — Web3Forms kulcs beállítva, próbaüzenet megérkezett
- [ ] `config.js` — telefonszám kitöltve (ha szeretnéd megjeleníteni)
- [ ] `impresszum/index.html` — az egyéni vállalkozói nyilvántartási szám kitöltve
- [ ] `impresszum/index.html` — a tárhelyszolgáltató neve és székhelye ellenőrizve
- [ ] `adatkezeles/index.html` — a tárhelyszolgáltató és adatfeldolgozók megnevezve
- [ ] `assets/alapito-balazs.jpg` — Sárközi Balázs portréja feltöltve (még helyőrző)
- [ ] `munkaink/batho-villanyszerelo/` — újraépítve vagy törölve (lásd a 4. pontot)
- [ ] A domain átírva, ha nem `www.granivel.hu`
- [ ] SSL-tanúsítvány aktív, majd a `.htaccess` HTTPS- és www-átirányítása bekapcsolva
- [ ] A feltöltésből kimaradt a `.claude/`, a `.git/`, a `.DS_Store` és a `README.md`
- [ ] A biztonsági fejlécek élnek (`curl -sI` — lásd a 6. pontot)
- [ ] `sitemap.xml` beküldve a Google Search Console-ba

---

## 8. Technikai megjegyzések

- **Nincs külső függőség** a Google Fonts betűkészleteken kívül. Ha ezek nem
  töltődnek be, az oldal automatikusan Georgia / rendszer-talpas betűre vált,
  és minden olvasható marad.
- **JavaScript nélkül is olvasható:** a tartalom, az elrendezés és a mobilnézet
  tiszta HTML és CSS. A nyitóképernyő („betöltő") elrejtését egy `<noscript>`
  szabály intézi, így JS nélkül sem takarja el az oldalt. Ami JavaScriptet
  igényel: az űrlap elküldése, a mozgások, a 3D háttér, a demóelőnézetek és a
  **mobil menügomb** — ez utóbbi JS nélkül el is tűnik, a navigációt ilyenkor
  a lábléc hivatkozásai adják.
- **A reszponzív elrendezést CSS media query-k végzik** (töréspont: 940 px),
  nem JavaScript. Így a mobilnézet a betöltés első pillanatától helyes.
- **A 3D hero háttér** 720 px-nél keskenyebb kijelzőn, illetve a rendszerszintű
  „mozgás csökkentése" beállítás mellett automatikusan kikapcsol — ez kíméli a
  mobilok akkumulátorát. Ha az ablakot közben szélesebbre húzod, utólag is
  elindul.
- **Akadálymentesség:** billentyűzetes fókuszjelölés, `aria-live` az űrlap
  visszajelzésénél, legalább 44 px magas érintőfelületek, és a
  `prefers-reduced-motion` teljes körű támogatása.

---

## 9. SEO

### Amit az oldal tartalmaz

- **Célzás:** „weboldal készítés" + Budapest és agglomeráció. A `<title>`,
  a meta leírás, a H1 és a bevezető szövegek erre épülnek.
- **Indexelhető oldalak:** kezdőlap, `/weboldal-keszites/`, impresszum,
  adatkezelés. A `munkaink/` alatti demók `noindex, nofollow` címkét
  viselnek — mintaprojektek, nem a te szolgáltatásod.
- **Strukturált adatok** (JSON-LD, mind érvényes):
  - kezdőlap: `Organization` (címmel, adószámmal, elérhetőséggel),
    `WebSite`, `ProfessionalService` (`areaServed`, ársáv, csomagkatalógus)
  - `/weboldal-keszites/`: `BreadcrumbList`, `WebPage`, `Service`
    (`AggregateOffer`), `FAQPage` 6 kérdéssel
  - a demóoldalak saját típust kapnak (`Florist`, `VeterinaryCare`,
    `HairSalon`, `AutoRepair`, `FastFoodRestaurant`)
- **Egy oldal = egy H1**, hierarchikus címsorok ugrás nélkül, minden képen
  `alt`, `canonical` minden indexelhető oldalon, `sitemap.xml`, `robots.txt`.

### A FAQPage fontos szabálya

A `/weboldal-keszites/` oldalon a strukturált adatban lévő kérdés-válasz
szöveg **szó szerint egyezik** a lapon látható szöveggel. A Google csak így
jeleníti meg kinyitható találatként. **Ha átírod valamelyik választ a
lapon, írd át a `<script type="application/ld+json">` blokkban is** —
különben a rich result eltűnik, sőt kézi büntetést is kaphatsz érte.

### Élesítés után — ezt neked kell elvégezned

1. **Google Search Console** — igazold a domaint, és küldd be a
   `https://www.granivel.hu/sitemap.xml` címet.
2. **www-átirányítás** — a `.htaccess` végén lévő blokk kikommentelése
   nélkül a `granivel.hu` és a `www.granivel.hu` két külön oldalnak
   számít, ami megosztja a rangsorolási erőt.
3. **Google Cégprofil (Google Business Profile)** — helyi keresésre ez a
   legnagyobb egyedi tényező. Az impresszum címe Felsőberecki, a
   szolgáltatási terület viszont Budapest; a Cégprofilban „szolgáltatási
   területű vállalkozásként" (cím elrejtésével) érdemes regisztrálni.
4. **Hivatkozások** — a rangsorolás jelentős része más oldalakról érkező
   hivatkozásokon múlik. A legkézenfekvőbb forrás: az elkészült ügyfél-
   oldalak láblécében lévő „Készítette: Granivel" hivatkozás.

### Amit a kód nem tud megoldani

A rangsorolás versenytársaktól, a domain korától, a hivatkozásoktól és a
Google algoritmusától függ. A fentiek a **technikai és on-page** réteget
fedik le hiánytalanul — ez a belépő, nem a garancia. Új szolgáltatás-
aloldalak (`/webaruhaz-keszites/`, `/seo/`, `/google-ads/`) hozzáadása a
következő legnagyobb lépés; a `/weboldal-keszites/` mintaként használható
hozzájuk.

---

## 10. Tesztelve

Chromiumban, asztali (1440 × 900) és iPhone 13 (390 × 844) nézetben, a
projekt mind a 13 kézzel írt oldalán végigfuttatva:

- Nincs JavaScript-futásidejű hiba egyetlen oldalon sem
- Nincs törött belső hivatkozás, nincs hiányzó fájl
- Nincs duplikált `id`, és minden oldal HTML-je jól formázott
- Nincs tényleges vízszintes görgetés egyetlen oldalon sem
- Az űrlap-validáció mindhárom hibaesetet helyesen kezeli
- A csomag- és extraválasztó gombok kitöltik az űrlapot
- A görgetési animációk, a folyamat-idővonal és a 3D hero háttér működik
- JavaScript nélkül is olvasható marad a főoldal

**Amit a teszt nem fed le:** a `munkaink/batho-villanyszerelo/` mappa (más
technológia, lásd a 4. pontot), és az éles szerver konfigurációja — a
biztonsági fejléceket élesítés után külön ellenőrizd (6. pont).

### Ismert, nem javított apróság

A `bege-asztalos`, `boka-tetofedo` és `power4u` demókon a ferde futószalag
(`.szalag`, `transform: rotate(-.6deg) scale(1.02)`) kb. 15 képponttal
szélesebbre rajzolódik a nézetablaknál. **Ez nem okoz vízszintes görgetést** —
a `body { overflow-x: hidden }` levágja —, csak a `documentElement.scrollWidth`
jelez nagyobb értéket, ami néhány auditáló eszközt megzavarhat. Ha zavar,
a `scale(1.02)` elhagyásával megszűnik, cserébe a forgatás miatt kilátszanak
a szalag sarkai.
