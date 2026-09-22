# IMPLEMENTATION PLAN — Penerapan Desain Baru (Redesign) ke Situs Asli

> Instruksi kerja untuk AI agent (Claude Code, Cursor, Copilot Agent, dll).
> Taruh file ini **dan** `portfolio-mockup.html` di root repo, lalu perintahkan:
> **"Baca IMPLEMENTATION_PLAN_REDESIGN.md dan `portfolio-mockup.html`. Kerjakan fase demi fase di branch baru. Berhenti dan tanya saya di setiap titik 🛑."**

---

## 0. Hubungan dengan dokumen sebelumnya

Ada dua dokumen. Jangan jalankan keduanya secara paralel dari nol — dokumen ini **menggantikan** bagian desain dan konten dari `IMPLEMENTATION_PLAN.md` yang lama, karena sekarang sudah ada mockup jadi yang disetujui pemilik.

| Dari `IMPLEMENTATION_PLAN.md` (lama) | Status |
|---|---|
| Fase 1 — Privasi | **Tetap berlaku.** Kerjakan lebih dulu bila belum, verifikasi ulang di Fase 1 dokumen ini |
| Fase 2 — Bug dan sisa template | Sebagian besar **tidak relevan lagi** karena markup lama akan diganti total. Yang tetap relevan: hapus `admin.html`, `js/config.js`, dan file sisa template lain (lihat Fase 9 di sini) |
| Fase 3 — Konten, Fase 4 — Desain | **Digantikan** oleh dokumen ini, karena kontennya sekarang mengikuti mockup |
| Fase 5 — SEO dan performa | **Tetap berlaku**, diintegrasikan ulang di Fase 10–11 di sini |
| Fase 6 — Bersihkan repo | **Tetap berlaku**, diulang di Fase 9 di sini karena daftar file berubah (lebih banyak file lama yang kini tidak terpakai) |
| Fase 7 — Fitur opsional | Tidak dibahas di sini. Tetap opsional, lewati kecuali diminta |

**Sumber kebenaran visual dan interaksi** untuk redesign ini adalah file `portfolio-mockup.html` (dipublikasikan di `https://claude.ai/artifact/Gne9xXrTr215kXcYS6ZFDZ`). Screenshot di chat sebelumnya hanya gambaran; **kode di file itu yang otoritatif** (struktur HTML, nama class CSS, dan logika JavaScript).

---

## 1. Ringkasan perubahan

Redesign ini mengganti total tampilan dan sebagian besar markup situs, **kecuali Hero yang sengaja dipertahankan** (layout, animasi partikel, dan efek mengetik "I like ..." sama seperti versi lama — hanya ditambah 1 kalimat dan 2 tombol CTA).

Yang baru:
- Bagian About, Pengalaman, Tech Stack, Sertifikat, dan Kontak dirancang ulang dengan palet satu-aksen (amber) yang konsisten.
- Bagian Proyek dirombak jadi format studi kasus: 1 kartu unggulan besar, 2 kartu sedang, dan daftar "Proyek lainnya".
- **Dua halaman baru**: "Semua Proyek" (grid, filter kategori, pencarian) dan "Detail Proyek" (per proyek, dengan breadcrumb dan navigasi ke proyek lain), memakai **router berbasis URL hash** (`#/proyek`, `#/proyek/<slug>`) — tanpa reload halaman, tanpa server khusus, tetap kompatibel dengan GitHub Pages.

**Keputusan arsitektur penting — bacaan wajib sebelum mulai:**
1. **Tidak ada framework dan tidak ada build step.** Tetap HTML/CSS/JS murni, konsisten dengan situs asli dan hosting GitHub Pages.
2. **Gambar TIDAK boleh tetap sebagai data URI base64.** Di file mockup, gambar disematkan sebagai `data:image/webp;base64,...` supaya mockup bisa dikirim sebagai satu file. Di situs asli, ini **wajib diekstrak jadi file gambar sungguhan** di `images/`, dirujuk dengan `<img src="images/...">`. Base64 memperbesar HTML, tidak bisa di-cache terpisah oleh browser, dan menyulitkan perawatan. Langkah ekstraksinya ada di Fase 0.2.
3. **Bootstrap, jQuery, AOS, Owl Carousel, Magnific Popup, Stellar, dan particles.min.js (versi lama) tidak lagi dibutuhkan** oleh markup baru — mockup dibangun tanpa dependensi itu (partikel hero pakai `<canvas>` vanilla, lightbox pakai `<dialog>` native). Setelah redesign selesai dan diverifikasi, semua library itu **dihapus** dari `index.html` dan dari repo (kecuali ada bagian lama yang sengaja dipertahankan — cek dulu, lihat Fase 9). Ini pengurangan berat halaman yang besar.
4. **Data proyek disimpan sebagai satu array JavaScript** (`PROJ`, lihat Fase 7), bukan ditulis berulang di HTML. Menambah proyek baru nantinya = menambah satu entri di array itu.
5. **File baru:** `css/redesign.css` (CSS custom milik desain baru, dimuat terakhir) dan `js/redesign.js` (particles hero, efek mengetik, router, data proyek, lightbox). Jangan menaruh CSS/JS baru langsung di `<style>`/`<script>` inline di `index.html` — repo jadi sulit dirawat.

---

## 2. Aturan kerja agent (WAJIB, sama seperti plan sebelumnya)

