# Murai

**Malaysian Unified Radio Amateur Internetwork**

Laman panduan dan pemasang web untuk firmware Murai: radio internet genggam untuk pengendali radio amatur
(AllStarLink, IAX2, EchoLink, Murai Net, DMR dan YSF DN).

A guide and web installer for the Murai firmware: a handheld internet radio for amateur radio operators
(AllStarLink, IAX2, EchoLink, Murai Net, DMR and YSF DN).

- [Naik taraf tanpa memadam / Upgrade without erasing](https://murainet.github.io/cardputer.html#selenggara)
- [Tukar profil / Switch profile](https://murainet.github.io/cardputer.html#profil)
- [Kumpulan dan Parrot / Groups and Parrot](https://murainet.github.io/cardputer.html#murainet)
- [DMR, YSF DN & RadioID](https://murainet.github.io/cardputer.html#digital)
- [xombe 0.1.0 — MIT licence and patent notice](https://github.com/x0rro/xombe#patent-note)
- Laman / site: https://murainet.github.io/
- Panduan Cardputer / Cardputer guide: https://murainet.github.io/cardputer.html
- Peranti yang disokong / supported devices: Murai Cardputer (M5Stack Cardputer ADV); Murai rev B akan datang / coming
- Fail firmware / firmware files: `firmware/cardputer-adv/`
- Catatan perubahan / changelog: [CHANGELOG.md](CHANGELOG.md)
- Stesen Murai Net dalam talian / Murai Net stations online: http://murainet.duckdns.org/
- Pengendali / operator: 9M2IBR, brahym@gmail.com

<!-- versi:mula (dijana oleh publish_site.py daripada CHANGELOG.md; jangan sunting di sini) -->
## Versi semasa / Current version

**0.9.76-m9** (2026-12-17)

**Bahasa Melayu**

- Murai Digital untuk Cardputer ADV: tekan **V** di skrin utama untuk membuka **Voice Keyer**. Pilih suara lelaki atau perempuan dan mesej **CQ ringkas**, **CQ penuh** atau **Monitoring**. Pilih **Dengar dahulu** dan tekan **Enter** untuk mendengar melalui pembesar suara sahaja, tanpa TX. Tanda panggilan diambil daripada tetapan pemilik.
- Tekan **Q** pada papan kekunci Cardputer di skrin utama untuk memancar sekali melalui pautan AllStarLink, IAX2, EchoLink atau kumpulan utama Murai Net biasa yang sedia aktif. Tekan **Q** sekali lagi atau **Back** untuk berhenti. Jika PTT digunakan untuk berhenti, lepaskan dahulu sebelum menekan semula untuk bercakap. Tiada ulangan automatik.
- TX CQ memerlukan lesen yang disahkan dan saluran yang lapang. Fungsi ini tidak digunakan untuk DMR/YSF, panggilan peribadi, bilik ber-PIN, Parrot atau jambatan G59383. Untuk G59383, gunakan mikrofon dan kekunci **M** seperti biasa jika TX dibenarkan.
- Klip suara disertakan dalam aplikasi dan dibaca sedikit demi sedikit daripada memori flash. Tidak perlu memuat turun suara atau memasang semula WebUI. Arahan konsol **audio cqheap** memaparkan bacaan heap bebas sebelum, semasa (sampel terendah) dan selepas penggunaan.

**English**

- Murai Digital for Cardputer ADV: press **V** on Home to open **Voice Keyer**. Choose a male or female voice and a short CQ, full CQ or monitoring message. Select **Dengar dahulu** and press **Enter** for speaker-only preview without TX. The callsign comes from the owner settings.
- Press physical **Q** on Home to send once over an active AllStarLink, IAX2 or EchoLink connection or an ordinary primary Murai Net group. Press **Q** again or **Back** to stop. If you use PTT to stop, release it before pressing again to speak. No automatic repeats.
- CQ transmission requires a verified licence and an idle channel. Not for DMR/YSF, private calls, PIN rooms, Parrot or the G59383 bridge. On G59383, use the microphone and **M** as usual where transmission is allowed.
- Speech is streamed from flash as part of the application. No voice download or WebUI reinstall is needed. The **audio cqheap** console command shows free heap before, during (lowest sample) and after use.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
