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

**0.9.70-m9** (2026-12-16)

**Bahasa Melayu**

- Pada Cardputer ADV, tekan **A → Station location** untuk menyimpan, menyunting atau memadam lokasi tetap. Pilih **Send once** untuk menghantar sekali atau **Auto beacon: 30 min** untuk mengulang. Untuk berhenti, pilih **Location: beacon ON → Stop auto beacon**.
- **APRS → Lokasi stesen** di WebUI dan menu peranti berkongsi satu lokasi yang kekal selepas mula semula. **Simpan lokasi** tidak menghantar apa-apa. Sesiapa yang mempunyai akses WebUI boleh membaca lokasi tersimpan. Penghantaran yang disahkan menjadikan lokasi awam. Ulangan berhenti apabila APRS terputus atau peranti dimulakan semula.
- Di desktop, kad **Konsol** kini berada terus di bawah **Stesen** pada halaman **Sistem**. Susunan pada telefon kekal sama.
- [Naik taraf melalui USB](https://murainet.github.io/#pasang) untuk mendapatkan aplikasi dan WebUI yang sepadan. Sandarkan tetapan dan simpan CSV RadioID dahulu. Jangan pilih **Erase** semasa naik taraf. Import semula kenalan selepas pemasangan.

**English**

- On the Cardputer ADV, press **A → Station location** to save, edit or delete a fixed position. Choose **Send once** or **Auto beacon: 30 min**. To stop, select **Location: beacon ON → Stop auto beacon**.
- **APRS → Station location** in the WebUI and the device menu share one saved location across restarts. **Save location** does not transmit anything. Anyone with WebUI access can read the saved location. Confirming a transmission makes your location public. Repeating stops on APRS disconnect or restart.
- On desktop, the **Console** card now sits directly below **Station** on the **System** page. The phone layout keeps its original order.
- [Upgrade over USB](https://murainet.github.io/#pasang) to get the matching application and WebUI. Back up your settings and keep your RadioID CSV first. Leave **Erase** unchecked when upgrading. Reimport local contacts after installation.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