1. **Jangan mengarang konten.** Semua salinan teks di mockup (deskripsi proyek, fitur, ringkasan) adalah **contoh**, bukan final. Sebelum dipakai sebagai konten sungguhan, cocokkan dengan data pemilik di Fase 0.1. Data yang belum ada → tulis `TODO_OWNER: <apa yang dibutuhkan>` di kode, jangan ditebak, dan catat di `docs/OPEN_QUESTIONS.md`.
2. **Kerja di branch baru**, bukan `main`: `git checkout -b redesign/v2`. Push ke `main` langsung online lewat GitHub Pages.
3. **Satu commit per fase.** Format: `feat:`, `fix:`, `content:`, `style:`, `perf:`, `seo:`, `chore:`.
4. **Jangan force-push atau menulis ulang git history** tanpa persetujuan eksplisit pemilik.
5. **Verifikasi tiap fase** dengan skrip di bagian 12 sebelum commit.
6. **Semua isi repo ini publik** (GitHub Pages meng-upload seluruh repo). Jangan menaruh data pribadi di mana pun, termasuk di `docs/OPEN_QUESTIONS.md`.
7. **Aksesibilitas dan responsif bukan opsional.** Mockup sudah menyertakan `:focus-visible`, `role`, `aria-*`, dan `prefers-reduced-motion` — pertahankan semua itu saat porting, jangan dihapus demi "menyederhanakan" kode.

---

## 3. Data yang dibutuhkan dari pemilik

Tanyakan **sekali di awal** (gabungan dari plan lama + kebutuhan proyek baru). Lanjut dengan default bila belum dijawab.

| # | Kebutuhan | Default bila belum dijawab |
|---|---|---|
| D1 | Foto profil baru (potret bersih, ≥ 800×1000) | Pakai foto lama yang sudah di-crop di mockup |
| D2 | File CV (PDF, tanpa alamat/tanggal lahir) | Sembunyikan tombol "Unduh CV" |
| D3 | Email, GitHub, Instagram yang benar | Pakai yang sudah ada di mockup |
| D4 | Nomor HP: tampilkan (via tombol WhatsApp) atau tidak sama sekali | Tidak ditampilkan |
| D5 | **Per proyek** yang tampil (Bank Sampah Digital, Marketplace, Sistem Tabungan Digital, +lainnya): URL demo publik dan URL repo GitHub. Bila tidak boleh dipublikasikan, jangan tampilkan proyek itu | Tombol "Lihat demo"/"Kode sumber" disembunyikan untuk proyek tanpa URL (lihat Fase 7.4) |
| D6 | Screenshot asli **Marketplace multi-vendor** dan **Sistem Tabungan Digital** (crop bersih, tanpa chrome browser) | Tetap pakai ilustrasi SVG placeholder yang ada di mockup, dengan label "Tangkapan layar menyusul" |
| D7 | Untuk tiap proyek: 2–4 kalimat "Tentang proyek", dan bila ada, cerita latar belakang/tantangan/hasil nyata (bukan karangan) | Pakai deskripsi ringkas di mockup, tanpa klaim hasil |
| D8 | Proyek tambahan di luar 5 yang sudah ada di mockup (mis. Spero, cellomarketplace) — cek dulu izin publikasi | Tidak ditambahkan |
| D9 | Skill yang benar-benar dikuasai (Tech Stack), dikelompokkan | Pakai daftar yang sudah ada di mockup |
| D10 | Endpoint form kontak (Formspree/Web3Forms) bila form ingin benar-benar mengirim | Form diganti tombol kontak langsung (Email/GitHub/Instagram) |
| D11 | Domain final untuk `canonical`/`og:url` | Pakai URL GitHub Pages |
| D12 | Gambar `og:image` (1200×630) | `TODO_OWNER`, buat sederhana dari elemen desain yang ada |

---

## FASE 0 — Persiapan dan ekstraksi aset

### 0.1 Setup
```bash
git checkout -b redesign/v2
python -m http.server 8000   # atau Live Server
```
Kirim pertanyaan D1–D12 ke pemilik (`docs/OPEN_QUESTIONS.md`), lanjut dengan default untuk yang belum dijawab.

### 0.2 Ekstrak gambar base64 dari mockup jadi file asli
`portfolio-mockup.html` memuat gambar berikut sebagai `data:image/webp;base64,...`: elemen `#img-bank`, `#img-scratch`, `#img-porto`, dan 4 gambar sertifikat di section `#sertifikat`. Ekstrak semuanya jadi file `.webp` nyata:

```python
# extract_assets.py — jalankan dari root repo, di sebelah portfolio-mockup.html
import re, base64, os

html = open("portfolio-mockup.html", encoding="utf-8").read()
os.makedirs("images/projects", exist_ok=True)

# 1) Gambar proyek (punya id, mudah ditandai)
targets = {
    'img-bank': 'images/projects/bank-sampah-digital.webp',
    'img-scratch': 'images/projects/geometry-dash-replica.webp',
    'img-porto': 'images/projects/portofolio-v1.webp',
}
for img_id, out_path in targets.items():
    m = re.search(r'id="%s"[^>]*src="data:image/webp;base64,([^"]+)"' % img_id, html)
    if not m:
        m = re.search(r'src="data:image/webp;base64,([^"]+)"[^>]*id="%s"' % img_id, html)
    assert m, f"tidak ketemu: {img_id}"
    open(out_path, "wb").write(base64.b64decode(m.group(1)))
    print("tersimpan:", out_path)

# 2) Sertifikat (4 buah, urutan sesuai kemunculan di section #sertifikat)
os.makedirs("images/Sertifikat", exist_ok=True)
sec = html[html.index('id="sertifikat"'):html.index('id="kontak"')]
cert_names = ["belajar-dasar-ai", "frontend-beginner", "backend-beginner", "database-mysql-beginner"]
matches = re.findall(r'src="data:image/webp;base64,([^"]+)"', sec)
assert len(matches) == 4, f"jumlah sertifikat ketemu: {len(matches)}, harusnya 4"
for name, b64 in zip(cert_names, matches):
    open(f"images/Sertifikat/{name}.webp", "wb").write(base64.b64decode(b64))
    print("tersimpan:", f"images/Sertifikat/{name}.webp")
```
```bash
pip install --break-system-packages pillow  # tidak dipakai di skrip ini, tapi siapkan untuk Fase 8
python extract_assets.py
git rm --cached images/*.png 2>/dev/null  # jangan hapus fisik dulu, hanya jika sudah dipastikan tak dipakai (lihat Fase 9)
```
Setelah ini, **hapus semua string base64** dari markup yang di-porting — Fase 4–8 memakai `src="images/..."`, bukan data URI.

