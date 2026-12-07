# Baldų turgelis

Trečio praktinio darbo programėlė baldų skelbimams. Paskyros ir skelbimai saugomi Firebase, nuotraukos – atskirame serveryje.

## Paleidimas naujame Windows kompiuteryje

1. Įsidiegti Node.js 22 arba naujesnį, Git ir telefone Expo Go.
2. Nusiklonuoti šį projektą iš GitHub ir atidaryti jo aplanką su VS Code.
3. Terminale projekto aplanke paleisti:

```powershell
npm ci
```

4. Pagrindinis `.env` failas sąmoningai įkeltas į GitHub akademiniais tikslais, kad projektą būtų paprasčiau paleisti kitame kompiuteryje ir patikrinti dėstytojui. Jame yra Firebase programėlės konfigūracija ir `EXPO_PUBLIC_IMAGE_SERVER_URL` – nuotraukų serverio adresas. Administratoriaus privačių raktų ar vartotojų slaptažodžių šiame faile nėra. Prieigą prie duomenų riboja Firebase taisyklės.
5. Paleisti nuotraukų serverį pagal [serverio instrukciją](server/README.md). Jis gali veikti ir senajame kompiuteryje. Jei serverį perkeliame į laptopą, reikia nusikopijuoti ir `server/.env` bei `server/uploads` aplanką – GitHub nuotraukų nėra.
6. Serverio adresą įrašyti į pagrindinio `.env` lauką `EXPO_PUBLIC_IMAGE_SERVER_URL`, o serverio `.env` – į `PUBLIC_BASE_URL`. Abiejuose turi būti tas pats viešas HTTPS adresas.
7. Paleisti programėlę:

```powershell
npm start
```

Telefone atidaryti Expo Go ir nuskenuoti terminale rodomą QR kodą. Telefonas ir kompiuteris turi būti tame pačiame Wi-Fi tinkle. Jei taip prisijungti nepavyksta:

```powershell
npx expo start --tunnel
```

Pakeitus `.env`, Expo reikia sustabdyti su Ctrl+C ir paleisti iš naujo.

## Nuotraukų serveris

Serverio paleidimas ir Cloudflare nustatymai aprašyti [server/README.md](server/README.md). Kol naudojame programėlę, serveris ir jo tunelis turi veikti, o kompiuteris neturi užmigti.

Paleidus naują laikiną Cloudflare tunelį, jo adresas pasikeičia. Reikia atnaujinti abu `.env` failus ir perkrauti serverį bei Expo. Senų skelbimų nuotraukų adresai Firestore savaime nepasikeičia, todėl senos nuotraukos nauju adresu automatiškai neveiks.