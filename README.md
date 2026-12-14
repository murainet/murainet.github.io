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

**0.9.47-m9** (2026-12-14)

**Bahasa Melayu**

- Dibaiki: ikon sampul (mesej APRS belum dibaca) tidak kelihatan pada bar status apabila nama destinasi panjang,
  contohnya "EL *ECHOTEST*". Kini ikon amaran (sampul, kunci kekunci, senyap) dan penunjuk Murai Net sentiasa
  dipaparkan. Jika ruang sempit, angka peratus bateri disembunyikan dahulu (ikon bateri kekal), dan nama destinasi
  dipendekkan hanya jika masih tidak muat.
- Baharu: menu peranti mengikut mod profil aktif. Tahan `.` pada skrin utama membuka **ASL menu**, **IAX menu** atau
  **EL menu**, dan setiap menu hanya berisi perkara mod itu. Baris pertama ialah tindakan utama: **Connect**, yang
  bertukar kepada **Hang up** (atau **End call**) semasa panggilan.
  - AllStarLink dan IAX2: Connect, Call node, DTMF, Linked nodes, Default node.
  - EchoLink: Connect ke stesen profil, Enter station..., stesen kegemaran, dan **Default station** (baharu: stesen
    profil kini boleh ditukar pada peranti).
- Diubah: menu utama disusun semula mengikut kekerapan guna: menu mod profil aktif, APRS messages, **Profile #n**
  (senarai profil, dahulu Settings > Config profiles), Keypad lock, **Other modes** (menu mod yang bukan mod profil
  aktif), Settings, Quick setup, Key shortcuts, About. Settings dan menu Wi-Fi juga disusun semula; Reboot dan
  Factory reset kini di hujung. Baris "Reconnect" dibuang (guna Hang up, kemudian Connect).
- Baharu: pintasan papan kekunci dari skrin utama. **C** Connect atau Hang up, **A** APRS messages, **P** senarai
  profil, **1** hingga **9** aktifkan profil itu terus, **D** DTMF, **L** kunci kekunci, **S** Settings, **W** Wi-Fi,
  **H** senarai pintasan. Pintasan diabaikan semasa kekunci dikunci dan semasa PTT ditahan. C dan angka bertindak
  dengan satu tekanan tanpa pengesahan.

**English**

- Fixed: the envelope icon (unread APRS messages) was not shown in the status bar when the destination name was
  long, for example "EL *ECHOTEST*". The alert icons (envelope, keypad lock, mute) and the Murai Net indicator are
  now always shown. When space is tight the battery percentage number is hidden first (the battery icon stays), and
  the destination name is shortened only if it still does not fit.
- New: the device menu follows the active profile's mode. Holding `.` on the main screen opens the **ASL menu**,
  **IAX menu** or **EL menu**, and each menu holds only that mode's items. The first row is the main action:
  **Connect**, which becomes **Hang up** (or **End call**) during a call.
  - AllStarLink and IAX2: Connect, Call node, DTMF, Linked nodes, Default node.
  - EchoLink: Connect to the profile station, Enter station..., the favourite stations, and **Default station**
    (new: the profile station can now be changed on the device).
- Changed: the main menu is reordered by how often items are used: the active profile's mode menu, APRS messages,
  **Profile #n** (the profile list, formerly Settings > Config profiles), Keypad lock, **Other modes** (the mode
  menus other than the active profile's), Settings, Quick setup, Key shortcuts, About. Settings and the Wi-Fi menu
  are reordered too; Reboot and Factory reset are now at the end. The "Reconnect" row is gone (use Hang up, then
  Connect).
- New: keyboard shortcuts from the main screen. **C** Connect or Hang up, **A** APRS messages, **P** the profile
  list, **1** to **9** activate that profile at once, **D** DTMF, **L** keypad lock, **S** Settings, **W** Wi-Fi,
  **H** the shortcut list. Shortcuts are ignored while the keypad is locked and while PTT is held. C and the digits
  act on a single press without confirmation.

Semua perubahan / all changes: [CHANGELOG.md](CHANGELOG.md)
<!-- versi:tamat -->

Repo ini hanya mengandungi laman dan binari firmware. This repository holds the site and firmware binaries only.