### 0.3 Font brand (Mustardo)
Mockup memuat font ini via `@font-face` dengan `src: url(data:font/woff2;base64,...)`. Situs asli sudah punya file font aslinya di `fonts/mustardo/mustardo-webfont.woff2` dan `.woff`. Di `redesign.css`, ganti deklarasi `@font-face` memakai path file, bukan base64:
```css
@font-face{
  font-family:'Mustardo';
  src:url('../fonts/mustardo/mustardo-webfont.woff2') format('woff2'),
      url('../fonts/mustardo/mustardo-webfont.woff') format('woff');
  font-display:swap;
}
```

**Selesai bila:** folder `images/projects/`, `images/Sertifikat/*.webp` berisi file asli (bukan base64), dan font brand memakai path file.

---

## FASE 1 — Privasi (cek ulang, walau sudah dikerjakan sebelumnya)

Sama seperti `IMPLEMENTATION_PLAN.md` Fase 1. Jalankan lagi karena redesign menulis ulang banyak bagian HTML dan gampang tanpa sadar menyalin data lama.

```bash
grep -rn -i -E "Kp\. Gedong|Kemiri Muka|16424|10 November|2008" --include="*.html" --include="*.js" --include="*.md" .
```
Harus kosong. Pastikan juga bagian About baru (Fase 5) tidak memuat alamat lengkap atau tanggal lahir — mockup sudah benar (hanya "Depok, Jawa Barat"), jangan diubah mundur saat porting.

---

## FASE 2 — Fondasi: `<head>`, urutan CSS/JS, token warna

### 2.1 `<head>` baru
```html
<link rel="stylesheet" href="css/style.css">   <!-- tetap, untuk elemen lama yang belum diganti -->
<link rel="stylesheet" href="css/main.css">    <!-- tetap -->
<link rel="stylesheet" href="css/redesign.css"><!-- BARU, dimuat terakhir agar override menang -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```
Font Awesome cukup satu versi (lihat `IMPLEMENTATION_PLAN.md` 2.3). Hapus `css/bootstrap.min.css` dan style Owl/Magnific/AOS **hanya setelah** Fase 9 memastikan tidak ada elemen lama yang masih memakainya.

### 2.2 Buat `css/redesign.css`
Salin **seluruh isi** tag `<style>` dari `portfolio-mockup.html` (dari `:root{` sampai penutup blok `@media (prefers-reduced-motion:reduce){...}` di akhir) ke file baru ini. Ini termasuk:
- Token warna (`:root{--bg:...}` dst.) dan dukungan `prefers-color-scheme`/`data-theme`.
- Semua class: `.hero`, `.about`, `.cols`, `.timeline`, `.awards`, `.pj`, `.pgrid`, `.pcard`, `.olist`, `.orow`, `.stack`, `.certs`, `dialog`, `.contact`, `.ggrid`, `.gcard`, `.toolbar`, `.fchip`, `.dhead`, `.dgrid`, `.dside`, `.ncard`, dst.
- Semua `@media` query di dalamnya (termasuk yang khusus halaman Semua Proyek/Detail, ditambahkan pada iterasi kedua mockup).

**Jangan mengedit isinya saat menyalin di fase ini** — porting dulu apa adanya, penyesuaian konten dilakukan di fase-fase berikutnya lewat HTML, bukan dengan mengubah CSS.

### 2.3 Buat `js/redesign.js`
Salin **seluruh isi** tag `<script>` mockup (dari `(function(){` sampai `})();` di baris terakhir) ke file baru ini, lalu sesuaikan (detail per bagian ada di Fase 4–8):
- Bagian particles hero, efek mengetik, navbar, lightbox: salin apa adanya.
- Bagian `IMG={ bank:..., scratch:..., porto:... }`: ganti dari `document.getElementById('img-bank').src` (yang mengambil dari `<img>` tersembunyi berisi base64) menjadi path string langsung:
  ```js
  var IMG={ bank:'images/projects/bank-sampah-digital.webp', scratch:'images/projects/geometry-dash-replica.webp', porto:'images/projects/portofolio-v1.webp' };
  ```
  Hapus blok `<div hidden>...</div>` yang menampung `<img id="img-bank">` dkk. — tidak dibutuhkan lagi.
