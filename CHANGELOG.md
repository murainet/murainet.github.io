# Catatan perubahan / Changelog

Firmware Murai untuk Murai Cardputer (M5Stack Cardputer ADV). Versi terbaharu di atas.
Murai firmware for the Murai Cardputer (M5Stack Cardputer ADV). Newest version first.

Pasang atau kemas kini / install or update: https://murainet.github.io/

## 0.9.92-m9 (2026-12-26)

**Bahasa Melayu**

- **Papan markah Morse mingguan** di http://murainet.duckdns.org/#morse: kedudukan Race minggu ini di Kelab Morse (G73), bermula semula setiap Isnin. Nama anda hanya disenaraikan jika anda memilihnya: Murai Net → **Morse** → **Online: G73** → **Weekly board: on**. Untuk menyembunyikannya, matikan pilihan itu dan buka semula mana-mana bilik.

**English**

- **Weekly Morse leaderboard** at http://murainet.duckdns.org/#morse: this week's Race standings in Kelab Morse (G73), starting again every Monday. Your name is listed only if you choose it: Murai Net → **Morse** → **Online: G73** → **Weekly board: on**. To hide it, turn the option off and open any room again.

## 0.9.91-m9 (2026-12-26)

**Bahasa Melayu**

- **Kemas kini tidak lagi gagal kerana "RAM tidak cukup" apabila halaman web terbuka.** Log Konsol kini dihantar hanya kepada halaman **Sistem** yang sedang dibuka, secara berkelompok. Jika memori sempit seketika, semakan kemas kini menunggu sehingga 12 saat dan bukannya terus gagal.
- Keluaran arahan panjang seperti `help` di Konsol web tidak lagi kehilangan baris.

**English**

- **Updates no longer fail with "RAM tidak cukup" (not enough RAM) while web pages are open.** Console logs are now sent only to an open **System** page, in batches. If memory is briefly short, an update check waits up to 12 seconds instead of failing at once.
- Long command output such as `help` no longer loses lines in the web Console.

## 0.9.90-m9 (2026-12-26)

**Bahasa Melayu**

- **Belajar dan main Morse:** pada profil Murai Net, tekan **C** → **Morse**. **Learn** mengajar 40 pelajaran (kaedah Koch) dan mengingati kemajuan anda. Permainan solo: **Letter chase**, **Call hunt** dan **Echo**. Semuanya percuma dan tidak memancar.
- **Send practice:** hantar Morse dengan **Space** (kunci lurus) atau **F** dan **J** (titik dan garis). Skrin membandingkan irama anda dengan irama sebenar.
- **Kelab Morse (G73):** kumpulan baharu Murai Net. **Race** (lumba meneka tanda panggilan), **Send & guess** (teka perkataan yang dihantar pemain lain) dan **CW chat**. Bermain dan meneka percuma; menghantar Morse atau suara memerlukan lesen peranti atau percubaan 10 minit. Semua pemain memerlukan versi ini.
- **Paddle atau kunci luaran** pada port Grove, dalam skrin Morse sahaja: wayar putih (G1) = titik, kuning (G2) = garis, hitam = GND. **Jangan sambung wayar merah (5 V).** Sambungkan kunci mekanikal sahaja. Jenis kunci dikesan sendiri; tukar di Morse settings → **Grove key**.
- Kemas kini melalui Wi-Fi (tekan **U**) atau Web Flasher tanpa memadam. Pada M5Launcher, pilih **Update**, bukan **Install**.

**English**

- **Learn and play Morse:** in a Murai Net profile, press **C** → **Morse**. **Learn** teaches 40 lessons (Koch method) and remembers your progress. Solo games: **Letter chase**, **Call hunt** and **Echo**. All free, and nothing is transmitted.
- **Send practice:** send Morse with **Space** (straight key) or **F** and **J** (dot and dash). The screen compares your rhythm with the ideal one.
- **Kelab Morse (G73):** a new Murai Net group. **Race** (copy callsigns against others), **Send & guess** (guess the word another player sends) and **CW chat**. Playing and guessing are free; sending Morse or voice needs a device licence or the 10-minute trial. Every player needs this version.
- **External paddle or key** on the Grove port, in the Morse screens only: white wire (G1) = dot, yellow (G2) = dash, black = GND. **Do not connect the red wire (5 V).** Connect a mechanical key only. The key type is detected automatically; change it in Morse settings → **Grove key**.
- Update over Wi-Fi (press **U**) or with the Web Flasher without erasing. On M5Launcher, choose **Update**, not **Install**.

## 0.9.88-m9 (2026-12-25)

**Bahasa Melayu**

- **Dua cara pemasangan:** pemasang web seperti biasa, atau satu fail `.bin` untuk **M5Launcher** (3.1.0 atau lebih baharu) yang dipasang dari kad SD. Untuk kemas kini kemudian, pilih **Update** di Launcher, bukan **Install**.
- Jika dipasang melalui M5Launcher, versi baharu Murai dipasang melalui Launcher. Murai masih memaklumkan versi baharu dan boleh mengemas kini WebUI sendiri, tetapi tidak menulis aplikasi supaya aplikasi lain dalam Launcher tidak rosak.
- Tiada perubahan pada susun atur atau cara kemas kini bagi pemasangan web.

**English**

- **Two ways to install:** the web installer as before, or a single `.bin` file for **M5Launcher** (3.1.0 or newer) installed from an SD card. For later updates, choose **Update** in Launcher, not **Install**.
- When installed with M5Launcher, new Murai versions are installed from Launcher. Murai still announces new versions and can update its own WebUI, but it does not write the app, so other apps in Launcher are not damaged.
- No change to the layout or update process for web installs.

## 0.9.87-m9 (2026-12-18)

**Bahasa Melayu**

- **Last heard Murai Net:** Murai Net (**C**) → **Last heard** menyenaraikan 10 stesen terakhir, termasuk pancaran anda sendiri. Satu baris setiap stesen; pancaran terbaharu menggantikan rekod lama stesen yang sama dan dipindahkan ke atas. Audio nod 59383 direkod mengikut nod sumber (contohnya 55553 atau EL 453447). Tekan **Enter** untuk butiran: kumpulan, nama/lokasi nod, masa, tempoh dan bilangan pancaran. **Clear list** untuk mengosongkan.
- Senarai disimpan kekal dan kekal selepas peranti dimulakan semula. WebUI memaparkan senarai yang sama pada kad Sambung pantas Murai Net.

**English**

- **Murai Net Last heard:** Murai Net (**C**) → **Last heard** lists the last 10 stations, including your own transmissions. One row per station; the newest transmission replaces that station's older record and moves it to the top. Node 59383 audio is recorded by source node (for example 55553 or EL 453447). Press **Enter** for details: group, node name/location, time, duration and number of transmissions. **Clear list** empties it.
- The list is saved and survives a restart. The WebUI shows the same list on the Murai Net Quick connect card.

## 0.9.86-m9 (2026-12-18)

**Bahasa Melayu**

- Skrin RX nod 59383: apabila stesen **EchoLink** yang terpaut ke nod bercakap (contohnya aplikasi EchoLink di telefon), skrin kini memaparkan **RX G1 > EL 453447** dan tanda panggilan EchoLink dengan label EchoLink, bukan nombor 3453447 tanpa nama. Memerlukan kemas kini pelayan Murai Net di Pi.

**English**

- Node 59383 RX screen: when a linked **EchoLink** station talks (for example the EchoLink phone app), the screen now shows **RX G1 > EL 453447** and the EchoLink callsign with an EchoLink label, instead of an unnamed 3453447. Needs the updated Murai Net server on the Pi.

## 0.9.85-m9 (2026-12-18)

**Bahasa Melayu**

