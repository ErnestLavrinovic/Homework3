# Nuotraukų serveris

Atskiras Node.js serveris baldų nuotraukoms. Su mobiliąja programėle dar nesujungtas. Firebase Storage ir Blaze plano nereikia. Paskyros lieka Firebase Authentication, skelbimai – Firestore. Šis serveris nei skelbimų, nei profilių duomenų bazėje nekeičia.

## Paleidimas Windows kompiuteryje

Reikia Node.js 22 arba naujesnio. Terminale pereiti į `Homework3/server`:

```powershell
npm ci
Copy-Item .env.example .env
npm start
```

Naršyklėje atidaryti `http://localhost:3001/health`. Atsakymas: `{"status":"ok"}`. Stabdyti su Ctrl+C. `npm run dev` automatiškai perkrauna serverį pakeitus kodą.

`.env` yra atskiras nuo mobiliosios programėlės `.env`. Projekto ID jau pateiktas šablone – patikrinti, kad jis sutampa su Firebase projekto ID. Privataus rakto ar service account JSON nereikia. Pirmam tikram vartotojo žetonui patikrinti serveriui reikia interneto: atsisiunčiami vieši Google parašo raktai ir vėliau kaupiami podėlyje.

## Telefonas kitame tinkle (atsiskaitymui)

Paleisti serverį, kitame terminale paleisti įdiegtą `cloudflared`:

```powershell
cloudflared tunnel --url http://localhost:3001
```

Gautą HTTPS adresą įrašyti į serverio `.env`:

```dotenv
PUBLIC_BASE_URL=https://gautas-adresas.trycloudflare.com
```

Perkrauti tik Node serverį, tunelį palikti veikiantį. Patikrinti `https://gautas-adresas.trycloudflare.com/health` telefonu su išjungtu Wi-Fi. Maršrutizatoriaus portų atverti nereikia. Serveris ir tunelis turi veikti, kompiuteris negali užmigti.

Quick Tunnel adresas pasikeičia paleidus naują tunelį: seni absoliutūs nuotraukų URL tada nebeveiks. Ilgesniam naudojimui reikia pastovaus tunelio adreso. Serverio atsakyme taip pat yra santykinis `path`, kurį vėliau galima jungti su aktualiu serverio adresu. Tunelis čia automatiškai neįdiegtas ir nepaleistas.

Tam pačiam Wi-Fi galima vietoje tunelio naudoti `HOST=0.0.0.0` ir `PUBLIC_BASE_URL=http://KOMPIUTERIO_LAN_IP:3001`. Windows ugniasienėje gali reikėti leisti Node privačiame tinkle. Telefonui `localhost` reiškia patį telefoną. Mobiliems buildams patikimiau naudoti HTTPS tunelį.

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

Vėliau mobilioji programėlė po vieną išsiųs pasirinktas nuotraukas, surinks `url` reikšmes į skelbimo `images` masyvą ir įrašys jį į Firestore. Autoriaus ID serveris nustato iš patikrinto žetono, o ne kliento formos. Nepavykus išsaugoti skelbimo programėlė turės pašalinti jau įkeltas nuotraukas per DELETE. Ši integracija dar neįgyvendinta.

Rankinis API bandymas su savo Firebase ID token (ne slaptažodžiu ir ne API key):

```powershell
$env:FIREBASE_ID_TOKEN = 'savo-trumpalaikis-id-token'
curl.exe -X POST http://localhost:3001/images -H "Authorization: Bearer $env:FIREBASE_ID_TOKEN" -F "image=@C:/kelias/nuotrauka.jpg"
```

## Failai ir ribos

Nuotraukos saugomos `uploads/<savininko-hash>/`. Failų ir `.env` Git neseka. Perkraunant serverį nuotraukos išlieka. Ištrynus `uploads` jas prarasite; atsarginei kopijai išsaugoti šį aplanką.

Priimami JPEG, PNG ir WebP, numatyta riba – 10 MB vienam failui ir 40 megapikselių. Tikras failo turinys iškoduojamas, nuotrauka pasukama pagal EXIF, sumažinama iki 2000 × 2000 ribų ir paverčiama JPEG be metaduomenų. HEIC ir SVG nepalaikomi; telefonas turės pateikti suderinamą formatą. Vienu metu apdorojami iki 2 įkėlimų. Vienam IP iki 20 įkėlimų per minutę, bendrai 180 užklausų per minutę. Automatinio bendros disko vietos limito nėra.

Viešos nuotraukos pasiekiamos kiekvienam turinčiam jų adresą. Įkėlimas ir trynimas apsaugoti tikrinant Firebase JWT parašą, projekto ID, galiojimo laiką ir savininką. Privataus Admin rakto nėra, todėl momentinis sesijų atšaukimas ir paskyros blokavimo tikrinimas nenaudojami: jau išduotas žetonas gali veikti iki galiojimo pabaigos. Neįjungti jokio autentifikavimo apėjimo.

## Patikra

```powershell
npm run lint
npm test
```

Testai naudoja laikiną aplanką ir imituoja tik žetono tikrinimą; tikrų Firebase paskyrų, tunelio ar Firestore neliečia. Tikras prisijungimas ir telefono failo įkėlimas dar turi būti išbandyti prijungus programėlę.
