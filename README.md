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
- Manual pengguna / user manual (PDF, Bahasa Melayu): https://murainet.github.io/manual/Manual-Murai-Cardputer-ADV.pdf
- Peranti yang disokong / supported devices: Murai Cardputer (M5Stack Cardputer ADV); Murai rev B akan datang / coming
- Fail firmware / firmware files: `firmware/cardputer-adv/`
- Catatan perubahan / changelog: [CHANGELOG.md](CHANGELOG.md)
- Stesen Murai Net dalam talian / Murai Net stations online: http://murainet.duckdns.org/
- Pengendali / operator: 9M2IBR, brahym@gmail.com

<!-- versi:mula (dijana oleh publish_site.py daripada CHANGELOG.md; jangan sunting di sini) -->
## Versi semasa / Current version

**0.9.91-m9** (2026-12-26)

**Bahasa Melayu**

- **Kemas kini tidak lagi gagal kerana "RAM tidak cukup" apabila halaman web terbuka.** Log Konsol kini dihantar hanya kepada halaman **Sistem** yang sedang dibuka, secara berkelompok. Jika memori sempit seketika, semakan kemas kini menunggu sehingga 12 saat dan bukannya terus gagal.
- Keluaran arahan panjang seperti `help` di Konsol web tidak lagi kehilangan baris.

**English**

- **Updates no longer fail with "RAM tidak cukup" (not enough RAM) while web pages are open.** Console logs are now sent only to an open **System** page, in batches. If memory is briefly short, an update check waits up to 12 seconds instead of failing at once.
- Long command output such as `help` no longer loses lines in the web Console.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
