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

**0.9.85-m9** (2026-12-18)

**Bahasa Melayu**

- **WebUI kini dikemas kini melalui OTA.** Tekan **U** → Kemas kini: fail WebUI yang berubah turut dimuat turun, disahkan dan dipasang. Hanya fail web diganti; jadual RadioID dan cache nama nod yang disimpan di peranti tidak dipadam. Jika firmware sudah terkini tetapi WebUI lebih baharu, skrin Kemas kini memaparkan **WebUI**. Jika muat turun WebUI gagal, firmware dan WebUI lama kekal.
- **Tanda kemas kini kekal:** anak panah **↑** kuning di bar status sehingga versi baharu dipasang. Semakan automatik kini setiap 6 jam (sebelum ini sekali sehari).
- Kemas kini daripada 0.9.84-m9 atau lebih lama hanya memasang firmware; WebUI melalui OTA bermula pada kemas kini selepas 0.9.85-m9.

**English**

- **The WebUI now updates over the air.** Press **U** → Update: changed WebUI files are downloaded, verified and installed too. Only web files are replaced; the RadioID table and node name cache on the device are kept. If the firmware is current but the WebUI is newer, the Update screen shows **WebUI**. If a WebUI download fails, the old firmware and WebUI stay.
- **Persistent update mark:** an amber **↑** in the status bar until the new version is installed. Automatic checks now run every 6 hours (previously once a day).
- Updating from 0.9.84-m9 or older installs the firmware only; WebUI updates over the air start with releases after 0.9.85-m9.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