- **WebUI kini dikemas kini melalui OTA.** Tekan **U** → Kemas kini: fail WebUI yang berubah turut dimuat turun, disahkan dan dipasang. Hanya fail web diganti; jadual RadioID dan cache nama nod yang disimpan di peranti tidak dipadam. Jika firmware sudah terkini tetapi WebUI lebih baharu, skrin Kemas kini memaparkan **WebUI**. Jika muat turun WebUI gagal, firmware dan WebUI lama kekal.
- **Tanda kemas kini kekal:** anak panah **↑** kuning di bar status sehingga versi baharu dipasang. Semakan automatik kini setiap 6 jam (sebelum ini sekali sehari).
- Kemas kini daripada 0.9.84-m9 atau lebih lama hanya memasang firmware; WebUI melalui OTA bermula pada kemas kini selepas 0.9.85-m9.

**English**

- **The WebUI now updates over the air.** Press **U** → Update: changed WebUI files are downloaded, verified and installed too. Only web files are replaced; the RadioID table and node name cache on the device are kept. If the firmware is current but the WebUI is newer, the Update screen shows **WebUI**. If a WebUI download fails, the old firmware and WebUI stay.
- **Persistent update mark:** an amber **↑** in the status bar until the new version is installed. Automatic checks now run every 6 hours (previously once a day).
- Updating from 0.9.84-m9 or older installs the firmware only; WebUI updates over the air start with releases after 0.9.85-m9.

## 0.9.84-m9 (2026-12-18)

**Bahasa Melayu**

- Preset sambung pantas mengikut mod: **AllStarLink** – Parrot 55553, 9M4RBC Genting (673061), 9M2IBR Kuala Selangor (59383); **EchoLink** – \*ECHOTEST\*, 9M4GIR-L, 9M4GIR; **YSF** – Malaysia-Net; **DMR** – Parrot 9990. Peranti baharu menerimanya terus. Senarai yang masih mengandungi entri kilang lama sahaja dikemas kini sendiri; senarai yang pernah disunting tidak disentuh.
- WebUI → Tetapan → **Senarai sambung pantas**: **Eksport** semua senarai (AllStarLink, EchoLink, DTMF, IAX2, kegemaran Murai Net, YSF, DMR) dalam satu fail, dan **Import** fail daripada pengguna lain. Import hanya menambah entri baharu; entri yang sudah ada diabaikan. Fail tidak mengandungi kata laluan, kunci lesen atau Wi-Fi. (Memerlukan WebUI baharu: pasang melalui Web Flasher.)

**English**

- Quick connect presets per mode: **AllStarLink** – Parrot 55553, 9M4RBC Genting (673061), 9M2IBR Kuala Selangor (59383); **EchoLink** – \*ECHOTEST\*, 9M4GIR-L, 9M4GIR; **YSF** – Malaysia-Net; **DMR** – Parrot 9990. New devices get them immediately. Lists that still hold only the old factory entry are updated; lists you edited are left alone.
- WebUI → Settings → **Quick connect lists**: **Export** every list (AllStarLink, EchoLink, DTMF, IAX2, Murai Net favourites, YSF, DMR) to one file and **Import** a file from another user. Import only adds new entries; existing entries are skipped. The file contains no passwords, licence keys or Wi-Fi. (Needs the new WebUI: install with the Web Flasher.)

## 0.9.83-m9 (2026-12-18)

**Bahasa Melayu**

- Profil AllStarLink: jika pendaftaran nod tertangguh lebih 10 saat kerana RAM tidak mencukupi, Murai Net di latar diputuskan seketika supaya nod dapat didaftarkan, kemudian disambung semula secara automatik (selepas pendaftaran berjaya atau 60 saat). Ini hanya berlaku ketika nod belum berdaftar atau pendaftaran hampir luput, tidak semasa RX/TX, tidak dalam profil Murai Net, dan paling kerap sekali setiap 10 minit.

**English**

- AllStarLink profiles: if node registration has waited more than 10 seconds for memory, background Murai Net is disconnected briefly so the node can register, then reconnects automatically (after a successful registration or 60 seconds). This only happens while the node is unregistered or its registration is about to expire, never during RX/TX or in a Murai Net profile, and at most once every 10 minutes.

## 0.9.82-m9 (2026-12-18)

**Bahasa Melayu**

- Skrin RX nod 59383: nombor, tanda panggilan dan lokasi nod yang sedang bercakap kini dikemas kini sepanjang pancaran. Sebelum ini peranti hanya membaca maklumat pada paket pertama, ketika nod sumber biasanya belum dikenal pasti, lalu terus memaparkan 59383.

**English**

- Node 59383 RX screen: the number, callsign and location of the talking node now update during the transmission. Previously the device only read them from the first packet, before the source node was usually known, and kept showing 59383.

## 0.9.81-m9 (2026-12-18)

**Bahasa Melayu**

- Skrin RX nod 59383: baris di bawah **RX G1 > nod** kini memaparkan tanda panggilan dan lokasi nod seperti senarai AllStarLink, contohnya **Parrot+ - Plano, TX**, bukan frekuensi.

**English**

- Node 59383 RX screen: the line below **RX G1 > node** now shows the node callsign and location as listed by AllStarLink, for example **Parrot+ - Plano, TX**, instead of the frequency.

## 0.9.80-m9 (2026-12-18)

**Bahasa Melayu**

- Skrin panggilan Murai Net: tanda panggilan dan nombor kumpulan dipaparkan dengan fon baharu **Saira Semi Condensed** (17 px) yang lebih kemas. Tanda panggilan yang terlalu panjang masih beralih ke fon kecil.
- Audio nod AllStarLink 59383 (G1 dipautkan atau pantauan G59383): baris **RX G1 > 55553** memaparkan nombor nod yang sedang bercakap, dan baris di bawahnya memaparkan tanda panggilan serta nama nod tersebut. Maklumat ini memerlukan pelayan Murai Net yang dikemas kini; jika nod tidak diketahui, paparan kekal seperti biasa.

**English**

- Murai Net call screen: callsigns and group numbers use a new, cleaner **Saira Semi Condensed** font (17 px). Very long callsigns still fall back to the small font.
- Audio from AllStarLink node 59383 (linked G1 or a G59383 monitor): the **RX G1 > 55553** line shows the node that is talking, with its callsign and node name on the line below. This needs an updated Murai Net server; if the node is unknown the screen stays as before.

## 0.9.79-m9 (2026-12-18)

**Bahasa Melayu**

- Menu **Murai Net** pada Cardputer disusun semula: baris status di atas dan berwarna (hijau dalam talian, sian nod 59383 dipautkan, kuning amaran G1 ke RF, kelabu tidak dipautkan). Baris status tidak boleh dipilih; kursor terus ke pilihan seperti **Connect/Disconnect**, **Groups** dan kawalan Link/Unlink pemilik.

**English**

- The Cardputer **Murai Net** menu is reorganised: coloured status rows at the top (green online, cyan node 59383 linked, amber G1-to-RF warning, grey unlinked). Status rows cannot be selected; the cursor moves between actions such as **Connect/Disconnect**, **Groups** and the owner Link/Unlink controls.

## 0.9.78-m9 (2026-12-18)

**Bahasa Melayu**

- Murai Net G59383 kini **pemantau sahaja** bagi nod AllStarLink 59383. Kekunci **M** dalam G59383 tidak memancar. Pantau G59383 dari mana-mana kumpulan dan profil seperti biasa melalui **Groups → Monitor G59383** atau WebUI.
- Pemilik nod boleh **Pautkan/Putuskan nod 59383** dan **Pautkan/Putuskan G1 ke 59383** daripada menu **Murai Net** pada profil Murai Net, atau butang pada kad Sambung pantas WebUI. Pelayan Pi hanya menerima arahan daripada peranti pemilik dan bermula tanpa pautan selepas dimulakan semula.
- Apabila G1 dipautkan, semua pengguna G1 mendengar aktiviti nod 59383, dan TX di G1 oleh pengguna berlesen Murai turut dipancar ke RF nod 59383. Menu dan WebUI memaparkan amaran apabila pautan ini aktif.

