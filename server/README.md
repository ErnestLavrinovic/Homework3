# Nuotraukų serveris

Atskiras Node.js serveris baldų nuotraukoms. Prijungtas prie mobiliosios programėlės. Firebase Storage ir Blaze plano nereikia. Paskyros lieka Firebase Authentication, skelbimai – Firestore. Šis serveris nei skelbimų, nei profilių duomenų bazėje nekeičia.

## Paleidimas Windows kompiuteryje

Reikia Node.js 22 arba naujesnio. Terminale pereiti į `Homework3/server`:

```powershell
npm ci
npm start
```

Naršyklėje atidaryti `http://localhost:3001/health`. Atsakymas: `{"status":"ok"}`. Stabdyti su Ctrl+C. `npm run dev` automatiškai perkrauna serverį pakeitus kodą.

`server/.env` sąmoningai įkeltas į GitHub akademiniais tikslais ir yra atskiras nuo mobiliosios programėlės `.env`. Jei failo nėra, jį galima nusikopijuoti iš `.env.example`. Projekto ID jau pateiktas nustatymuose – patikrinti, kad jis sutampa su Firebase projekto ID. Privataus rakto ar service account JSON nereikia. Pirmam tikram vartotojo žetonui patikrinti serveriui reikia interneto: atsisiunčiami vieši Google parašo raktai ir vėliau kaupiami podėlyje.

## Telefonas kitame tinkle (atsiskaitymui)

Paleisti serverį, kitame terminale paleisti įdiegtą `cloudflared`:

```powershell
cloudflared tunnel --url http://localhost:3001
```

Gautą HTTPS adresą be `/` gale įrašyti Firebase konsolėje: Firestore → `settings` → `imageServer` → `baseUrl`. Programėlė jį pasiima automatiškai ir naudoja nuotraukoms įkelti bei rodyti. Patikrinti `https://gautas-adresas.trycloudflare.com/health` telefonu su išjungtu Wi-Fi. Serveris ir tunelis turi veikti, kompiuteris negali užmigti.

Paleidus naują Quick Tunnel, adresas pasikeičia – atnaujinti `baseUrl` Firestore. Skelbimai saugo nuotraukų kelius, todėl jų perkurti nereikia, jei failai tebėra tame pačiame serveryje. `PUBLIC_BASE_URL` serverio `.env` naudojamas atsakymo `url` laukui; programėlė saugo `path`, todėl vien dėl naujo tunelio šio nustatymo keisti nereikia.

Programėlės nustatymuose naudojamas HTTPS adresas. Telefonui `localhost` reiškia patį telefoną, todėl ten vietinio serverio adreso įrašyti nereikia.

## API

- `GET /health` – serverio pasiekiamumas, be autentifikavimo.
- `POST /images` – vienas failas `multipart/form-data` lauke **image**. Reikia `Authorization: Bearer <Firebase ID token>`.
- `GET /images/<owner>/<id>.jpg` – vieša nuotrauka, skirta rodyti skelbime.
- `DELETE /images/<owner>/<id>.jpg` – ištrynimas; būtinas tos nuotraukos savininko ID token.

Sėkmingas įkėlimas grąžina HTTP 201:

```json
{
  "id": "atsitiktinis-identifikatorius.jpg",
  "path": "/images/savininko-hash/atsitiktinis-identifikatorius.jpg",
  "url": "https://serverio-adresas/images/savininko-hash/atsitiktinis-identifikatorius.jpg"
}
```

Programėlė po vieną siunčia pasirinktas nuotraukas, surenka `path` reikšmes į skelbimo `images` masyvą ir įrašo jį į Firestore. Rodant nuotraukas kelias sujungiamas su dabartiniu adresu iš `settings/imageServer`. Autoriaus ID serveris nustato iš prisijungimo žetono. Ištrynus skelbimą ar pašalinus jo nuotrauką redagavimo formoje, pats failas serveryje lieka.

Rankinis API bandymas su savo Firebase ID token (ne slaptažodžiu ir ne API key):

```powershell
$env:FIREBASE_ID_TOKEN = 'savo-trumpalaikis-id-token'
curl.exe -X POST http://localhost:3001/images -H "Authorization: Bearer $env:FIREBASE_ID_TOKEN" -F "image=@C:/kelias/nuotrauka.jpg"
```

## Failai ir ribos

Nuotraukos saugomos `uploads/<savininko-hash>/`. Nuotraukų Git neseka; serverio `.env` sąmoningai paliktas repozitorijoje. Perkraunant serverį nuotraukos išlieka. Ištrynus `uploads` jas prarasite; atsarginei kopijai išsaugoti šį aplanką.

Priimami JPEG, PNG ir WebP, numatyta riba – 10 MB vienam failui ir 40 megapikselių. Tikras failo turinys iškoduojamas, nuotrauka pasukama pagal EXIF, sumažinama iki 2000 × 2000 ribų ir paverčiama JPEG be metaduomenų. HEIC ir SVG nepalaikomi; telefonas turės pateikti suderinamą formatą. Vienu metu apdorojami iki 2 įkėlimų. Vienam IP iki 20 įkėlimų per minutę, bendrai 180 užklausų per minutę. Automatinio bendros disko vietos limito nėra.

Viešos nuotraukos pasiekiamos kiekvienam turinčiam jų adresą. Įkėlimas ir trynimas apsaugoti tikrinant Firebase JWT parašą, projekto ID, galiojimo laiką ir savininką. Privataus Admin rakto nėra, todėl momentinis sesijų atšaukimas ir paskyros blokavimo tikrinimas nenaudojami: jau išduotas žetonas gali veikti iki galiojimo pabaigos. Neįjungti jokio autentifikavimo apėjimo.

## Patikra

```powershell
npm run lint
npm test
```

Testai naudoja laikiną aplanką ir imituoja tik žetono tikrinimą; tikrų Firebase paskyrų, tunelio ar Firestore neliečia. Tikras įkėlimas ir nuotraukų peržiūra patikrinti dviem telefonais.