- Bagian `SVGT={ market:..., tab:... }` yang mengambil dari `<template>`: **boleh dipertahankan** apa adanya (ilustrasi placeholder), atau — bila D6 sudah terisi — diganti jadi path gambar asli dengan pola yang sama seperti `IMG`. Lihat Fase 7.5.
- Data proyek (array `PROJ`): lihat Fase 7.2, ini yang paling butuh input dari pemilik.

Di `index.html`, muat sebelum `</body>`:
```html
<script src="js/redesign.js" defer></script>
```
Skrip lama (`js/app.js`, `js/main.js`, dan seluruh dependensi jQuery/Bootstrap/AOS/Owl) **belum dihapus dulu** — tunggu sampai Fase 9 memastikan tidak ada bagian HTML lama yang masih memakainya.

**Verifikasi Fase 2:**
```bash
node -c js/redesign.js   # kalau ada Node.js terpasang, cek sintaks valid
```
Buka halaman di browser, console harus tanpa error (walau tampilan belum berubah — HTML masih lama, hanya file CSS/JS baru sudah termuat).

---

## FASE 3 — Struktur halaman: `<main>` beranda + dua `<main>` baru

Di mockup, seluruh isi `<body>` (selain `<header>` dan `<footer>`) dibungkus tiga blok:
```html
<main id="view-home">...(Hero, About, Pengalaman, Proyek, Tech Stack, Sertifikat, Kontak)...</main>
<main id="view-projects" hidden>...(Semua Proyek)...</main>
<main id="view-detail" hidden>...(Detail Proyek)...</main>
```
Router di `redesign.js` (fungsi `route()`, `show()`) menampilkan salah satu dari ketiganya berdasarkan `location.hash`, tanpa reload halaman.

**Tindakan:** bungkus konten `index.html` yang sudah di-redesign (hasil Fase 4–8) dalam `<main id="view-home">`, lalu tambahkan dua `<main>` kosong (`view-projects`, `view-detail`) persis seperti di mockup, isi strukturnya sesuai Fase 7.3.

Navbar (`<header class="nav">`) dan struktur menu (`.nav-links`, tombol `.nav-toggle`) disalin dari mockup apa adanya — sudah termasuk highlight menu aktif (scrollspy) dan menu mobile yang bisa dibuka/tutup.

---

## FASE 4 — Hero (dipertahankan, hanya tambahan kecil)

Bandingkan `<section class="hero" id="beranda">` di mockup dengan hero lama di `index.html`. **Yang dipertahankan:** layout terpusat, `<canvas id="particles">`, teks "Hey! I am" → nama → "I like `<span class="typed">`", tiga chevron scroll-down.

**Yang ditambahkan** (baru, tidak ada di versi lama):
1. `id="home-section"` pada `<section class="hero">` — memperbaiki bug lama di mana `href="#home-section"` di navbar/footer tidak punya target (lihat `IMPLEMENTATION_PLAN.md` 2.4).
2. `<p class="hero-sub rise" style="--i:3">` — satu kalimat value proposition. Isi dari D-list/profil pemilik, **bukan** disalin mentah dari mockup jika pemilik ingin kalimat berbeda.
3. `<div class="hero-cta rise" style="--i:4">` dengan dua tombol: `Lihat proyek` (`href="#proyek"`) dan `Hubungi saya` (`href="#kontak"`).

**Bug lama yang WAJIB diperbaiki saat porting** (lihat `IMPLEMENTATION_PLAN.md` 2.6): `js/main.js` lama memanggil `document.querySelector(".tab-slider")` yang tidak ada di HTML, menyebabkan `TypeError` di console. Setelah tab lama (Projects/Certificates/Tech Stack) dihapus total di Fase 7–8, kode `moveSlider()` di `js/main.js` juga ikut tidak relevan — hapus pemanggilannya, atau hapus seluruh fungsi itu dari `js/main.js` bila tidak dipakai bagian lain.

Efek mengetik dan partikel di hero sudah diimplementasikan ulang secara vanilla di `redesign.js` (tidak pakai `particles.min.js` versi lama). Pastikan hanya **satu** implementasi partikel yang aktif — jangan biarkan `particles.min.js` lama dan canvas baru berjalan bersamaan.

**Verifikasi:** scroll ke hero, pastikan animasi titik-titik amber bergerak, efek mengetik berganti kata, dan kedua tombol CTA berfungsi.

---

## FASE 5 — About

Ganti section About lama dengan struktur `.about`/`.photo-wrap`/`.facts` dari mockup.

- Ganti `<img src="data:image/webp;base64,...">` (foto profil) menjadi `<img src="images/me.webp" ...>`. Bila D1 sudah terisi (foto baru), pakai file itu; kalau belum, konversi `images/me.png` yang ada ke `.webp` (lihat Fase 8) dan crop sesuai `object-position:center top` yang sudah diset di CSS.
- Isi `<dl class="facts">`: Lokasi tetap "Depok, Jawa Barat" (**bukan alamat lengkap**), Sekolah dan Fokus sesuai data pemilik.
- Paragraf About: pakai kalimat dari pemilik (D-list), bukan disalin mentah dari mockup bila pemilik ingin redaksi berbeda. **Jangan** memasukkan kembali tipe STIFIn atau data pribadi sensitif.
- Tombol "Unduh CV": aktifkan `href` ke file PDF hanya bila D2 terisi; kalau tidak, hapus class `is-todo` dan tombolnya sekalian (jangan biarkan tombol mati tanpa keterangan).

---

## FASE 6 — Pengalaman, Pendidikan, Penghargaan