**English**

- Murai Net G59383 is now a **monitor only** for AllStarLink node 59383. **M** does not transmit in G59383. Monitor G59383 from any group and profile as before via **Groups → Monitor G59383** or the WebUI.
- The node owner can **Link/Unlink node 59383** and **Link/Unlink G1 to 59383** from the **Murai Net** menu in a Murai Net profile, or from the WebUI Quick connect card. The Pi server accepts these commands from the owner device only and starts unlinked after a restart.
- While G1 is linked, every G1 user hears node 59383 activity, and G1 speech from Murai-licensed users is also transmitted on node 59383 RF. The menu and WebUI show a warning while this link is active.

## 0.9.77-m9 (2026-12-18)

**Bahasa Melayu**

- DTMF pada Cardputer: selepas menaip atau menyunting kod, tekan **✔** atau **Enter** untuk menghantarnya sekali. Ini juga terpakai apabila melengkapkan nombor nod dalam **ASL codes**. Skrin **Review DTMF** muncul selepas kod diterima untuk penghantaran. **Resend to** hanya untuk menghantar semula.
- Memilih kod tersimpan atau pratetap lengkap masih memerlukan **Send to**. Menekan **Back**, menyimpan nama, atau bertukar panggilan tidak menghantar kod.

**English**

- Cardputer DTMF: finish a typed or edited code with **✔** or **Enter** to submit it once. This also applies to completing a node number in **ASL codes**. **Review DTMF** then offers **Resend to** for an intentional repeat.
- Selecting a saved code or complete preset still requires **Send to**. Back, saving a name and a changed call do not transmit the code.

## 0.9.76-m9 (2026-12-17)

**Bahasa Melayu**

- Murai Digital untuk Cardputer ADV: tekan **V** di skrin utama untuk membuka **Voice Keyer**. Pilih suara lelaki atau perempuan dan mesej **CQ ringkas**, **CQ penuh** atau **Monitoring**. Pilih **Dengar dahulu** dan tekan **Enter** untuk mendengar melalui pembesar suara sahaja, tanpa TX. Tanda panggilan diambil daripada tetapan pemilik.
- Tekan **Q** pada papan kekunci Cardputer di skrin utama untuk memancar sekali melalui pautan AllStarLink, IAX2, EchoLink atau kumpulan utama Murai Net biasa yang sedia aktif. Tekan **Q** sekali lagi atau **Back** untuk berhenti. Jika PTT digunakan untuk berhenti, lepaskan dahulu sebelum menekan semula untuk bercakap. Tiada ulangan automatik.
- TX CQ memerlukan lesen yang disahkan dan saluran yang lapang. Fungsi ini tidak digunakan untuk DMR/YSF, panggilan peribadi, bilik ber-PIN, Parrot atau jambatan G59383. Untuk G59383, gunakan mikrofon dan kekunci **M** seperti biasa jika TX dibenarkan.
- Klip suara disertakan dalam aplikasi dan dibaca sedikit demi sedikit daripada memori flash. Tidak perlu memuat turun suara atau memasang semula WebUI. Arahan konsol **audio cqheap** memaparkan bacaan heap bebas sebelum, semasa (sampel terendah) dan selepas penggunaan.

**English**

- Murai Digital for Cardputer ADV: press **V** on Home to open **Voice Keyer**. Choose a male or female voice and a short CQ, full CQ or monitoring message. Select **Dengar dahulu** and press **Enter** for speaker-only preview without TX. The callsign comes from the owner settings.
- Press physical **Q** on Home to send once over an active AllStarLink, IAX2 or EchoLink connection or an ordinary primary Murai Net group. Press **Q** again or **Back** to stop. If you use PTT to stop, release it before pressing again to speak. No automatic repeats.
- CQ transmission requires a verified licence and an idle channel. Not for DMR/YSF, private calls, PIN rooms, Parrot or the G59383 bridge. On G59383, use the microphone and **M** as usual where transmission is allowed.
- Speech is streamed from flash as part of the application. No voice download or WebUI reinstall is needed. The **audio cqheap** console command shows free heap before, during (lowest sample) and after use.

## 0.9.75-m9 (2026-12-17)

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

## 0.9.70-m9 (2026-12-16)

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

## 0.9.69-m9 (2026-12-16)

**Bahasa Melayu**

- WebUI → **APRS → Lokasi stesen**: masukkan koordinat perpuluhan atau kod QTH Maidenhead (4, 6, 8 atau 10 aksara). Kod QTH menggunakan titik tengah petak grid. Pilih simbol peta, ketinggian dan komen jika perlu. Tiada penjejakan GPS.
- Perkongsian dimatikan secara lalai. Selepas APRS-IS mengesahkan sambungan, semak butiran dan sahkan **Hantar sekali** atau **Hantar dan ulang**. Tanda panggilan, lokasi dan komen akan menjadi maklumat awam.
- Ulangan lokasi tetap setiap 30 minit berterusan selepas pelayar ditutup. Pilih **Hentikan perkongsian** untuk membatalkannya. Ulangan juga berhenti apabila APRS terputus atau peranti dimulakan semula. Laporan yang telah dihantar tidak boleh ditarik balik.

**English**

- WebUI → **APRS → Station location**: enter decimal coordinates or a 4, 6, 8 or 10 character Maidenhead locator. A locator uses the centre of its grid square. Choose a map symbol and optionally enter altitude and a comment. No GPS tracking.
- Sharing is off by default. Once APRS-IS verifies the connection, review the report and confirm **Send once** or **Send and repeat**. Your callsign, position and comment will be public.
- Fixed reports repeat every 30 minutes even after closing the browser. Select **Stop sharing** to cancel. Repeating also stops on APRS disconnect or reboot. Previously sent reports cannot be withdrawn.

## 0.9.68-m9 (2026-12-16)

**Bahasa Melayu**

