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

**0.9.83-m9** (2026-12-18)

**Bahasa Melayu**

- Profil AllStarLink: jika pendaftaran nod tertangguh lebih 10 saat kerana RAM tidak mencukupi, Murai Net di latar diputuskan seketika supaya nod dapat didaftarkan, kemudian disambung semula secara automatik (selepas pendaftaran berjaya atau 60 saat). Ini hanya berlaku ketika nod belum berdaftar atau pendaftaran hampir luput, tidak semasa RX/TX, tidak dalam profil Murai Net, dan paling kerap sekali setiap 10 minit.

**English**

- AllStarLink profiles: if node registration has waited more than 10 seconds for memory, background Murai Net is disconnected briefly so the node can register, then reconnects automatically (after a successful registration or 60 seconds). This only happens while the node is unregistered or its registration is about to expire, never during RX/TX or in a Murai Net profile, and at most once every 10 minutes.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