Salin struktur `.cols`/`.timeline`/`.awards` dari mockup. Isi datanya **harus sama dengan yang sudah diverifikasi di `IMPLEMENTATION_PLAN.md` Fase 2.3** (tanggal diseragamkan, "FIGTHER"→"FIGHTER", "Tanggerang"→"Tangerang", duplikasi kalimat dihapus). Jangan menyalin ulang data lama yang belum diperbaiki.

---

## FASE 7 — Proyek: section utama + halaman Semua Proyek + halaman Detail

Ini bagian terbesar dan paling penting. Kerjakan berurutan.

### 7.1 Section "Proyek" di beranda
Salin struktur `.pj` (kartu unggulan Bank Sampah Digital), `.pgrid` (2 kartu sedang), dan `.olist`/`.orow` (Proyek lainnya) dari mockup.

- Ganti semua `src="data:image/webp;base64,%%BANK%%"` (atau hasil bakenya) menjadi `src="images/projects/bank-sampah-digital.webp"`.
- Tombol "Lihat demo"/"Kode sumber": isi `href` sungguhan dan **hapus class `is-todo`** untuk proyek yang datanya sudah ada (D5). Untuk yang belum ada URL publik, **sembunyikan tombolnya** (jangan biarkan `href="#"` kosong — ini termasuk bug yang harus dihindari, lihat `IMPLEMENTATION_PLAN.md` 2.2).
- Tautan `<a href="#/proyek/bank-sampah-digital">Detail proyek</a>` dan judul kartu yang mengarah ke halaman detail — **pertahankan**, ini bagian dari fitur baru.
- Ilustrasi SVG untuk Marketplace dan Sistem Tabungan Digital: pertahankan sampai D6 terisi (lihat 7.5).

### 7.2 Data proyek (`PROJ`) di `js/redesign.js`
Ini objek tunggal yang menjadi sumber data untuk section beranda **dan** kedua halaman baru. Struktur field (per entri):

```js
{
  slug:        // string unik, dipakai di URL (#/proyek/<slug>), huruf kecil, pisahkan dengan tanda hubung
  title:       // nama proyek
  cat:         // kategori untuk filter, mis. 'laravel' atau 'belajar' — tentukan daftar kategori yang masuk akal untuk semua proyek yang ada, JANGAN dipaksa hanya 2 kategori dari mockup bila proyek baru butuh kategori lain
  tags:        // array badge teknologi, tampil di kartu dan detail
  short:       // 1 kalimat untuk kartu (grid Semua Proyek)
  lead:        // 1-2 kalimat untuk bagian atas halaman detail (boleh sama dengan short)
  media:       // { type:'img', key:'...', bar:'...', alt:'...' } jika sudah ada screenshot asli,
               // atau { type:'svg', key:'...', bar:'...' } jika masih placeholder ilustrasi
  about:       // array paragraf untuk "Tentang proyek" di halaman detail — HANYA dari data pemilik (D7), jangan dikarang
  feats:       // array { i: nama-ikon, t: judul fitur, d: deskripsi } — kosongkan [] jika belum ada rincian fitur
  meta:        // array pasangan [label, nilai] untuk sidebar "Ringkasan" (Untuk, Peran, Sejak, Jenis, dll.)
  full:        // true HANYA jika datanya sudah lengkap dan terverifikasi (menghilangkan kotak "TODO" di halaman detail)
}
```
Aturan pengisian:
- **Jangan** menandai `full:true` kecuali `about`, `feats` (atau sengaja `[]` bila memang proyek sederhana), dan `meta` sudah diisi dari data nyata pemilik.
- Proyek tanpa `full:true` otomatis menampilkan kotak `.todo-box` di halaman detail (sudah ada di JS mockup, fungsi `renderDetail`) — ini fitur yang disengaja, **jangan dihapus**, karena menandai ke pengunjung bahwa halaman itu masih dilengkapi, lebih baik daripada memalsukan konten kosong dengan teks umum.
- Untuk menambah proyek baru: tambah satu entri baru di array `PROJ`. Tidak perlu mengubah HTML di bagian mana pun — grid dan halaman detail otomatis merender dari array ini (lihat fungsi `renderAll`, `cardHTML`, `renderDetail` di `redesign.js`).
- Field `IMG`/`SVGT` (lookup gambar) harus punya entri yang cocok dengan setiap `media.key` yang dipakai di `PROJ`. Kalau menambah proyek dengan screenshot baru, tambahkan juga entrinya di objek `IMG`.

🛑 **Sebelum mengisi field `about`, `feats`, dan `meta` proyek Marketplace multi-vendor dan Sistem Tabungan Digital dengan detail baru (bukan yang sudah ada di mockup), pastikan datanya berasal dari D7 milik pemilik — jangan menebak fitur yang belum dikonfirmasi.**

### 7.3 Halaman "Semua Proyek"
Salin `<main id="view-projects">` dari mockup apa adanya: breadcrumb, judul, deskripsi, `.toolbar` (filter chip `#fchips` + pencarian `#q`), `#count`, `.ggrid`, `#emptyMsg`.

Salin juga bagian JS terkait dari `redesign.js`:
- Objek `CATS` (daftar kategori untuk chip filter) — **sesuaikan** dengan kategori yang dipakai di `PROJ` (7.2). Kalau kategori baru ditambahkan di `PROJ`, tambahkan juga entrinya di `CATS` supaya ada chip filternya.
- Fungsi `matches()`, `cardHTML()`, `renderChips()`, `renderAll()`, dan event listener untuk `gChips`/`gQ`.
- Kartu placeholder "Proyek berikutnya" (elemen `.gcard.empty` yang dirender otomatis saat filter = Semua dan pencarian kosong) — **pertahankan**, ini elemen desain yang disengaja, bukan bug.

