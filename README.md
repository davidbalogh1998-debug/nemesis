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

### 3. lépés — Írd át az impresszumot

Nyisd meg az `impresszum/index.html` fájlt. A szaggatott kerettel jelölt mezőket
cseréld le a valós adatokra:

- a vállalkozó hivatalos neve
- székhely
- adószám
- egyéni vállalkozói nyilvántartási szám
- telefonszám
- a tárhelyszolgáltató neve, székhelye, e-mail-címe és weboldala

Ezután a lap tetején lévő sárga keretes figyelmeztető bekezdés törölhető.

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
├── assets/
│   ├── alapito.jpg         ← Balogh Dávid portréja (írd felül)
│   ├── alapito-balazs.jpg  ← Sárközi Balázs portréja (írd felül)
│   ├── favicon.svg         Favicon (vektoros)
│   ├── favicon-32.png      Favicon (régebbi böngészőkhöz)
│   ├── apple-touch-icon.png
│   ├── icon-192.png / icon-512.png
│   ├── og-image.jpg        Megosztási előnézeti kép
│   └── photo.jpg           (nem használt — lásd a 3. pontot)
│
├── impresszum/index.html   ← TÖLTSD KI a cégadatokat
├── adatkezeles/index.html  Adatkezelési tájékoztató
│
└── munkaink/               A 8 portfólió-demó
    ├── agas-bogas/index.html
    ├── allatorvos/index.html
    ├── bege-asztalos/index.html
    ├── boka-tetofedo/index.html
    ├── fantasy-salon/index.html
    ├── langosos/index.html
    ├── malcar/index.html
    └── power4u/index.html
```

---

## 5. Domain beállítása

A fájlokban a `https://www.granivel.hu/` cím szerepel. Ha más domainre kerül az
oldal, ezt három helyen kell átírni:

1. `index.html` — a `<link rel="canonical">`, az `og:url` és a strukturált
   adatok (`application/ld+json`) URL-jei
2. `sitemap.xml` — mindhárom `<loc>` elem
3. `robots.txt` — a `Sitemap:` sor

---

## 6. Nginx tárhely esetén

A mellékelt `.htaccess` csak Apache alatt működik. Nginx esetén a
szerverblokkba vedd fel az alábbiakat:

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
}
```

---

## 7. Élesítés előtti ellenőrzőlista

- [ ] `config.js` — e-mail-cím kitöltve
- [ ] `config.js` — Web3Forms kulcs beállítva, próbaüzenet megérkezett
- [ ] `config.js` — telefonszám kitöltve (ha szeretnéd megjeleníteni)
- [ ] `impresszum/index.html` — minden helyőrző lecserélve
- [ ] `adatkezeles/index.html` — a tárhelyszolgáltató és adatfeldolgozók megnevezve
- [ ] `assets/alapito.jpg` és `assets/alapito-balazs.jpg` — portrék feltöltve
- [ ] A domain átírva, ha nem `www.granivel.hu`
- [ ] SSL-tanúsítvány aktív, majd a `.htaccess` HTTPS-átirányítása bekapcsolva
- [ ] `sitemap.xml` beküldve a Google Search Console-ba

---

## 8. Technikai megjegyzések

- **Nincs külső függőség** a Google Fonts betűkészleteken kívül. Ha ezek nem
  töltődnek be, az oldal automatikusan Georgia / rendszer-talpas betűre vált,
  és minden olvasható marad.
- **JavaScript nélkül is működik:** a teljes tartalom, az elrendezés és a
  mobilnézet tiszta HTML és CSS. A JavaScript csak a mozgásokat, a 3D hátteret
  és az űrlapküldést adja hozzá.
- **A reszponzív elrendezést CSS media query-k végzik** (töréspont: 940 px),
  nem JavaScript. Így a mobilnézet a betöltés első pillanatától helyes.
- **A 3D hero háttér** 720 px-nél keskenyebb kijelzőn, illetve a rendszerszintű
  „mozgás csökkentése" beállítás mellett automatikusan kikapcsol — ez kíméli a
  mobilok akkumulátorát.
- **Akadálymentesség:** billentyűzetes fókuszjelölés, `aria-live` az űrlap
  visszajelzésénél, legalább 44 px magas érintőfelületek, és a
  `prefers-reduced-motion` teljes körű támogatása.

---

## 9. Tesztelve

Az oldal automatizált böngészőteszttel ellenőrizve (54 teszt, mind sikeres):

- Chrome asztali nézet (1440 × 900)
- iPhone 13 (390 × 844) és Pixel 5 (Android) mobilnézet
- Nincs JavaScript-hiba, nincs hiányzó fájl, nincs törött belső hivatkozás
- Nincs vízszintes görgetés mobilon
- Mind a 8 demóoldal megnyílik
- Az űrlap-validáció mindhárom hibaesetet helyesen kezeli
- A csomag- és extraválasztó gombok kitöltik az űrlapot
- A görgetési animációk, a folyamat-idővonal és a 3D hero háttér működik
