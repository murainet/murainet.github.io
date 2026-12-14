# Murai

**Malaysian Unified Radio Amateur Internetwork**

Laman panduan dan pemasang web untuk firmware Murai: radio internet genggam untuk pengendali radio amatur
(AllStarLink, IAX2, EchoLink dan Murai Net).

A guide and web installer for the Murai firmware: a handheld internet radio for amateur radio operators
(AllStarLink, IAX2, EchoLink and Murai Net).

- Laman / site: https://murainet.github.io/
- Panduan Cardputer / Cardputer guide: https://murainet.github.io/cardputer.html
- Peranti yang disokong / supported devices: Murai Cardputer (M5Stack Cardputer ADV); Murai rev B akan datang / coming
- Fail firmware / firmware files: `firmware/cardputer-adv/`
- Catatan perubahan / changelog: [CHANGELOG.md](CHANGELOG.md)
- Stesen Murai Net dalam talian / Murai Net stations online: http://murainet.duckdns.org/
- Pengendali / operator: 9M2IBR, brahym@gmail.com

<!-- versi:mula (dijana oleh publish_site.py daripada CHANGELOG.md; jangan sunting di sini) -->
## Versi semasa / Current version

**0.9.46-m9** (2026-12-14)

**Bahasa Melayu**

- Baharu: mesej APRS terus pada peranti, tanpa pelayar. Menu utama kini ada **APRS messages** (bilangan mesej belum
  dibaca ditunjukkan di sebelahnya):
  - **Inbox**: senarai mesej diterima (sampul = belum dibaca). OK membuka mesej penuh dengan pengirim dan masa;
    Atas/Bawah beralih ke mesej lain; OK sekali lagi untuk membalas. "Clear inbox" mengosongkannya.
  - **Write message**: taip tanda panggilan penerima (contoh 9M2ABC-7), kemudian teks hingga 67 aksara.
  - **Check in to a net**: pilih APRSThursday, Hamfinity, CQDX atau APRSMY dan sahkan; baris "Text" menukar teks
    daftar masuk.
  - **Sent messages**: mesej dihantar dengan keadaannya (sedang dihantar, diterima, tiada ack, ditolak); OK untuk
    menulis lagi kepada stesen yang sama.
  - **APRS: on/off** dan **My call** menghidupkan APRS dan menetapkan tanda panggilan-SSID pada peranti.
  Mesej yang ditulis semasa APRS belum dalam talian dibariskan dan dihantar apabila sambungan pulih.
- Dibaiki: arahan konsol `aprs on` / `aprs off` kini disimpan; sebelum ini ia kembali kepada nilai lama selepas
  peranti dihidupkan semula.

**English**

- New: APRS messages on the device itself, no browser needed. The main menu now has **APRS messages** (the number
  of unread messages is shown next to it):
  - **Inbox**: received messages (envelope = unread). OK opens the full message with its sender and time; Up/Down
    moves to the other messages; OK again to reply. "Clear inbox" empties it.
  - **Write message**: type the destination callsign (for example 9M2ABC-7), then up to 67 characters of text.
  - **Check in to a net**: pick APRSThursday, Hamfinity, CQDX or APRSMY and confirm; the "Text" row changes the
    check-in text.
  - **Sent messages**: sent messages with their state (sending, delivered, no ack, rejected); OK writes again to
    the same station.
  - **APRS: on/off** and **My call** turn APRS on and set the callsign-SSID on the device.
  A message written while APRS is not online is queued and sent when the connection returns.
- Fixed: the console commands `aprs on` / `aprs off` are now saved; before, the setting returned to its old value
  after a restart.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
