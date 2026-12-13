# Catatan perubahan / Changelog

Firmware Murai untuk Murai Cardputer (M5Stack Cardputer ADV). Versi terbaharu di atas.
Murai firmware for the Murai Cardputer (M5Stack Cardputer ADV). Newest version first.

Pasang atau kemas kini / install or update: https://murainet.github.io/

## 0.9.39-m9 (2026-12-13)

**Bahasa Melayu**

- Kunci lesen peranti kini kekal selepas Factory reset. Semua tetapan lain (Wi-Fi, akaun, profil) tetap dipadam.
  Untuk membuang kunci: butang "Buang kunci" pada kad Lesen.

**English**

- The device licence key now survives a Factory reset. Every other setting (Wi-Fi, accounts, profiles) is still
  erased. To remove the key: the "Remove key" button on the Licence card.

## 0.9.38-m9 (2026-12-13)

**Bahasa Melayu**

- Meter aras pada skrin panggilan kini jalur VU digital bersegmen selebar skrin: 43 segmen nipis (kira-kira 1.2 dB
  setiap satu), hijau hingga -18 dBFS, ambar hingga -9 dBFS, merah di atasnya. Lebarnya tetap dan tidak lagi berubah
  mengikut teks pemasa.
- Meter lebih peka: naik serta-merta, turun 30 dB sesaat, dan segmen tertinggi ditahan selama 1 saat. Skrin dilukis
  semula 20 kali sesaat semasa bercakap (dahulu 5), dan puncak di antara dua lukisan tidak lagi terlepas.

**English**

- The level meter on the call screen is now a segmented digital VU strip across the full screen width: 43 thin
  segments (about 1.2 dB each), green up to -18 dBFS, amber up to -9 dBFS, red above that. Its width is fixed and no
  longer changes with the timer text.
- The meter is more responsive: instant attack, a 30 dB per second fall, and the highest segment is held for
  1 second. The screen redraws 20 times a second while talking (5 before), and peaks between two redraws are no
  longer missed.

## 0.9.37-m9 (2026-12-13)

**Bahasa Melayu**

- Lesen peranti: memancar kini memerlukan lesen (RM50 untuk satu peranti, bayar sekali). Tanpa lesen, peranti
  mendengar sahaja dalam semua mod.
- Percubaan: peranti tanpa lesen boleh bercakap di Murai Net selama 10 minit (jumlah masa bercakap, sekali sahaja bagi
  setiap peranti). Dalam mod AllStarLink, IAX2 dan EchoLink, PTT dikunci sehingga peranti berlesen.
- Kad "Lesen" baharu pada halaman Sistem antara muka web: keadaan lesen, baki masa percubaan, DuitNow QR, butang
  WhatsApp dengan mesej yang siap diisi (ID peranti, tanda panggilan, versi), dan kotak untuk mengaktifkan kunci.
  Pautan `http://<peranti>/#lesen=KUNCI` daripada penjual mengaktifkan kunci dengan satu ketikan.
- Kunci terikat pada ID peranti. Pelayan Murai Net mengesahkannya sekali (perlu internet); selepas itu lesen kekal
  aktif walaupun tanpa internet.
- Skrin About menunjukkan keadaan lesen. Arahan konsol `status` mempunyai baris `lesen`.

**English**

- Device licence: transmitting now needs a licence (RM50 for one device, paid once). Without a licence the device
  only listens, in every mode.
- Trial: an unlicensed device can talk on Murai Net for 10 minutes (total talk time, once per device). In AllStarLink,
  IAX2 and EchoLink modes, PTT stays locked until the device is licensed.
- New "Licence" card on the System page of the web interface: licence state, trial time left, DuitNow QR, a WhatsApp
  button with a message already filled in (device ID, callsign, version), and a box to activate the key. A
  `http://<device>/#lesen=KEY` link from the seller activates the key with one tap.
- The key is tied to the device ID. The Murai Net server confirms it once (internet needed); after that the licence
  stays active even without internet.