### 7.4 Halaman "Detail Proyek"
Salin `<main id="view-detail">` dan fungsi `renderDetail()` dari `redesign.js`. Perhatikan bagian ini di dalam `renderDetail`:
```js
var main='<h2>Tentang proyek</h2>'+p.about.map(...)...
if(p.feats.length){ main+='<h2>Fitur utama</h2>...' }
if(p.modul){ main+='<h2>'+esc(p.modulTitle)+'</h2>...' }
if(!p.full){ main+='<div class="todo-box">...</div>' }
```
Field opsional `modul`/`modulTitle` (dipakai khusus Bank Sampah Digital untuk menampilkan daftar modul panel admin) **boleh ditambahkan ke proyek lain** bila relevan (mis. proyek dengan banyak modul/menu), atau dihapus dari objek proyek yang tidak membutuhkannya — kode sudah menangani field opsional ini dengan pengecekan `if(p.modul)`.

Tombol "Lihat demo"/"Kode sumber" di halaman detail: sama seperti 7.1, isi `href` nyata dan hapus `is-todo` hanya untuk proyek dengan URL terverifikasi (D5).

### 7.5 Mengganti ilustrasi placeholder dengan screenshot asli
Begitu D6 terisi (screenshot Marketplace dan Sistem Tabungan Digital sudah ada):
1. Crop screenshot (buang tab dan address bar browser, sama seperti perlakuan Bank Sampah Digital — lihat `IMPLEMENTATION_PLAN.md` bagian gambar), simpan sebagai `images/projects/marketplace-multi-vendor.webp` dan `images/projects/sistem-tabungan-digital.webp`.
2. Di `js/redesign.js`, tambahkan entri baru ke `IMG`, lalu ubah `media` proyek terkait di `PROJ` dari `{type:'svg', key:'market', ...}` menjadi `{type:'img', key:'marketplace-multi-vendor', bar:'...', alt:'...deskripsi screenshot...'}`.
3. Hapus `<template id="tpl-market">`/`<template id="tpl-tab">` dan referensi `SVGT` yang sudah tidak dipakai, **hanya setelah** dipastikan tidak ada proyek lain yang masih memakainya sebagai placeholder.

**Verifikasi Fase 7 (jalankan sebelum commit):**
- Klik "Lihat semua proyek" dari beranda → halaman Semua Proyek tampil, judul tab berubah, URL berubah jadi `#/proyek`.
- Klik tiap chip filter → jumlah kartu berubah sesuai kategori, angka di label chip sesuai jumlah asli.
- Ketik di kolom pencarian → grid menyaring secara langsung; kosongkan hasil pencarian dengan kata acak → pesan "Tidak ada proyek yang cocok" muncul.
- Klik kartu proyek mana pun → halaman Detail tampil, breadcrumb benar, screenshot bisa diperbesar (lightbox), dua kartu "Proyek lainnya" di bawah mengarah ke proyek lain yang benar.
- Salin URL `#/proyek/<slug>` langsung ke address bar baru (deep link) → halaman detail yang benar langsung tampil tanpa harus lewat beranda dulu.
- Tombol back browser setelah beberapa kali navigasi → kembali ke halaman sebelumnya dengan benar.
- Buka `#/proyek/slug-tidak-ada` → tidak error, otomatis menampilkan halaman Semua Proyek (perilaku ini sudah ada di fungsi `route()`).

---

## FASE 8 — Tech Stack, Sertifikat, Kontak, Footer

### 8.1 Tech Stack
Salin struktur `.stack` dari mockup. Isi grup dan daftar skill sesuai D9 (jangan mencantumkan skill yang belum dikonfirmasi pemilik, termasuk skill yang ada di folder `images/skills/` tapi belum pernah dipakai di proyek manapun).

### 8.2 Sertifikat
Salin struktur `.certs`/`.cert`. Ganti `src="data:image/webp;base64,..."` dengan path hasil ekstraksi di Fase 0.2 (`images/Sertifikat/*.webp`). Salin juga elemen `<dialog id="lb">` dan fungsi lightbox (`openLb`, event listener `.zoom`/`.cert`, `lbClose`) dari `redesign.js` — satu lightbox dipakai bersama oleh sertifikat **dan** tangkapan layar proyek, jangan dibuat dua implementasi terpisah.

Tambahkan tahun terbit dan link verifikasi/ID kredensial pada tiap sertifikat bila pemilik punya datanya (field tambahan boleh disisipkan di HTML kartu sertifikat, mis. `<span class="cert-year">2025</span>`, styling menyesuaikan token yang sudah ada).

### 8.3 Kontak
Salin struktur `.contact`/`.links`/`form.card`. Ikuti D10:
- Bila ada endpoint (Formspree/Web3Forms): set `action`, `method="POST"`, tambahkan honeypot tersembunyi, kirim via `fetch`, tampilkan pesan sukses/gagal di `#status` (elemen ini sudah ada, tinggal isi logikanya — di mockup baru menampilkan pesan placeholder statis, ganti dengan `fetch` sungguhan).
- Bila tidak ada endpoint: **hapus form**, ganti dengan blok tombol kontak langsung memakai `.links` yang sudah ada di mockup (Email/GitHub/Instagram), tambahkan WhatsApp hanya bila D4 mengizinkan.

