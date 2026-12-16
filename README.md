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

**0.9.68-m9** (2026-12-16)

**Bahasa Melayu**

- Murai Digital untuk Cardputer ADV kini menggunakan 8,592 bait kurang RAM statik untuk paparan dan audio. Pendaftaran AllStarLink menggunakan tindanan TLS yang lebih kecil. Sebahagian kemas kini status web ditangguhkan sementara pendaftaran berlangsung.
- Buka **Sistem → Firmware** pada WebUI untuk melihat memori bebas, minimum sejak but dan blok bebas terbesar. Bacaan semasa diambil sebelum penyediaan data status, jadi angka WebUI versi lama tidak boleh dibandingkan secara langsung.
- Untuk mendapatkan aplikasi dan WebUI yang sepadan, gunakan [pemasang USB](https://murainet.github.io/#pasang). Sandarkan tetapan dan simpan CSV RadioID dahulu. Jangan pilih **Erase** semasa naik taraf. Import semula kenalan tempatan selepas pemasangan.

**English**

- Murai Digital on Cardputer ADV now uses 8,592 fewer bytes of static RAM for display and audio. AllStarLink registration uses a smaller TLS stack. Some web status updates wait until registration completes.
- Open **System → Firmware** in the WebUI to see free memory, the minimum since boot and the largest free block. Free memory is now sampled before preparing the status response, so readings from older WebUI versions are not directly comparable.
- Use the [USB installer](https://murainet.github.io/#pasang) to update the application and WebUI together. Back up settings and keep your RadioID CSV first. Leave **Erase** unchecked when upgrading. Reimport local contacts after installation.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