- The About screen shows the licence state. The `status` console command has a `lesen` line.

## 0.9.36-m9 (2026-12-13)

**Bahasa Melayu**

- Kad Sambung pantas pada antara muka web direka semula: tab Semua / AllStarLink / EchoLink, senarai yang boleh
  dilipat, satu butang "+ Tambah", dan dialog "Urus" untuk menyusun, menyembunyikan, menamakan semula atau membuang
  entri.
- Meter aras pada skrin panggilan kini berbingkai dan berzon: hijau hingga -18 dBFS, ambar hingga -9 dBFS, merah di
  atasnya (audio terlalu kuat).
- Tetapan baharu "Kembali ke skrin utama selepas": menu yang dibiarkan terbuka ditutup sendiri (lalai 30 saat; boleh
  dimatikan). Pada peranti: Settings > Display > Menu timeout.
- Senarai "Linked nodes" menatal satu baris bagi setiap tekanan.

**English**

- The Quick connect card on the web interface was redesigned: All / AllStarLink / EchoLink tabs, a collapsible list,
  a single "+ Add" button, and a "Manage" dialog to reorder, hide, rename or remove entries.
- The level meter on the call screen now has a frame and zones: green up to -18 dBFS, amber up to -9 dBFS, red above
  that (audio too loud).
- New setting "Return to main screen after": a menu left open closes by itself (30 seconds by default; can be turned
  off). On the device: Settings > Display > Menu timeout.
- The "Linked nodes" list scrolls one row per key press.

## 0.9.35-m9 (2026-12-13)

**Bahasa Melayu**

- Tulisan "murai" pada logo kini memakai fon Fredoka Bold, pada skrin peranti dan antara muka web.

**English**

- The "murai" wordmark in the logo now uses the Fredoka Bold typeface, on the device screen and the web interface.

## 0.9.34-m9 (2026-12-13)

Terbitan awam pertama. First public release.

**Bahasa Melayu**

- Beeper: bip kekunci dan bip status dengan kelantangan sendiri.
- Terkandung dalam terbitan ini: AllStarLink (akaun atau nod sendiri), IAX2 terus ke pelayan, EchoLink melalui
  proksi, Murai Net, 10 profil konfigurasi, DTMF, pengurangan hingar mikrofon, roger beep, LED status berwarna,
  antara muka web dwibahasa dengan kata laluan, dan persediaan pantas.

**English**

- Beeper: key beeps and status beeps with their own volume.
- Included in this release: AllStarLink (account or own node), IAX2 straight to a server, EchoLink through a proxy,
  Murai Net, 10 configuration profiles, DTMF, microphone noise reduction, roger beep, a coloured status LED, a
  bilingual web interface with a password, and quick setup.

## Sebelum terbitan awam / Before the public release

Versi pembangunan, tidak diterbitkan di sini. Development versions, not published here.

| Versi / Version | Ciri utama | Main feature |
|---|---|---|
| 0.9.29 - 0.9.33 | LED status berwarna; penunjuk Murai Net pada bar status | Coloured status LED; Murai Net indicator in the status bar |
| 0.9.18 - 0.9.28 | Murai Net: sentiasa bersambung, kekunci PTT kedua | Murai Net: always connected, second PTT key |
| 0.9.17 | Mod IAX2 penuh: pendaftaran dan panggilan masuk | Full IAX2 mode: registration and incoming calls |
| 0.9.7 - 0.9.16 | EchoLink: codec GSM, proksi, direktori, panggilan keluar, kegemaran | EchoLink: GSM codec, proxy, directory, outgoing calls, favourites |
| 0.9.6 | 10 profil konfigurasi | 10 configuration profiles |
| 0.9.5 | Kata laluan antara muka web | Web interface password |
| 0.9.4 | Ofset UTC dan masa tempatan | UTC offset and local time |
| 0.9.2 - 0.9.3 | Pengurangan hingar mikrofon; togol dalam menu Audio | Microphone noise reduction; toggles in the Audio menu |
| 0.9.1 | Roger beep | Roger beep |
