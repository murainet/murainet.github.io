# Murai

**Malaysian Unified Radio Amateur Internetwork**

Laman panduan dan pemasang web untuk firmware Murai: radio internet genggam untuk pengendali radio amatur
(AllStarLink, IAX2, EchoLink, Murai Net, DMR dan YSF DN).

A guide and web installer for the Murai firmware: a handheld internet radio for amateur radio operators
(AllStarLink, IAX2, EchoLink, Murai Net, DMR and YSF DN).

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

**0.9.56-m9** (2026-12-15)

**Bahasa Melayu**

- BrandMeister melalui ODTP kini pilihan dalam profil DMR. Pilih Sambungan → Tambah profil → DMR → BrandMeister · ODTP. Master lalai Malaysia: 5021, UDP 54006. Gunakan akaun aktif dan ID DMR tujuh digit anda sendiri, tanpa akhiran hotspot.
- Sambungan BrandMeister dimulakan secara manual. Sasaran awal ialah ID peribadi 9990 (Parrot). Memilih kumpulan bual menggunakan langganan, tanpa pancaran senyap. Ujian pelayan tiruan dan LAN lulus; operasi pada master BrandMeister sebenar belum disahkan.
- Termasuk tab profil, Persediaan Pantas dengan tanda panggilan dan Wi-Fi, dan Parrot Test Murai Net. Untuk mendapatkan pemilih rangkaian baharu, gunakan pemasang USB yang mengemas kini aplikasi dan WebUI bersama. Jika mengemas kini, jangan pilih padam. Sediakan CSV RadioID untuk mengimport semula kenalan selepas pemasangan.

**English**

- BrandMeister via ODTP is now a DMR profile option. Choose Connections → Add profile → DMR → BrandMeister · ODTP. The default master is Malaysia 5021, UDP 54006. Use your own active account and seven-digit DMR ID without a hotspot suffix.
- Connect to BrandMeister manually. The initial target is private ID 9990 (Parrot). Talkgroup selection uses a subscription without a silent transmission. Mock server and LAN tests passed; operation on a live BrandMeister master has not been verified.
- Includes profile tabs, callsign and Wi-Fi Quick Setup, and Murai Net Parrot Test. Use the USB installer to update the application and WebUI together for the new network selector. When upgrading, do not select erase. Keep your RadioID CSV to reimport contacts after installation.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