### 8.4 Footer
Salin footer dari mockup, isi tahun otomatis (sudah ada `document.getElementById('year').textContent=...` di `redesign.js`), hapus kalimat "Mockup desain: teks dan tautan masih contoh" — ganti dengan copyright biasa.

---

## FASE 9 — Bersihkan dependensi dan file lama

Setelah Fase 3–8 selesai dan **halaman sudah tampil benar tanpa mengandalkan CSS/JS lama sama sekali**, baru boleh membersihkan.

1. `grep` untuk memastikan tidak ada elemen HTML yang masih memakai class Bootstrap/AOS/Owl/Magnific/Stellar (mis. `data-aos`, `owl-carousel`, `magnific-popup`, `js-fullheight` dengan Stellar, dsb).
2. Bila bersih, hapus dari `<head>`/sebelum `</body>`: `css/bootstrap.min.css`, `css/animate.css`, `css/aos.css`, `css/owl.carousel.min.css`, `css/owl.theme.default.min.css`, `css/magnific-popup.css`, `js/jquery.min.js`, `js/jquery-migrate-3.0.1.min.js`, `js/bootstrap.min.js`, `js/jquery.waypoints.min.js`, `js/jquery.stellar.min.js`, `js/owl.carousel.min.js`, `js/jquery.magnific-popup.min.js`, `js/aos.js`, `js/jquery.animateNumber.min.js`, `js/scrollax.min.js`, `js/particles.min.js`, `js/app.js`, `js/main.js`.
3. Hapus file-filenya dari repo dengan `git rm` (bukan hanya referensinya di HTML).
4. Gabungkan dengan daftar file tak terpakai dari `IMPLEMENTATION_PLAN.md` bagian 3 (`admin.html`, `js/config.js`, `js/ai-assistant.js`, `js/terminal.js`, `js/hjaf.js`, `index.html.backup`, `FEATURES.md`, `SUMMARY.md`, `INTEGRATION_GUIDE.html`, dst.) — hapus semuanya di commit yang sama.
5. Hapus juga gambar sumber lama yang sudah digantikan (`images/bank sampah.png`, `images/stratch.png`, `images/portofolio v1.png`, `images/about.jpeg` placeholder) **setelah** dipastikan versi `.webp` di `images/projects/` sudah dipakai dan tidak ada referensi tersisa ke file lama.
6. `css/style.css` dan `css/main.css`: **jangan dihapus** kalau masih ada elemen (mis. beberapa utility class Bootstrap grid) yang dipakai; kalau sudah 100% tidak terpakai, boleh dihapus juga — cek dengan `grep` per class sebelum memutuskan.

**Verifikasi:** `grep -rn "bootstrap\|jquery\|owl\.\|magnific\|aos\.js\|stellar" index.html` harus kosong (kecuali memang sengaja dipertahankan dengan alasan tercatat).

---

## FASE 10 — SEO dan performa

Sama seperti `IMPLEMENTATION_PLAN.md` Fase 5, jalankan pada `index.html` versi baru:
- `lang="id"`, `title`, `meta description`, `og:*`, `twitter:card`, `canonical`, JSON-LD `Person`.
- Semua `<img>` non-hero: `loading="lazy" decoding="async" width height`.
- Nama file gambar tanpa spasi (sudah otomatis benar karena Fase 0.2 memberi nama baru tanpa spasi).
- Font Poppins: batasi bobot ke `300,400,500,600,700`.
- `js/redesign.js` dimuat dengan `defer`.

**Target Lighthouse mobile:** Performance ≥ 85 (harusnya lebih mudah tercapai sekarang karena dependensi jQuery/Bootstrap/Owl dihapus di Fase 9), Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 95.

---

## FASE 11 — Aksesibilitas dan QA menyeluruh

Ulangi seluruh checklist di `IMPLEMENTATION_PLAN.md` bagian 9 (render + console, cek link, cek privasi, fungsional manual, Lighthouse), **ditambah** hal spesifik redesign ini:

- Tab keyboard dari awal ke akhir halaman: fokus terlihat jelas di semua link, tombol, chip filter, dan input pencarian (`:focus-visible` sudah ada di CSS, pastikan tidak tertimpa).
- Navigasi hanya dengan keyboard: buka halaman Semua Proyek, tekan Tab ke kartu proyek, tekan Enter → harus membuka detail.
- `prefers-reduced-motion: reduce` (bisa disimulasikan lewat DevTools) → partikel hero berhenti bergerak, animasi `.rise` tidak berjalan (langsung tampil), transisi lightbox tanpa animasi. Semua ini sudah diatur di mockup, pastikan tidak hilang saat porting.
- Screen reader dasar (VoiceOver/NVDA, atau minimal cek atribut): breadcrumb, judul halaman (`document.title` berubah sesuai halaman — sudah diimplementasikan di fungsi `route()`), dan fokus otomatis ke `<h1>` saat berpindah halaman (`h1.setAttribute('tabindex','-1'); h1.focus(...)` sudah ada di `route()` — pastikan tidak dihapus).

---

## FASE 12 — Gambar tambahan (kompresi dan crop)

Untuk gambar yang belum melalui proses Fase 0.2 (foto profil baru dari D1, screenshot Marketplace/Tabungan Digital dari D6, `og:image` dari D12):
```bash
pip install --break-system-packages pillow
python - <<'EOF'
from PIL import Image
im = Image.open("images/sumber.png").convert("RGB")
# crop area aplikasi saja (buang chrome browser), contoh:
im = im.crop((0, 92, im.width, im.height))
im.save("images/projects/nama-proyek.webp", "WEBP", quality=82, method=6)
EOF
```
Target ukuran: proyek ≤ 100 KB, foto profil ≤ 60 KB, sertifikat ≤ 40 KB masing-masing, `og:image` ≤ 300 KB.