- Murai Digital untuk Cardputer ADV kini menggunakan 8,592 bait kurang RAM statik untuk paparan dan audio. Pendaftaran AllStarLink menggunakan tindanan TLS yang lebih kecil. Sebahagian kemas kini status web ditangguhkan sementara pendaftaran berlangsung.
- Buka **Sistem → Firmware** pada WebUI untuk melihat memori bebas, minimum sejak but dan blok bebas terbesar. Bacaan semasa diambil sebelum penyediaan data status, jadi angka WebUI versi lama tidak boleh dibandingkan secara langsung.
- Untuk mendapatkan aplikasi dan WebUI yang sepadan, gunakan [pemasang USB](https://murainet.github.io/#pasang). Sandarkan tetapan dan simpan CSV RadioID dahulu. Jangan pilih **Erase** semasa naik taraf. Import semula kenalan tempatan selepas pemasangan.

**English**

- Murai Digital on Cardputer ADV now uses 8,592 fewer bytes of static RAM for display and audio. AllStarLink registration uses a smaller TLS stack. Some web status updates wait until registration completes.
- Open **System → Firmware** in the WebUI to see free memory, the minimum since boot and the largest free block. Free memory is now sampled before preparing the status response, so readings from older WebUI versions are not directly comparable.
- Use the [USB installer](https://murainet.github.io/#pasang) to update the application and WebUI together. Back up settings and keep your RadioID CSV first. Leave **Erase** unchecked when upgrading. Reimport local contacts after installation.

## 0.9.67-m9 (2026-12-16)

**Bahasa Melayu**

- **Audio → MDC1200 RX** menyahkod ID PTT pada awal atau akhir pancaran melalui audio AllStarLink, IAX2 dan EchoLink. Semak lapan penerimaan terakhir dan simpan sehingga 20 alias pada peranti. Sejarah dikosongkan apabila peranti dimulakan semula.
- Pada Cardputer, pilih **Settings → Audio → MDC1200 RX history → Self-test (no TX)** untuk menguji penyahkod tanpa memancar. Ujian ini tidak menambah rekod penerimaan. Penerimaan sebenar bergantung pada kualiti laluan audio.

**English**

- **Audio → MDC1200 RX** decodes PTT IDs at the start or end of transmissions received over AllStarLink, IAX2 and EchoLink audio. Review the last eight receptions and save up to 20 aliases on the device. Reception history clears on restart.
- On the Cardputer, select **Settings → Audio → MDC1200 RX history → Self-test (no TX)** to check the decoder without transmitting. The test does not add a reception to the history. Live decoding depends on audio quality.

## 0.9.66-m9 (2026-12-16)

**Bahasa Melayu**

- Tambah, sunting atau padam butang daftar masuk net di **APRS → Daftar masuk net → Urus** pada WebUI atau **A → Check in to a net → Manage buttons** pada peranti. Kedua-duanya menggunakan senarai yang sama.
- Tetapkan nama butang, penerima APRS dan arahan net jika perlu. WebUI memaparkan pratonton dengan teks daftar masuk anda. Menyimpan tidak menghantar mesej. Pemadaman memerlukan pengesahan.

**English**

- Add, edit or delete net check-in buttons under **APRS → Check in to a net → Manage** in the WebUI or **A → Check in to a net → Manage buttons** on the device. Both use the same list.
- Set a button name, APRS destination and optional net command. The WebUI previews the message with your check-in text. Saving never sends a message. Deleting a button requires confirmation.

## 0.9.65-m9 (2026-12-15)

**Bahasa Melayu**

- Di **Settings → Audio → Roger beep** atau halaman Audio WebUI, pilih Mati, Nada biasa atau MDC1200. Tetapan lama dikekalkan. Mod MDC1200 menghantar satu ID unit selepas PTT mikrofon dilepaskan pada laluan suara AllStarLink, IAX2, EchoLink atau Murai Net.
- Biarkan ID kosong untuk cadangan berdasarkan tanda panggilan, atau masukkan ID unit yang diperuntukkan kepada anda. Pastikan ID tidak bertindih. MDC1200 tidak menghantar teks tanda panggilan. Untuk memaparkannya, padankan ID dengan alias pada penerima yang menyokong fungsi itu.
- Penyahkod perisian telah diuji di luar talian. Penerimaan bergantung pada radio, tetapan dan laluan audio. CWID pada kekunci **I** kekal berasingan.

**English**

- In **Settings → Audio → Roger beep** or WebUI Audio, choose Off, Standard tone or MDC1200. Previous settings are preserved. MDC1200 sends a single unit ID on microphone PTT release over AllStarLink, IAX2, EchoLink or Murai Net voice paths.
- Leave the ID blank for a callsign-based suggestion or enter your assigned unit ID. Check for conflicts. MDC1200 does not carry callsign text. Map the ID to a callsign alias on a receiver that supports it.
- Tested offline with a software decoder. Reception depends on the radio, configuration and audio path. The **I** key remains a separate Morse CW ID.

## 0.9.64-m9 (2026-12-15)

**Bahasa Melayu**

- Semak **Settings → Owner information → Callsign**. Dari skrin utama semasa panggilan AllStarLink, IAX2 atau EchoLink, tunggu sehingga saluran senyap dan tekan **I** sekali untuk menghantar tanda panggilan dalam Morse. Tekan **I** lagi untuk berhenti. Tidak perlu menahan PTT.
- CWID menggunakan nada 700 Hz pada 15 WPM. Ia tidak dihantar secara automatik apabila anda menyambung dan tidak disambung semula selepas panggilan terputus.

**English**

- Check **Settings → Owner information → Callsign**. On the home screen during an AllStarLink, IAX2 or EchoLink call, wait for a clear channel and press **I** once to send your callsign in Morse. Press **I** again to stop. No need to hold PTT.
- CW ID uses a 700 Hz tone at 15 WPM. It never starts automatically on connection or resumes after a dropped call.

## 0.9.63-m9 (2026-12-15)

**Bahasa Melayu**

- Tekan **D → ASL codes** pada peranti untuk memilih satu daripada 16 kod. Untuk `*3`, `*2`, `*1` dan `*4`, masukkan nombor nod. Semak kod dan pilih **Send to** untuk menghantar atau **Save as** untuk menyimpan. Fungsi kod bergantung pada tetapan nod.
- Medan DTMF pada peranti dan WebUI bermula dengan `*`. Padam tanda itu jika tidak diperlukan.
- Dalam **Call node** atau **Call extension**, pilih **Add to list**. Masukkan nombor dan nama, kemudian tekan Enter untuk menyimpan tanpa membuat panggilan atau menukar nombor lalai.

**English**

- Press **D → ASL codes** on the device to choose from 16 codes. For `*3`, `*2`, `*1` or `*4`, enter the node number. Review the code, then choose **Send to** or **Save as**. Code functions depend on node configuration.
- DTMF entry on the device and WebUI starts with `*`. Delete it for codes that do not need it.
- In **Call node** or **Call extension**, choose **Add to list**. Enter a number and a name, then press Enter to save without dialling or changing the default number.

## 0.9.62-m9 (2026-12-15)

**Bahasa Melayu**

- AllStarLink dan IAX2 kini merundingkan codec µ-law, A-law atau GSM 06.10. Paparan menunjukkan codec dan sebab kegagalan panggilan jika tersedia.
- Setiap profil IAX2 mempunyai senarai sambungan sendiri, berasingan daripada senarai nod AllStarLink.

**English**

- AllStarLink and IAX2 negotiate µ-law, A-law or GSM 06.10. The display shows the codec and the reason for a failed call when available.
- Each IAX2 profile has its own extension list, separate from AllStarLink nodes.

## 0.9.61-m9 (2026-12-15)

**Bahasa Melayu**

- Urus nombor, nama dan susunan pintasan di **Radio → Sambung pantas → Urus**.
- Pad DTMF WebUI untuk AllStarLink dan IAX2 membolehkan kod disimpan mengikut profil. Pilih kod dan tekan **Hantar** semasa bersambung.

**English**

- Manage numbers, names and shortcut order under **Radio → Quick connect → Manage**.
- The WebUI DTMF pad for AllStarLink and IAX2 saves codes per profile. Select a code and press **Send** during a call.

## 0.9.60-m9 (2026-12-15)

**Bahasa Melayu**

- Tab Sambungan memaparkan nombor slot sebenar 1–10. Titik hijau menandakan profil aktif. Melihat tab lain tidak mengaktifkannya.
- Di Radio, tekan **Tukar profil**, pilih profil tersimpan dan sahkan. Panggilan semasa akan tamat dan sambungan automatik mungkin bermula. Selesaikan pancaran dan simpan atau batalkan draf profil dahulu.

**English**

- Connections tabs show the actual slot numbers 1–10. A green dot marks the active profile. Viewing a different tab does not activate it.
- On Radio, press **Switch profile**, choose a saved profile and confirm. The current call will end and automatic connection may start. Finish transmitting and save or cancel any profile draft first.

## 0.9.59-m9 (2026-12-15)

**Bahasa Melayu**

- Radio → Sambung pantas Murai Net memaparkan semua tujuh kumpulan rasmi secara lalai. Ketik kumpulan atau masukkan nombor seperti `1234` atau `G1234`. Kumpulan yang bersambung ditanda ✓. Memilih kumpulan tidak memulakan pancaran.
- Gunakan **+ Tambah** dan **Urus** untuk kegemaran profil. Pintasan rasmi tidak menggunakan slot kegemaran. Semasa berada dalam bilik ber-PIN, keluar melalui menu Sambungan dahulu. Memilih Parrot G9990 meminta pengesahan jika senarai pantauan perlu dikosongkan.

**English**

- Radio → Quick connect Murai Net shows all seven official groups by default. Tap a group or enter a number such as `1234` or `G1234`. A check mark identifies the connected group. Selecting a group does not start a transmission.
- Use **+ Add** and **Manage** for profile favourites. Official shortcuts take no favourite slots. Leave a PIN room through Connections before switching to a public group. Selecting Parrot G9990 asks for confirmation before clearing a non-empty monitor list.

## 0.9.58-m9 (2026-12-15)

**Bahasa Melayu**

- Murai Net: pilih G1 Semua Murai, G10 Sembang Santai, G20 Teknikal, G100 Selangor, G101 Kuala Selangor, G502 Malaysia atau G9990 Parrot. Nombor awam lain membentuk kumpulan dinamik apabila pengguna menyertainya.
- Di Sambungan → Murai Net, simpan hingga 12 kegemaran dan pantau tiga kumpulan tambahan. Pada Cardputer ADV, tekan C → Groups untuk menukar kumpulan tanpa menukar profil. Active groups menunjukkan bilangan ahli.
- Bilik ber-PIN memerlukan lesen Murai. Ahli pertama menetapkan PIN 6–12 digit sehingga ahli terakhir keluar. PIN mengawal akses sahaja; suara tidak disulitkan. Gunakan Wi-Fi yang dipercayai.
- Kemas kini pelayan Murai Net dahulu. Gunakan aplikasi dan WebUI sepadan, simpan sandaran dan CSV RadioID. G9990 dan bilik ber-PIN tidak menyokong pantauan kumpulan lain.

**English**

- Murai Net: choose G1 Semua Murai, G10 Sembang Santai, G20 Teknikal, G100 Selangor, G101 Kuala Selangor, G502 Malaysia or G9990 Parrot. Other public numbers create dynamic groups when joined.
- Under Connections → Murai Net, save up to 12 favourites and monitor three additional groups. On Cardputer ADV, press C → Groups to switch groups without switching profiles. Active groups shows member counts.
- PIN rooms require a Murai device licence. The first member sets a 6–12 digit PIN until the last member leaves. PINs control access only; voice is not encrypted. Use trusted Wi-Fi.
- Update the Murai Net server first. Use matching firmware and WebUI, and keep a backup and your RadioID CSV. G9990 and PIN rooms do not monitor other groups.

## 0.9.57-m9 (2026-12-15)

**Bahasa Melayu**

- Profil sambungan disimpan dengan lebih padat. Menukar profil hanya menulis nombor profil aktif. Jika tulisan itu gagal, profil lama kekal aktif.
- Jika pertukaran versi lama tertangguh, peranti cuba memulihkan profil sasaran tanpa memulakan panggilan automatik pada but pemulihan. Semak profil sebelum menyambung secara manual.
- WebUI memaparkan penggunaan NVS, mengekalkan draf jika profil berubah di peranti lain dan tidak lagi berulang kali mengunci borang apabila status tidak sepadan. Ralat sambungan tidak lagi membuka demo secara automatik.
- **Sebelum mengemas kini:** simpan sandaran dan fail CSV RadioID. Pasang aplikasi dan WebUI yang sepadan tanpa memadam seluruh flash. Pemasangan semula LittleFS memerlukan import semula RadioID. Format profil baharu tidak serasi dengan firmware lama.

**English**

- Connection profiles use more compact storage. Switching writes only the active profile number. If this write fails, the previous profile stays active.
- When a legacy switch was interrupted, Murai attempts to restore the intended profile without automatically calling on the recovery boot. Check the profile before connecting manually.
- The WebUI shows NVS usage, preserves drafts when another client changes profiles and avoids repeatedly locking the form on a status mismatch. Connection errors no longer silently open the demo.
- **Before upgrading:** keep a backup and your RadioID CSV. Install the matching application and WebUI without erasing the entire flash. Replacing LittleFS requires a RadioID re-import. Older firmware cannot read the new profile format.

## 0.9.56-m9 (2026-12-15)

**Bahasa Melayu**

- BrandMeister melalui ODTP kini pilihan dalam profil DMR. Pilih Sambungan → Tambah profil → DMR → BrandMeister · ODTP. Master lalai Malaysia: 5021, UDP 54006. Gunakan akaun aktif dan ID DMR tujuh digit anda sendiri, tanpa akhiran hotspot.
- Sambungan BrandMeister dimulakan secara manual. Sasaran awal ialah ID peribadi 9990 (Parrot). Memilih kumpulan bual menggunakan langganan, tanpa pancaran senyap. Ujian pelayan tiruan dan LAN lulus; operasi pada master BrandMeister sebenar belum disahkan.
- Termasuk tab profil, Persediaan Pantas dengan tanda panggilan dan Wi-Fi, dan Parrot Test Murai Net. Untuk mendapatkan pemilih rangkaian baharu, gunakan pemasang USB yang mengemas kini aplikasi dan WebUI bersama. Jika mengemas kini, jangan pilih padam. Sediakan CSV RadioID untuk mengimport semula kenalan selepas pemasangan.

**English**

- BrandMeister via ODTP is now a DMR profile option. Choose Connections → Add profile → DMR → BrandMeister · ODTP. The default master is Malaysia 5021, UDP 54006. Use your own active account and seven-digit DMR ID without a hotspot suffix.
- Connect to BrandMeister manually. The initial target is private ID 9990 (Parrot). Talkgroup selection uses a subscription without a silent transmission. Mock server and LAN tests passed; operation on a live BrandMeister master has not been verified.
- Includes profile tabs, callsign and Wi-Fi Quick Setup, and Murai Net Parrot Test. Use the USB installer to update the application and WebUI together for the new network selector. When upgrading, do not select erase. Keep your RadioID CSV to reimport contacts after installation.

## 0.9.55-m9 (2026-12-15)

**Bahasa Melayu**

- Cardputer ADV: buka **Murai Net → Parrot Test**. Tahan **M** untuk bercakap (maksimum 20 saat), kemudian lepaskan untuk mendengar gema. Pilihan lain: **Send voice clip** atau **Send 3 s tone**.
- Ujian dihantar terus kepada PARROT, bukan kepada ahli kumpulan. Skrin menunjukkan kemajuan dan bilangan paket TX/RX. Tekan **Back** untuk membatalkan. Selepas ujian, peranti kembali ke skrin utama tanpa menukar profil atau kumpulan.
- Memerlukan sambungan Murai Net, hak memancar dan pelayan yang menyokong PARROT. Dari 0.9.54-m9, hanya aplikasi perlu dikemas kini; sistem fail web dan kenalan RadioID boleh dikekalkan.

**English**

- Cardputer ADV: open **Murai Net → Parrot Test**. Hold **M** to speak for up to 20 seconds, then release it to hear the echo. Alternatively select **Send voice clip** or **Send 3 s tone**.
- The test goes directly to PARROT, not to group members. The screen shows progress and TX/RX packet counts. Press **Back** to cancel. The device returns to the home screen without changing the profile or group.
- Requires an online Murai Net connection, permission to transmit and a PARROT-capable server. Upgrading from 0.9.54-m9 only requires the application image; the web filesystem and RadioID contacts can be retained.

## 0.9.54-m9 (2026-12-15)

**Bahasa Melayu**

- Persediaan Pantas pada Cardputer ADV baharu hanya memerlukan tanda panggilan dan Wi-Fi. Murai Net ialah satu-satunya profil awal dan diaktifkan secara automatik. Profil sedia ada dikekalkan semasa kemas kini.
- Sambungan kini menggunakan tab. Tekan **Tambah profil**, pilih mod dan simpan tetapan. Pilih **Aktifkan profil** untuk bertukar sambungan; melihat tab atau menyimpan profil baharu tidak menukar profil aktif.
- Sehingga 10 profil termasuk Murai Net, AllStarLink, EchoLink, IAX2, DMR dan YSF. Tetapan berlainan boleh disimpan untuk mod yang sama. Profil Murai Net lalai dilindungi daripada pemadaman.
- Kemas kini aplikasi dan sistem fail web bersama. Simpan CSV RadioID untuk import semula jika sistem fail diganti.

**English**

- Quick Setup on a fresh Cardputer ADV only needs a callsign and Wi-Fi. Murai Net is the only initial profile and is activated automatically. Upgrades retain existing profiles.
- Connections now uses tabs. Choose **Add profile**, pick a mode and save its settings. Select **Activate profile** to switch connections; viewing a tab or saving a new profile does not change the active profile.
- Up to 10 profiles including Murai Net, AllStarLink, EchoLink, IAX2, DMR and YSF. Different profiles can use the same mode with separate settings. The default Murai Net profile is protected against deletion.
- Update the application and web filesystem together. Keep your RadioID CSV for re-import if the filesystem is replaced.

## 0.9.53-m9 (2026-12-15)

**Bahasa Melayu**

- Murai Digital: DMR Homebrew dan YSF DN (V/D Mode 2) untuk eksperimen radio amatur. Menggunakan xombe 0.1.0 (MIT).
- Sambungan → Tetapan DMR → Import kenalan RadioID. Pratonton CSV sendiri dalam pelayar, pilih awalan ID dan
  simpan sehingga 20,000 kenalan pada Cardputer. Tiada direktori pengguna dibekalkan. Simpan CSV untuk import semula.
- Pemasangan pertama versi ini memerlukan aplikasi dan sistem fail web yang sepadan. Pemasangan semula sistem fail
  menggantikan jadual kenalan lama. Gunakan hanya data yang anda berhak gunakan serta patuhi syarat rangkaian setempat.

**English**

- Murai Digital: experimental Homebrew DMR and YSF DN (V/D Mode 2) for amateur radio. Uses xombe 0.1.0 (MIT).
- Connections → DMR settings → Import RadioID contacts. Preview your own CSV in the browser, select ID prefixes
  and save up to 20,000 contacts on the Cardputer. No user directory is bundled. Keep your CSV to import it again.
- First installation of this version needs both the application and matching web filesystem. Reinstalling the filesystem
  replaces any existing contacts. Use data you are entitled to use and observe the applicable network rules.

## 0.9.52-m9 (2026-12-15)

**Bahasa Melayu**

- Pendaftaran nod AllStarLink mengikut profil dan panggilan ASL yang diminta. Tugas HTTPS melepaskan
  tindanannya antara permintaan. Pendaftaran boleh ditangguhkan apabila audio aktif atau RAM tidak mencukupi.
- WebSocket berkongsi penimbal antara pelayar, menghadkan saiz sejarah log dan melangkau status lama
  jika pelayar lambat. Arahan `heap` turut melaporkan penggunaan RAM web dan pendaftaran nod.

**English**

- AllStarLink node registration follows the profile and explicit ASL calls. The HTTPS task releases its
  stack between requests. Registration can be deferred during audio activity or when memory is low.
- WebSocket clients share message buffers. Log history is bounded by bytes and slow browsers skip stale
  status updates. The `heap` command now reports web and node registration memory diagnostics.

## 0.9.51-m9 (2026-12-14)

**Bahasa Melayu**

- EchoLink: cari stesen tanpa membuat panggilan, lihat status sibuk dan pantau tempoh serta paket suara.
- Panggilan keluar: pulih daripada kegagalan membuka direktori, abaikan audio berganda dan lepaskan proksi
  selepas daftar keluar. Panggilan masuk masih belum disokong.

**English**

- EchoLink: look up a station without calling it, check its busy status and monitor call time and voice packets.
- Outgoing calls: recover from directory connection failures, ignore duplicate audio and release the proxy
  on sign-out. Incoming calls are still unsupported.

## 0.9.50-m9 (2026-12-14)

**Bahasa Melayu**

- Diubah: bentuk gelombang audio dalam kad **Dengar di sini** kini lebih kecil dan hanya muncul apabila "Mainkan
  audio yang diterima dalam pelayar ini" dihidupkan.

**English**

- Changed: the audio waveform in the **Listen here** card is now smaller and only appears while "Play received
  audio in this browser" is switched on.

## 0.9.49-m9 (2026-12-14)

**Bahasa Melayu**

- Diubah: kad **Sambung pantas** pada halaman Radio kini mengikut mod profil aktif. Profil AllStarLink (atau IAX2)
  hanya menunjukkan nod, dan profil EchoLink hanya menunjukkan stesen EchoLink. Tajuk kad menyatakan jenisnya,
  contohnya "Sambung pantas AllStarLink". Tab Semua/AllStarLink/EchoLink dan pilihan jenis pada medan sambung
  dibuang.
- Diubah: dialog **Urus** dan **+ Tambah** hanya mengurus kegemaran jenis profil itu. Kegemaran jenis yang lain
  kekal tersimpan dan muncul semula apabila profil ditukar.

**English**

- Changed: the **Quick connect** card on the Radio page now follows the active profile's mode. An AllStarLink (or
  IAX2) profile shows only nodes, and an EchoLink profile shows only EchoLink stations. The card title names the
  kind, for example "Quick connect AllStarLink". The All/AllStarLink/EchoLink tabs and the network selector next to
  the connect field are gone.
- Changed: the **Manage** dialog and **+ Add** only handle favourites of that profile's kind. Favourites of the
  other kind stay saved and come back when the profile is switched.

## 0.9.48-m9 (2026-12-14)

**Bahasa Melayu**

- Baharu: halaman **Sambungan** dalam antara muka web. Semua tetapan sambungan kini di satu tempat: kad
  **Penyambung** (mod profil: AllStarLink, IAX2 atau EchoLink, bersama medan IAX2), **Profil konfigurasi**,
  **AllStarLink** (akaun allstarlink.org dan "Sambung sebagai nod sendiri") dan **EchoLink**. Kad-kad ini dialihkan
  daripada halaman Sistem.
- Diubah: kad **Stesen** pada halaman Sistem kini hanya mengandungi tanda panggilan, dengan butang Simpan sendiri.
  Akaun AllStarLink disimpan dan disemak dari halaman Sambungan.
- Diubah: apabila Sambung ditekan tetapi stesen EchoLink atau tetapan IAX2 profil belum diisi, web kini membuka
  halaman Sambungan.

**English**

- New: a **Connections** page in the web interface. Every connection setting is now in one place: the **Connector**
  card (the profile's mode: AllStarLink, IAX2 or EchoLink, with the IAX2 fields), **Configuration profiles**,
  **AllStarLink** (the allstarlink.org account and "Connect as my own node") and **EchoLink**. These cards moved
  from the System page.
- Changed: the **Station** card on the System page now holds only the callsign, with its own Save button. The
  AllStarLink account is saved and checked from the Connections page.
- Changed: when Connect is pressed but the profile's EchoLink station or IAX2 settings are missing, the web now
  opens the Connections page.

## 0.9.47-m9 (2026-12-14)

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

## 0.9.46-m9 (2026-12-14)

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

## 0.9.45-m9 (2026-12-14)

**Bahasa Melayu**

- Ingatan bebas bertambah kira-kira 42 kB (diukur pada Murai Cardputer yang melahu dengan pelayar bersambung:
  daripada ~73 kB kepada ~120 kB). Peranti kini mempunyai ruang yang jauh lebih selesa semasa sambungan selamat
  (TLS) ke AllStarLink dan semasa halaman web dimuat.
- Dibaiki: apabila stesen lain log masuk ke APRS-IS dengan tanda panggilan dan SSID yang sama (contohnya iGate atau
  aplikasi telefon anda), Murai menyambung semula setiap beberapa saat tanpa henti dan mengganggu stesen itu. Kini
  sambungan semula dilambatkan beransur-ansur (5 saat hingga 2 minit) dan notis "APRS: SSID in use" dipaparkan.
  Gunakan SSID yang berbeza bagi setiap stesen.
- Dibaiki: permintaan tanpa log masuk ke antara muka web yang berkata laluan tidak lagi boleh membuat peranti
  memperuntukkan ingatan.
- Gelung utama lebih ringan: status web tidak lagi dibina setiap saat apabila tiada pelayar yang bersambung, dan
  semakan mod profil tidak lagi memperuntukkan ingatan pada setiap pusingan.
- Konsol: `heap boot` (ingatan yang diambil setiap langkah but) dan `tasks` (baki tindanan setiap tugas dan masa
  setiap bahagian gelung utama).

**English**

- About 42 kB more free memory (measured on an idle Murai Cardputer with a browser connected: from ~73 kB to
  ~120 kB). The device now has far more headroom during secure (TLS) connections to AllStarLink and while the web
  page loads.
- Fixed: when another station logged in to APRS-IS with the same callsign and SSID (for example your iGate or a
  phone app), Murai reconnected every few seconds without end and disturbed that station. Reconnects now back off
  gradually (5 seconds up to 2 minutes) and the notice "APRS: SSID in use" is shown. Use a different SSID for
  each station.
- Fixed: requests without a login to a password-protected web interface can no longer make the device allocate
  memory.
- A lighter main loop: the web status is no longer built every second when no browser is connected, and profile
  mode checks no longer allocate memory on every pass.
- Console: `heap boot` (memory taken by each boot step) and `tasks` (free stack of every task and the time spent in
  each part of the main loop).

## 0.9.44-m9 (2026-12-14)

**Bahasa Melayu**

- Dibaiki: butang Hantar, daftar masuk net, "Tanda semua dibaca" dan "Kosongkan peti masuk" pada halaman APRS gagal
  dengan "Unknown action" (pelayan web peranti menolak tindakan baharu itu). Kini berfungsi.
- Penerima atau mesej yang tidak sah ditolak serta-merta dengan sebabnya.

**English**

- Fixed: the Send button, net check-ins, "Mark all read" and "Clear inbox" on the APRS page failed with
  "Unknown action" (the device web server rejected the new actions). They work now.
- An invalid destination or an empty message is rejected at once with the reason.

## 0.9.43-m9 (2026-12-14)

**Bahasa Melayu**

- Dibaiki: dalam mod EchoLink, bar status dan skrin panggilan menunjukkan awalan `ASL` (contoh `ASL *ECHOTEST*`).
  Kini `EL *ECHOTEST*`.
- Label codec pada skrin panggilan kini `gsm` bagi EchoLink dan Murai Net (dahulu sentiasa `ulaw`).

**English**

- Fixed: in EchoLink mode the status bar and the call screen showed the `ASL` prefix (for example
  `ASL *ECHOTEST*`). It is now `EL *ECHOTEST*`.
- The codec label on the call screen is now `gsm` for EchoLink and Murai Net (it always said `ulaw` before).

## 0.9.42-m9 (2026-12-14)

**Bahasa Melayu**

- Bacaan kehilangan paket ("Loss") pada skrin panggilan kini di tengah baris bawah, di antara codec dan pemasa,
  berwarna merah. Ia tidak lagi mengambil tempat baris lokasi nod.

**English**

- The packet loss reading ("Loss") on the call screen is now in the middle of the bottom line, between the codec and
  the timer, in red. It no longer takes the place of the node location line.

## 0.9.41-m9 (2026-12-14)

**Bahasa Melayu**

- Baharu: mesej APRS melalui APRS-IS (rangkaian internet APRS; tiada radio diperlukan). Halaman web baharu **APRS**:
  hidupkan, isi tanda panggilan APRS dengan SSID (contoh `9M2IBR-2`), hantar mesej kepada mana-mana stesen, dan lihat
  peti masuk serta status penghantaran (menunggu, dihantar, diterima, tiada ack).
- Daftar masuk net dengan satu klik: APRSThursday (`ANSRVR`, `CQ HOTG`), Hamfinity (`9M4GKS`, `CQ HAMFINITY`), CQDX
  (`9M4GHZ`, `CQ DXMY`) dan APRSMY (`APRSMY`, `CHECK`), diikuti teks daftar masuk anda.
- Apabila mesej masuk: notis pada skrin, bip, dan ikon sampul surat berkelip pada bar status sehingga mesej ditanda
  dibaca. Mesej bernombor di-ack secara automatik; mesej keluar dihantar semula sehingga lima kali jika tiada ack.
- Peranti kekal bersambung ke APRS-IS selagi Wi-Fi ada, tanpa mengganggu panggilan suara. Tiada lesen peranti
  diperlukan untuk APRS. Mesej yang dihantar semasa peranti mati belum dapat diterima (akan datang).
- Konsol: `connect <nod>` menyambung ke nod AllStarLink tertentu.

**English**

- New: APRS messages through APRS-IS (the APRS internet network; no radio needed). New **APRS** web page: turn it
  on, enter your APRS callsign with SSID (example `9M2IBR-2`), send a message to any station, and see the inbox and
  the delivery state (queued, sent, delivered, no ack).
- One-click net check-ins: APRSThursday (`ANSRVR`, `CQ HOTG`), Hamfinity (`9M4GKS`, `CQ HAMFINITY`), CQDX (`9M4GHZ`,
  `CQ DXMY`) and APRSMY (`APRSMY`, `CHECK`), followed by your check-in text.
- When a message arrives: a notice on the screen, a beep, and a blinking envelope icon on the status bar until the
  messages are marked read. Numbered messages are acknowledged automatically; outgoing messages are retried up to
  five times when no ack comes back.
- The device stays connected to APRS-IS while Wi-Fi is up, without disturbing voice calls. No device licence is
  needed for APRS. Messages sent while the device is off are not received yet (planned).
- Console: `connect <node>` connects to a given AllStarLink node.

## 0.9.40-m9 (2026-12-14)

**Bahasa Melayu**

- Skrin panggilan kini menunjukkan siapa di hujung sana, bukan nombor nod yang sama pada tiga baris. Bagi nod
  AllStarLink: tanda panggilan pada baris besar, kemudian keterangan nod dan lokasinya (contoh: `K6JSI`,
  `WIN System Hub`, `Los Angeles, CA`). Semasa memancar, nama nod ditambah pada tajuk (`> ASL 55553 Parrot+`).
- Nama yang anda simpan dalam Saved nodes turut ditunjukkan pada skrin panggilan.
- Skrin utama menunjukkan nama dan lokasi nod di bawah logo semasa bersambung, dan kad utama antara muka web
  menunjukkan tanda panggilan, keterangan dan lokasi nod.
- Maklumat itu dicari sekali bagi setiap nod di stats.allstarlink.org, di latar belakang selepas menyambung (tidak
  melambatkan sambungan), dan disimpan dalam peranti. Suis: halaman Nod > "Tunjuk nama nod" (lalai hidup).

**English**

- The call screen now shows who is at the other end instead of the same node number on three lines. For an
  AllStarLink node: the callsign on the large line, then the node description and its location (example: `K6JSI`,
  `WIN System Hub`, `Los Angeles, CA`). While transmitting, the node name is added to the heading
  (`> ASL 55553 Parrot+`).
- The name you saved under Saved nodes is shown on the call screen too.
- The main screen shows the node name and location under the logo while connected, and the main card of the web
  interface shows the node callsign, description and location.
- The details are looked up once per node at stats.allstarlink.org, in the background after connecting (it does not
  slow the connection down), and are stored on the device. Switch: Nodes page > "Show node names" (on by default).

## 0.9.39-m9 (2026-12-13)

**Bahasa Melayu**

- Kunci lesen peranti kini kekal selepas Factory reset. Semua tetapan lain (Wi-Fi, akaun, profil) tetap dipadam.
  Untuk membuang kunci: butang "Buang kunci" pada kad Lesen.

**English**

- The device licence key now survives a Factory reset. Every other setting (Wi-Fi, accounts, profiles) is still
  erased. To remove the key: the "Remove key" button on the Licence card.

## 0.9.38-m9 (2026-12-13)

**Bahasa Melayu**

- Meter aras pada skrin panggilan kini jalur VU digital bersegmen selebar skrin: 43 segmen nipis (kira-kira 1.2 dB
  setiap satu), hijau hingga -18 dBFS, ambar hingga -9 dBFS, merah di atasnya. Lebarnya tetap dan tidak lagi berubah
  mengikut teks pemasa.
- Meter lebih peka: naik serta-merta, turun 30 dB sesaat, dan segmen tertinggi ditahan selama 1 saat. Skrin dilukis
  semula 20 kali sesaat semasa bercakap (dahulu 5), dan puncak di antara dua lukisan tidak lagi terlepas.

**English**

- The level meter on the call screen is now a segmented digital VU strip across the full screen width: 43 thin
  segments (about 1.2 dB each), green up to -18 dBFS, amber up to -9 dBFS, red above that. Its width is fixed and no
  longer changes with the timer text.
- The meter is more responsive: instant attack, a 30 dB per second fall, and the highest segment is held for
  1 second. The screen redraws 20 times a second while talking (5 before), and peaks between two redraws are no
  longer missed.

## 0.9.37-m9 (2026-12-13)

**Bahasa Melayu**

- Lesen peranti: memancar kini memerlukan lesen (RM50 untuk satu peranti, bayar sekali). Tanpa lesen, peranti
  mendengar sahaja dalam semua mod.
- Percubaan: peranti tanpa lesen boleh bercakap di Murai Net selama 10 minit (jumlah masa bercakap, sekali sahaja bagi
  setiap peranti). Dalam mod AllStarLink, IAX2 dan EchoLink, PTT dikunci sehingga peranti berlesen.
- Kad "Lesen" baharu pada halaman Sistem antara muka web: keadaan lesen, baki masa percubaan, DuitNow QR, butang
  WhatsApp dengan mesej yang siap diisi (ID peranti, tanda panggilan, versi), dan kotak untuk mengaktifkan kunci.
  Pautan `http://<peranti>/#lesen=KUNCI` daripada penjual mengaktifkan kunci dengan satu ketikan.
- Kunci terikat pada ID peranti. Pelayan Murai Net mengesahkannya sekali (perlu internet); selepas itu lesen kekal
  aktif walaupun tanpa internet.
- Skrin About menunjukkan keadaan lesen. Arahan konsol `status` mempunyai baris `lesen`.

**English**

- Device licence: transmitting now needs a licence (RM50 for one device, paid once). Without a licence the device
  only listens, in every mode.
- Trial: an unlicensed device can talk on Murai Net for 10 minutes (total talk time, once per device). In AllStarLink,
  IAX2 and EchoLink modes, PTT stays locked until the device is licensed.
- New "Licence" card on the System page of the web interface: licence state, trial time left, DuitNow QR, a WhatsApp
  button with a message already filled in (device ID, callsign, version), and a box to activate the key. A
  `http://<device>/#lesen=KEY` link from the seller activates the key with one tap.
- The key is tied to the device ID. The Murai Net server confirms it once (internet needed); after that the licence
  stays active even without internet.
- The About screen shows the licence state. The `status` console command has a `lesen` line.

## 0.9.36-m9 (2026-12-13)

**Bahasa Melayu**

- Kad Sambung pantas pada antara muka web direka semula: tab Semua / AllStarLink / EchoLink, senarai yang boleh
  dilipat, satu butang "+ Tambah", dan dialog "Urus" untuk menyusun, menyembunyikan, menamakan semula atau membuang
  entri.
- Meter aras pada skrin panggilan kini berbingkai dan berzon: hijau hingga -18 dBFS, ambar hingga -9 dBFS, merah di
  atasnya (audio terlalu kuat).
- Tetapan baharu "Kembali ke skrin utama selepas": menu yang dibiarkan terbuka ditutup sendiri (lalai 30 saat; boleh
  dimatikan). Pada peranti: Settings > Display > Menu timeout.
- Senarai "Linked nodes" menatal satu baris bagi setiap tekanan.

**English**

- The Quick connect card on the web interface was redesigned: All / AllStarLink / EchoLink tabs, a collapsible list,
  a single "+ Add" button, and a "Manage" dialog to reorder, hide, rename or remove entries.
- The level meter on the call screen now has a frame and zones: green up to -18 dBFS, amber up to -9 dBFS, red above
  that (audio too loud).
- New setting "Return to main screen after": a menu left open closes by itself (30 seconds by default; can be turned
  off). On the device: Settings > Display > Menu timeout.
- The "Linked nodes" list scrolls one row per key press.

## 0.9.35-m9 (2026-12-13)

**Bahasa Melayu**

- Tulisan "murai" pada logo kini memakai fon Fredoka Bold, pada skrin peranti dan antara muka web.

**English**

- The "murai" wordmark in the logo now uses the Fredoka Bold typeface, on the device screen and the web interface.

## 0.9.34-m9 (2026-12-13)

Terbitan awam pertama. First public release.

**Bahasa Melayu**

- Beeper: bip kekunci dan bip status dengan kelantangan sendiri.
- Terkandung dalam terbitan ini: AllStarLink (akaun atau nod sendiri), IAX2 terus ke pelayan, EchoLink melalui
  proksi, Murai Net, 10 profil konfigurasi, DTMF, pengurangan hingar mikrofon, roger beep, LED status berwarna,
  antara muka web dwibahasa dengan kata laluan, dan persediaan pantas.

**English**

- Beeper: key beeps and status beeps with their own volume.
- Included in this release: AllStarLink (account or own node), IAX2 straight to a server, EchoLink through a proxy,
  Murai Net, 10 configuration profiles, DTMF, microphone noise reduction, roger beep, a coloured status LED, a
  bilingual web interface with a password, and quick setup.

## Sebelum terbitan awam / Before the public release

Versi pembangunan, tidak diterbitkan di sini. Development versions, not published here.

| Versi / Version | Ciri utama | Main feature |
|---|---|---|
| 0.9.29 - 0.9.33 | LED status berwarna; penunjuk Murai Net pada bar status | Coloured status LED; Murai Net indicator in the status bar |
| 0.9.18 - 0.9.28 | Murai Net: sentiasa bersambung, kekunci PTT kedua | Murai Net: always connected, second PTT key |
| 0.9.17 | Mod IAX2 penuh: pendaftaran dan panggilan masuk | Full IAX2 mode: registration and incoming calls |
| 0.9.7 - 0.9.16 | EchoLink: codec GSM, proksi, direktori, panggilan keluar, kegemaran | EchoLink: GSM codec, proxy, directory, outgoing calls, favourites |
| 0.9.6 | 10 profil konfigurasi | 10 configuration profiles |
| 0.9.5 | Kata laluan antara muka web | Web interface password |
| 0.9.4 | Ofset UTC dan masa tempatan | UTC offset and local time |
| 0.9.2 - 0.9.3 | Pengurangan hingar mikrofon; togol dalam menu Audio | Microphone noise reduction; toggles in the Audio menu |
| 0.9.1 | Roger beep | Roger beep |
