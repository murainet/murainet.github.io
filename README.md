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

**0.9.75-m9** (2026-12-17)

**Bahasa Melayu**

- Murai Digital untuk Cardputer ADV boleh menyemak versi melalui Wi-Fi atau hotspot telefon. Tekan **U** di skrin utama atau pilih **Settings → Kemas kini**. Semakan automatik tidak memasang apa-apa.
- Jika ada versi baharu, pilih **Kemas kini** dengan kekunci **;** atau **.** dan tekan **Enter** pada Cardputer. **Nanti** ialah pilihan asal. Tamatkan panggilan dan putuskan pautan DMR/YSF sebelum memasang. Jangan matikan peranti semasa pemasangan.
- Muat turun melalui HTTPS. Murai menyemak tandatangan digital, jenis peranti, nombor versi, saiz dan SHA-256. Kemas kini Internet menulis aplikasi sahaja, bukan WebUI, tetapan atau kenalan RadioID.
- Versi lama perlu dinaik taraf sekali melalui [pemasang USB](https://murainet.github.io/#pasang) atau muat naik aplikasi secara manual jika WebUI sudah sepadan. [Panduan dan sandaran](https://murainet.github.io/cardputer.html#selenggara).
- Paparan RX dan TX Murai Net kini meringkaskan destinasi dan tanda panggilan. Akses TX tertakluk kepada kebenaran pelayan.

**English**

- Murai Digital for Cardputer ADV checks for updates over Wi-Fi or a phone hotspot. Press **U** on the home screen or select **Settings → Kemas kini**. Automatic checks never install an update.
- Select **Kemas kini** with **;** or **.**, then press **Enter** on the device. **Nanti** (later) is the default. End calls and disconnect DMR/YSF links first. Keep the unit powered.
- HTTPS downloads use signed metadata, board, version, length and SHA-256 checks. Only the app is written, not the WebUI, user settings or RadioID contacts.
- Earlier builds require a one-time [USB upgrade](https://murainet.github.io/#pasang) or a manual app upload if the WebUI is compatible. [Upgrade and backup notes](https://murainet.github.io/cardputer.html#selenggara).
- Shorter Murai Net RX/TX labels. Talk permissions remain under server control.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
