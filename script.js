/* ============================================================
   TJKT SMART NETWORK — script.js
   Semua elemen baru (galeri, mini games, chatbot) dibuat lewat
   JavaScript murni dan disisipkan ke dalam <main> / <body> yang
   sudah ada. index.html TIDAK diubah strukturnya — hanya satu
   baris <script src="script.js"> yang ditambahkan agar file ini
   bisa berjalan (JavaScript tidak bisa aktif tanpa itu).
   ============================================================ */

(function () {
    "use strict";

    var main = document.querySelector("main");
    var kontakSection = document.getElementById("kontak");

    /* ============================================================
       1. GALERI PIXEL ART
       ============================================================ */
    var pixelImages = [
        { src: "images/pixel-cats.jpg", nama: "Keluarga Kucing Pixel" },
        { src: "images/pixel-bear.jpg", nama: "Beruang Manis Pixel" },
        { src: "images/pixel-moon.jpg", nama: "Bulan & Bunga Pixel" },
        { src: "images/pixel-wings.jpg", nama: "Sayap & Bintang Pixel" },
        { src: "images/pixel-notes.jpg", nama: "Not Musik Pixel" },
        { src: "images/pixel-star.jpg", nama: "Bintang Emas Pixel" }
    ];

    function buatGaleri() {
        var section = document.createElement("section");
        section.className = "galeri-pixel";
        section.id = "galeri";

        var judul = document.createElement("h2");
        judul.textContent = "galeri pixel art";
        var deskripsi = document.createElement("p");
        deskripsi.className = "deskripsi-bagian";
        deskripsi.textContent = "sentuhan tema pixel art pastel pink & yellow yang menghiasi TJKT Smart Network.";

        var grid = document.createElement("div");
        grid.className = "galeri-grid";

        pixelImages.forEach(function (item) {
            var kartuGaleri = document.createElement("div");
            kartuGaleri.className = "galeri-item";

            var img = document.createElement("img");
            img.src = item.src;
            img.alt = item.nama;
            img.loading = "lazy";

            var label = document.createElement("span");
            label.textContent = item.nama;

            kartuGaleri.appendChild(img);
            kartuGaleri.appendChild(label);
            grid.appendChild(kartuGaleri);
        });

        section.appendChild(judul);
        section.appendChild(deskripsi);
        section.appendChild(grid);

        main.insertBefore(section, kontakSection);
    }

    /* ============================================================
       2. MINI GAMES
       ============================================================ */
    function buatGames() {
        var section = document.createElement("section");
        section.className = "games";
        section.id = "games";

        var judul = document.createElement("h2");
        judul.textContent = "mini games";
        var deskripsi = document.createElement("p");
        deskripsi.className = "deskripsi-bagian";
        deskripsi.textContent = "sambil santai, yuk coba dua permainan kecil bertema jaringan & pixel art berikut ini.";

        var grid = document.createElement("div");
        grid.className = "games-grid";

        grid.appendChild(buatPanelMemori());
        grid.appendChild(buatPanelKuis());

        section.appendChild(judul);
        section.appendChild(deskripsi);
        section.appendChild(grid);

        main.insertBefore(section, kontakSection);
    }

    /* --- Game 1: Memori Pixel (mencocokkan kartu) --- */
    function buatPanelMemori() {
        var panel = document.createElement("div");
        panel.className = "game-panel";

        panel.innerHTML =
            '<h3>GAME 1 · MEMORI PIXEL</h3>' +
            '<p>cocokkan sepasang kartu pixel art dengan langkah sesedikit mungkin.</p>' +
            '<div class="memori-status"><span id="memori-langkah">langkah: 0</span><span id="memori-cocok">cocok: 0/6</span></div>' +
            '<div class="memori-papan" id="memori-papan"></div>' +
            '<p class="memori-pesan" id="memori-pesan"></p>' +
            '<button class="memori-ulang" id="memori-ulang" type="button">main lagi</button>';

        setTimeout(initMemori, 0);
        return panel;
    }

    var memoriState = {
        langkah: 0,
        cocok: 0,
        terbuka: [],
        kunci: false
    };

    function initMemori() {
        var papan = document.getElementById("memori-papan");
        var langkahEl = document.getElementById("memori-langkah");
        var cocokEl = document.getElementById("memori-cocok");
        var pesanEl = document.getElementById("memori-pesan");
        var tombolUlang = document.getElementById("memori-ulang");

        function kocok(arr) {
            for (var i = arr.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1));
                var t = arr[i];
                arr[i] = arr[j];
                arr[j] = t;
            }
            return arr;
        }

        function mulai() {
            memoriState = { langkah: 0, cocok: 0, terbuka: [], kunci: false };
            langkahEl.textContent = "langkah: 0";
            cocokEl.textContent = "cocok: 0/6";
            pesanEl.textContent = "";
            papan.innerHTML = "";

            var pasangan = pixelImages.concat(pixelImages);
            kocok(pasangan);

            pasangan.forEach(function (item, index) {
                var kartu = document.createElement("div");
                kartu.className = "memori-kartu";
                kartu.dataset.src = item.src;
                kartu.dataset.index = index;

                var wajah = document.createElement("div");
                wajah.className = "wajah";
                wajah.style.backgroundImage = "url('" + item.src + "')";

                var simbol = document.createElement("span");
                simbol.className = "simbol";
                simbol.textContent = "?";

                kartu.appendChild(wajah);
                kartu.appendChild(simbol);
                kartu.addEventListener("click", function () {
                    balikKartu(kartu);
                });

                papan.appendChild(kartu);
            });
        }

        function balikKartu(kartu) {
            if (memoriState.kunci) return;
            if (kartu.classList.contains("terbuka") || kartu.classList.contains("cocok")) return;
            if (memoriState.terbuka.length >= 2) return;

            kartu.classList.add("terbuka");
            memoriState.terbuka.push(kartu);

            if (memoriState.terbuka.length === 2) {
                memoriState.langkah++;
                langkahEl.textContent = "langkah: " + memoriState.langkah;

                var a = memoriState.terbuka[0];
                var b = memoriState.terbuka[1];

                if (a.dataset.src === b.dataset.src) {
                    a.classList.add("cocok");
                    b.classList.add("cocok");
                    memoriState.cocok++;
                    cocokEl.textContent = "cocok: " + memoriState.cocok + "/6";
                    memoriState.terbuka = [];

                    if (memoriState.cocok === 6) {
                        pesanEl.textContent = "selamat! selesai dalam " + memoriState.langkah + " langkah 🎉";
                    }
                } else {
                    memoriState.kunci = true;
                    setTimeout(function () {
                        a.classList.remove("terbuka");
                        b.classList.remove("terbuka");
                        memoriState.terbuka = [];
                        memoriState.kunci = false;
                    }, 700);
                }
            }
        }

        tombolUlang.addEventListener("click", mulai);
        mulai();
    }

    /* --- Game 2: Kuis Jaringan Komputer --- */
    var kuisSoal = [
        {
            pertanyaan: "Apa kepanjangan dari LAN?",
            opsi: ["Local Area Network", "Large Access Node", "Linked Area Node", "Local Access Network"],
            benar: 0
        },
        {
            pertanyaan: "Perangkat yang menghubungkan beberapa jaringan berbeda disebut?",
            opsi: ["Switch", "Router", "Modem", "Repeater"],
            benar: 1
        },
        {
            pertanyaan: "Jenis kabel yang paling umum dipakai untuk jaringan LAN adalah?",
            opsi: ["Kabel UTP", "Kabel HDMI", "Kabel Coaxial TV", "Kabel Power"],
            benar: 0
        },
        {
            pertanyaan: "Alamat unik pada perangkat di jaringan disebut?",
            opsi: ["MAC Studio", "IP Address", "URL", "DNS Server"],
            benar: 1
        },
        {
            pertanyaan: "Protokol yang digunakan untuk membuka halaman web adalah?",
            opsi: ["FTP", "SMTP", "HTTP", "POP3"],
            benar: 2
        },
        {
            pertanyaan: "Perangkat yang memperluas jangkauan sinyal Wi-Fi disebut?",
            opsi: ["Access Point", "Firewall", "Server", "Hub Listrik"],
            benar: 0
        },
        {
            pertanyaan: "Topologi jaringan yang menghubungkan semua perangkat ke satu titik pusat disebut?",
            opsi: ["Topologi Ring", "Topologi Bus", "Topologi Star", "Topologi Mesh"],
            benar: 2
        },
        {
            pertanyaan: "DNS pada jaringan berfungsi untuk?",
            opsi: [
                "Menerjemahkan nama domain ke alamat IP",
                "Memberi daya listrik ke router",
                "Menyimpan cadangan data",
                "Mengatur suhu ruang server"
            ],
            benar: 0
        }
    ];

    function buatPanelKuis() {
        var panel = document.createElement("div");
        panel.className = "game-panel";

        panel.innerHTML =
            '<h3>GAME 2 · KUIS JARINGAN</h3>' +
            '<p>uji pemahaman dasar jaringan komputer kamu lewat kuis singkat ini.</p>' +
            '<p class="kuis-progres" id="kuis-progres"></p>' +
            '<p class="kuis-pertanyaan" id="kuis-pertanyaan"></p>' +
            '<div class="kuis-opsi-daftar" id="kuis-opsi-daftar"></div>' +
            '<p class="kuis-skor" id="kuis-skor"></p>' +
            '<button class="kuis-ulang" id="kuis-ulang" type="button" style="display:none;">ulangi kuis</button>';

        setTimeout(initKuis, 0);
        return panel;
    }

    function initKuis() {
        var progresEl = document.getElementById("kuis-progres");
        var pertanyaanEl = document.getElementById("kuis-pertanyaan");
        var opsiEl = document.getElementById("kuis-opsi-daftar");
        var skorEl = document.getElementById("kuis-skor");
        var tombolUlang = document.getElementById("kuis-ulang");

        var nomor = 0;
        var skor = 0;
        var terkunci = false;

        function tampilkanSoal() {
            terkunci = false;
            skorEl.textContent = "";
            var soal = kuisSoal[nomor];
            progresEl.textContent = "soal " + (nomor + 1) + " dari " + kuisSoal.length + " · skor: " + skor;
            pertanyaanEl.textContent = soal.pertanyaan;
            opsiEl.innerHTML = "";

            soal.opsi.forEach(function (teks, i) {
                var tombol = document.createElement("button");
                tombol.className = "kuis-opsi";
                tombol.type = "button";
                tombol.textContent = teks;
                tombol.addEventListener("click", function () {
                    jawab(i, tombol);
                });
                opsiEl.appendChild(tombol);
            });
        }

        function jawab(pilihan, tombolDipilih) {
            if (terkunci) return;
            terkunci = true;

            var soal = kuisSoal[nomor];
            var semuaTombol = opsiEl.querySelectorAll(".kuis-opsi");

            if (pilihan === soal.benar) {
                skor++;
                tombolDipilih.classList.add("benar");
            } else {
                tombolDipilih.classList.add("salah");
                semuaTombol[soal.benar].classList.add("benar");
            }

            setTimeout(function () {
                nomor++;
                if (nomor < kuisSoal.length) {
                    tampilkanSoal();
                } else {
                    selesai();
                }
            }, 900);
        }

        function selesai() {
            progresEl.textContent = "kuis selesai!";
            pertanyaanEl.textContent = "";
            opsiEl.innerHTML = "";
            skorEl.textContent = "skor akhir kamu: " + skor + " / " + kuisSoal.length + " 🌟";
            tombolUlang.style.display = "inline-block";
        }

        tombolUlang.addEventListener("click", function () {
            nomor = 0;
            skor = 0;
            tombolUlang.style.display = "none";
            tampilkanSoal();
        });

        tampilkanSoal();
    }

    /* ============================================================
       3. MINI CHATBOT (asisten otomatis berbasis kata kunci)
       ============================================================ */
    function ambilTeksKontak() {
        var paragraf = document.querySelectorAll(".informasi.kontak p");
        var hasil = {};
        paragraf.forEach(function (p) {
            var teks = p.textContent.trim();
            if (teks.toLowerCase().indexOf("email") === 0) hasil.email = teks;
            if (teks.toLowerCase().indexOf("telepon") === 0) hasil.telepon = teks;
            if (teks.toLowerCase().indexOf("lokasi") === 0) hasil.lokasi = teks;
        });
        return hasil;
    }

    function balasBot(teksMasuk) {
        var t = teksMasuk.toLowerCase();
        var kontakInfo = ambilTeksKontak();

        if (/(^|\s)(halo|hai|hi|pagi|siang|sore|malam)/.test(t)) {
            return "Halo juga! 🌸 Aku asisten otomatis TJKT Smart Network. Kamu bisa tanya soal layanan, harga, atau kontak kami ya.";
        }
        if (t.indexOf("layanan") !== -1 || t.indexOf("jasa") !== -1) {
            return "Kami menyediakan 3 layanan utama: instalasi LAN, konfigurasi router, dan pemasangan Wi-Fi / access point. Mau tahu lebih lanjut soal yang mana?";
        }
        if (t.indexOf("lan") !== -1 && t.indexOf("layanan") === -1) {
            return "Instalasi LAN kami mencakup pemasangan jaringan kabel untuk sekolah, kantor, laboratorium, hingga tempat usaha, rapi dan stabil.";
        }
        if (t.indexOf("router") !== -1) {
            return "Untuk konfigurasi router, kami atur agar jaringan kamu aman, stabil, dan mudah digunakan sehari-hari.";
        }
        if (t.indexOf("wifi") !== -1 || t.indexOf("wi-fi") !== -1 || t.indexOf("akses poin") !== -1 || t.indexOf("access point") !== -1) {
            return "Pemasangan Wi-Fi / access point kami membantu memperluas jangkauan internet ke seluruh ruangan.";
        }
        if (t.indexOf("harga") !== -1 || t.indexOf("biaya") !== -1 || t.indexOf("tarif") !== -1) {
            return "Untuk info harga terbaru, silakan hubungi kami langsung ya, biar disesuaikan dengan kebutuhan jaringanmu 😊";
        }
        if (t.indexOf("kontak") !== -1 || t.indexOf("hubungi") !== -1 || t.indexOf("alamat") !== -1 || t.indexOf("lokasi") !== -1 || t.indexOf("telepon") !== -1 || t.indexOf("email") !== -1) {
            var bagian = [];
            if (kontakInfo.email) bagian.push(kontakInfo.email);
            if (kontakInfo.telepon) bagian.push(kontakInfo.telepon);
            if (kontakInfo.lokasi) bagian.push(kontakInfo.lokasi);
            return bagian.length ? "Ini kontak kami: " + bagian.join(" · ") : "Silakan cek bagian 'Hubungi Kami' di halaman ini ya.";
        }
        if (t.indexOf("terima kasih") !== -1 || t.indexOf("makasih") !== -1 || t.indexOf("thanks") !== -1) {
            return "Sama-sama! 🌷 Senang bisa membantu.";
        }
        return "Maaf, aku belum paham pertanyaan itu 🥺 Coba tanya soal 'layanan', 'harga', atau 'kontak' ya!";
    }

    function buatChatbot() {
        var tombolFloating = document.createElement("button");
        tombolFloating.className = "chatbot-tombol";
        tombolFloating.type = "button";
        tombolFloating.setAttribute("aria-label", "Buka chatbot TJKT Smart Network");
        tombolFloating.textContent = "💬";

        var panel = document.createElement("div");
        panel.className = "chatbot-panel";
        panel.innerHTML =
            '<div class="chatbot-header"><span>asisten TJKT (chatbot mini)</span><button type="button" id="chatbot-tutup" aria-label="Tutup chatbot">✕</button></div>' +
            '<div class="chatbot-pesan-area" id="chatbot-pesan-area"></div>' +
            '<div class="chatbot-cepat">' +
            '<button type="button" data-tanya="layanan apa saja?">layanan</button>' +
            '<button type="button" data-tanya="berapa harganya?">harga</button>' +
            '<button type="button" data-tanya="kontaknya apa?">kontak</button>' +
            '</div>' +
            '<div class="chatbot-input-area">' +
            '<input type="text" id="chatbot-input" placeholder="tulis pertanyaanmu..." />' +
            '<button type="button" class="chatbot-kirim" id="chatbot-kirim" aria-label="Kirim pesan">➤</button>' +
            '</div>';

        document.body.appendChild(tombolFloating);
        document.body.appendChild(panel);

        var areaPesan = panel.querySelector("#chatbot-pesan-area");
        var input = panel.querySelector("#chatbot-input");
        var kirim = panel.querySelector("#chatbot-kirim");
        var tutup = panel.querySelector("#chatbot-tutup");

        function tambahBubble(teks, jenis) {
            var bubble = document.createElement("div");
            bubble.className = "chatbot-bubble " + jenis;
            bubble.textContent = teks;
            areaPesan.appendChild(bubble);
            areaPesan.scrollTop = areaPesan.scrollHeight;
        }

        function kirimPesan(teks) {
            if (!teks) return;
            tambahBubble(teks, "pengguna");
            setTimeout(function () {
                tambahBubble(balasBot(teks), "bot");
            }, 400);
        }

        var sudahDibuka = false;
        tombolFloating.addEventListener("click", function () {
            panel.classList.toggle("terbuka");
            if (!sudahDibuka && panel.classList.contains("terbuka")) {
                sudahDibuka = true;
                tambahBubble("Hai! Aku asisten otomatis TJKT Smart Network 🌷 Tanya-tanya soal layanan jaringan kami yuk!", "bot");
            }
        });

        tutup.addEventListener("click", function () {
            panel.classList.remove("terbuka");
        });

        kirim.addEventListener("click", function () {
            kirimPesan(input.value.trim());
            input.value = "";
        });

        input.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                kirimPesan(input.value.trim());
                input.value = "";
            }
        });

        panel.querySelectorAll(".chatbot-cepat button").forEach(function (tombolCepat) {
            tombolCepat.addEventListener("click", function () {
                kirimPesan(tombolCepat.dataset.tanya);
            });
        });
    }

    /* ============================================================
       INISIALISASI
       ============================================================ */
    document.addEventListener("DOMContentLoaded", function () {
        if (!main || !kontakSection) return;
        buatGaleri();
        buatGames();
        buatChatbot();
    });
})();
