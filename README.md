# Baldų turgelis

Trečio praktinio darbo programėlė baldų skelbimams. Paskyros ir skelbimai saugomi Firebase, nuotraukos – atskirame serveryje.

## Paleidimas naujame Windows kompiuteryje

1. Įsidiegti Node.js 22 arba naujesnį, Git ir telefone Expo Go.
2. Nusiklonuoti projektą iš GitHub ir atidaryti jo aplanką su VS Code.
3. Terminale projekto aplanke paleisti:

```powershell
npm ci
```

4. Abu `.env` failai sąmoningai palikti GitHub akademiniais tikslais, kad projektą būtų paprasčiau paleisti kitame kompiuteryje ir patikrinti dėstytojui. Pagrindiniame faile yra Firebase programėlės nustatymai, `server/.env` – serverio nustatymai. Administratoriaus privačių raktų ar vartotojų slaptažodžių juose nėra. Prieigą prie duomenų riboja Firebase taisyklės.
5. Paleisti nuotraukų serverį pagal [serverio instrukciją](server/README.md). Jis gali veikti ir senajame kompiuteryje. Perkeliant serverį į laptopą, nusikopijuoti `server/uploads` aplanką – GitHub nuotraukų nėra.
6. Firebase konsolėje atidaryti Firestore → `settings` → `imageServer` ir į `baseUrl` įrašyti dabartinį serverio HTTPS adresą, be `/` gale. Telefonai šį adresą pasiima automatiškai.
7. Paleisti programėlę:

```powershell
npm start
```

Telefone atidaryti Expo Go ir nuskenuoti terminale rodomą QR kodą. Telefonas ir kompiuteris turi būti tame pačiame Wi-Fi tinkle. Jei taip prisijungti nepavyksta:

```powershell
npx expo start --tunnel
```

Pakeitus Firebase nustatymus pagrindiniame `.env`, Expo reikia sustabdyti su Ctrl+C ir paleisti iš naujo.

## Nuotraukų serveris

Serverio paleidimas ir Cloudflare nustatymai aprašyti [server/README.md](server/README.md). Serveris ir jo tunelis turi veikti, o kompiuteris neturi užmigti.

Paleidus naują laikiną Cloudflare tunelį, naują adresą įrašyti Firestore dokumento `settings/imageServer` lauke `baseUrl`. Expo perkrauti nereikia. Skelbimuose saugomi tik nuotraukų keliai, todėl jų nuotraukos veiks ir su nauju adresu, kol failai tebėra serveryje.