---

## 13. Verifikasi otomatis (Playwright) — jalankan sebelum tiap commit fase besar

```python
# qa_redesign.py — jalankan setelah `python -m http.server 8000`
from playwright.sync_api import sync_playwright
BASE = "http://localhost:8000/index.html"
ROUTES = ["", "#/proyek", "#/proyek/bank-sampah-digital", "#/proyek/tidak-ada-slug-ini"]

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, vp in {"desktop": (1366, 768), "mobile": (390, 844)}.items():
        pg = b.new_page(viewport={"width": vp[0], "height": vp[1]})
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        pg.on("requestfailed", lambda r: errors.append("FAILED " + r.url))
        for route in ROUTES:
            pg.goto(BASE + route); pg.wait_for_timeout(1200)
            overflow = pg.evaluate("document.documentElement.scrollWidth > window.innerWidth")
            print(name, route or "#beranda", "| overflow-x:", overflow)
        # uji interaksi dasar di halaman Semua Proyek
        pg.goto(BASE + "#/proyek"); pg.wait_for_timeout(800)
        pg.click("button.fchip[data-f='belajar']"); pg.wait_for_timeout(300)
        count_text = pg.inner_text("#count")
        print(name, "filter belajar ->", count_text)
        pg.fill("#q", "xxxxx-tidak-ada"); pg.wait_for_timeout(300)
        empty_shown = not pg.get_attribute("#emptyMsg", "hidden")
        print(name, "empty state shown:", empty_shown)
        pg.screenshot(path=f"docs/redesign_{name}.png", full_page=True)
        print(name, "errors:", errors or "none")
    b.close()
```
Lolos bila: `overflow-x: False` di semua rute dan ukuran layar, `errors: none`, filter dan pencarian bekerja, dan `empty_shown: True` saat kata kunci pencarian tidak cocok apa pun.

---

## 14. Definition of Done

- [ ] Tidak ada `data:image/...;base64` tersisa di `index.html` — semua gambar adalah file nyata di `images/`
- [ ] `css/redesign.css` dan `js/redesign.js` ada, dimuat dengan urutan benar, tanpa duplikasi definisi dari `style.css`/`main.css` lama yang bentrok
- [ ] Hero tampil sama seperti versi lama (layout, animasi, efek mengetik) ditambah subteks dan 2 tombol CTA
- [ ] Section Proyek beranda, halaman Semua Proyek, dan halaman Detail semuanya merender dari array `PROJ` yang sama — tidak ada data proyek yang ditulis dua kali di tempat berbeda
- [ ] Filter kategori, pencarian, kartu placeholder "Proyek berikutnya", lightbox, dan navigasi "Proyek lainnya" semua berfungsi
- [ ] Deep link `#/proyek/<slug>` langsung membuka halaman yang benar; slug tidak dikenal tidak menyebabkan error
- [ ] Tombol Demo/Kode sumber hanya tampil untuk proyek dengan URL terverifikasi; tidak ada `href=""` atau `href="#"` kosong
- [ ] Tidak ada data pribadi (alamat lengkap, tanggal lahir) di seluruh halaman termasuk dua halaman baru
- [ ] Bootstrap/jQuery/AOS/Owl/Magnific/Stellar/particles.min.js lama sudah dihapus (Fase 9), console tanpa error di semua rute dan kedua ukuran layar
- [ ] Aksesibilitas: fokus terlihat di semua elemen interaktif, halaman baru bisa dijelajah penuh dengan keyboard, `prefers-reduced-motion` dihormati
- [ ] Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 95
- [ ] File lama yang tidak terpakai sudah dihapus dari repo (Fase 9)
- [ ] `grep -rn TODO_OWNER .` tidak menyisakan item yang belum dilaporkan ke pemilik
- [ ] Pemilik meninjau dan menyetujui PR sebelum merge ke `main`

---

## 15. Format laporan agent per fase

```
FASE X — <nama>
Status: selesai / sebagian / diblokir
Perubahan: <file yang diubah/ditambah/dihapus, ringkas>
Verifikasi: <perintah dijalankan + hasil>
Butuh keputusan pemilik: <daftar 🛑 / TODO_OWNER>
Commit: <hash + pesan>
```

## 16. Prompt siap pakai untuk memulai agent

```
Baca IMPLEMENTATION_PLAN_REDESIGN.md dan portfolio-mockup.html di root repo ini.
portfolio-mockup.html adalah sumber kebenaran untuk markup, CSS, dan JavaScript desain baru —
salin strukturnya sesuai instruksi tiap fase, jangan merancang ulang dari nol.
Kerjakan berurutan dari Fase 0 sampai Fase 12 di branch redesign/v2. Patuhi bagian
"Aturan kerja agent": jangan mengarang konten (proyek/hasil/angka yang belum
dikonfirmasi memakai TODO_OWNER), jangan push ke main, jangan force-push.
Tanyakan data D1-D12 sekali di awal, lalu lanjut dengan nilai default untuk yang
belum dijawab. Setelah tiap fase, jalankan verifikasi terkait dan kirim laporan
sesuai format bagian 15. Berhenti di setiap titik 🛑, terutama sebelum mengisi
konten halaman detail proyek yang datanya belum saya konfirmasi.
```