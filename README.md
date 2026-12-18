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

**0.9.78-m9** (2026-12-18)

**Bahasa Melayu**

- Murai Net G59383 kini **pemantau sahaja** bagi nod AllStarLink 59383. Kekunci **M** dalam G59383 tidak memancar. Pantau G59383 dari mana-mana kumpulan dan profil seperti biasa melalui **Groups → Monitor G59383** atau WebUI.
- Pemilik nod boleh **Pautkan/Putuskan nod 59383** dan **Pautkan/Putuskan G1 ke 59383** daripada menu **Murai Net** pada profil Murai Net, atau butang pada kad Sambung pantas WebUI. Pelayan Pi hanya menerima arahan daripada peranti pemilik dan bermula tanpa pautan selepas dimulakan semula.
- Apabila G1 dipautkan, semua pengguna G1 mendengar aktiviti nod 59383, dan TX di G1 oleh pengguna berlesen Murai turut dipancar ke RF nod 59383. Menu dan WebUI memaparkan amaran apabila pautan ini aktif.

**English**

- Murai Net G59383 is now a **monitor only** for AllStarLink node 59383. **M** does not transmit in G59383. Monitor G59383 from any group and profile as before via **Groups → Monitor G59383** or the WebUI.
- The node owner can **Link/Unlink node 59383** and **Link/Unlink G1 to 59383** from the **Murai Net** menu in a Murai Net profile, or from the WebUI Quick connect card. The Pi server accepts these commands from the owner device only and starts unlinked after a restart.
- While G1 is linked, every G1 user hears node 59383 activity, and G1 speech from Murai-licensed users is also transmitted on node 59383 RF. The menu and WebUI show a warning while this link is active.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
