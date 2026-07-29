/* ==========================================================================
   Granivel — konfiguráció
   --------------------------------------------------------------------------
   Ezt az egyetlen fájlt kell szerkesztened élesítés előtt.
   FONTOS: ide SOHA ne kerüljön szerverjelszó, SMTP-jelszó vagy privát API-kulcs,
   mert ez a fájl a látogató böngészőjében is elérhető. A Web3Forms access key
   kifejezetten nyilvános, kliensoldali használatra készült — az biztonságos.
   ========================================================================== */

window.GRANIVEL_CONFIG = {

  /* ---------------------------------------------------------------- e-mail
     Kapcsolattartó e-mail-cím. Ezt használja az "E-mail írása" gomb, és ide
     nyílik a levelezőprogram akkor is, ha az űrlapküldés nincs bekötve. */
  email: "kapcsolat@granivel.hu",

  /* -------------------------------------------------------------- telefon
     Nem kötelező. Ha üresen hagyod, a telefongomb egyszerűen nem jelenik meg.
     Formátum: nemzetközi, szóközökkel, pl. "+36 30 123 4567" */
  phone: "",

  /* ------------------------------------------------- 1. lehetőség: Web3Forms
     Ingyenes, backend nélküli űrlapküldés: https://web3forms.com
     Regisztrálsz az e-mail-címeddel, kapsz egy access key-t, és ide bemásolod.
     Az access key nyilvános kulcs — nyugodtan maradhat a kliensoldali kódban. */
  web3formsKey: "681f15c4-ad59-4c2f-870f-e535c4144967",

  /* ------------------------------------------ 2. lehetőség: saját végpont
     Ha van saját backended (pl. PHP mailer a tárhelyeden vagy Formspree),
     írd ide a teljes URL-t. Ha ez ki van töltve, ez élvez elsőbbséget a
     Web3Forms felett. A végpont JSON POST-ot kap, és 2xx státusszal
     kell válaszolnia. */
  formEndpoint: ""
};
