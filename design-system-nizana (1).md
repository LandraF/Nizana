# Design System Website Nizana
**Versi:** 1.0  
**Tahun:** 2026  
**Produk:** Website pemasaran Nizana

---

## 1. Gambaran Umum

Design system ini menjadi panduan visual dan antarmuka untuk pengembangan website pemasaran Nizana. Tujuannya adalah menjaga konsistensi tampilan pada seluruh halaman, memudahkan proses pengembangan, serta membangun pengalaman digital yang selaras dengan karakter merek.

### 1.1 Konsep Desain

**Elegant Feminine with Artistic Touch**

Website mengusung perpaduan warna soft pink, silver grey, terracotta brown, blush pink, dan black. Kombinasi tersebut diarahkan untuk membangun karakter visual yang feminin, elegan, artistik, hangat, dan berkelas.

### 1.2 Brand Personality

- **Feminine:** lembut dan merepresentasikan keanggunan.
- **Graceful:** sederhana, anggun, dan tidak berlebihan.
- **Timeless:** tidak bergantung pada tren visual sesaat.
- **Soft:** menggunakan warna dan komposisi yang nyaman dilihat.
- **Sophisticated:** rapi, matang, dan memiliki kesan eksklusif.

### 1.3 Prinsip Desain

1. **Elegan dan sederhana** — hindari dekorasi yang tidak mendukung informasi.
2. **Product-first** — foto dan informasi produk menjadi fokus utama.
3. **Mudah digunakan** — navigasi dan tindakan penting harus mudah ditemukan.
4. **Konsisten** — warna, tipografi, jarak, tombol, dan komponen digunakan secara konsisten.
5. **Responsif** — pengalaman tetap nyaman pada desktop, tablet, dan ponsel.
6. **Terpercaya** — informasi produk, kontak, lokasi, dan kebijakan disajikan secara jelas.

---

## 2. Warna

Warna digunakan untuk membangun identitas visual dan membedakan fungsi antarmuka. Warna lembut sebaiknya digunakan sebagai aksen atau latar, sedangkan teks utama menggunakan warna gelap agar tetap terbaca.

### 2.1 Palet Warna Utama

| Nama warna | Kode HEX | Penggunaan |
|---|---|---|
| Soft Pink | `#E8BFC5` | Aksen lembut, elemen dekoratif, highlight |
| Silver Grey | `#BFC0C2` | Garis pemisah, border, elemen sekunder |
| Terracotta Brown | `#A65F49` | Tombol utama, tautan penting, aksen |
| Blush Pink | `#F1D6D8` | Latar section, kartu, area promosi |
| Black | `#1D1D1F` | Teks utama, heading, navigasi |

### 2.2 Warna Pendukung

| Nama warna | Kode HEX | Penggunaan |
|---|---|---|
| White | `#FFFFFF` | Latar utama dan kartu |
| Warm White | `#FCFAF9` | Latar alternatif yang lebih hangat |
| Light Grey | `#E8E7E7` | Border atau latar sekunder |
| Mid Grey | `#777477` | Teks sekunder |
| Dark Grey | `#403D3E` | Teks isi dan elemen kontras |

### 2.3 Aturan Penggunaan Warna

- Gunakan **White** atau **Warm White** sebagai latar utama agar tampilan terasa bersih.
- Gunakan **Black** atau **Dark Grey** untuk teks utama.
- Gunakan **Terracotta Brown** untuk tombol utama dan CTA.
- Gunakan **Soft Pink** dan **Blush Pink** sebagai aksen, bukan untuk teks kecil di atas latar putih.
- Gunakan **Silver Grey** dan **Light Grey** untuk border, divider, dan elemen non-utama.
- Hindari penggunaan semua warna aksen secara bersamaan dalam satu area. Pilih satu atau dua aksen agar komposisi tetap terarah.

### 2.4 Catatan Aksesibilitas Warna

Kombinasi warna harus diuji menggunakan pemeriksa kontras sebelum diterapkan. Jangan mengandalkan Soft Pink, Blush Pink, atau Silver Grey sebagai warna teks berukuran kecil di atas latar putih. Untuk teks normal, targetkan rasio kontras minimal **4.5:1**; untuk teks besar, minimal **3:1**. Status seperti berhasil, peringatan, atau gagal juga tidak boleh dibedakan hanya melalui warna.

---

## 3. Tipografi

Tipografi harus mendukung kesan elegan tanpa mengurangi keterbacaan.

### 3.1 Rekomendasi Font

| Peran | Font | Penggunaan |
|---|---|---|
| Heading | Playfair Display | Judul utama dan judul section |
| Alternatif heading | Cormorant Garamond | Alternatif dengan karakter editorial |
| Body | DM Sans | Paragraf, deskripsi, informasi produk |
| UI dan navigasi | Manrope | Menu, tombol, label, form |

Gunakan maksimal dua keluarga font utama dalam satu halaman. Rekomendasi awal: **Playfair Display** untuk heading dan **DM Sans** untuk body serta antarmuka.

### 3.2 Skala Tipografi

Ukuran berikut merupakan titik awal untuk desktop dan dapat disesuaikan pada layar kecil.

| Elemen | Ukuran | Weight | Line height |
|---|---:|---:|---:|
| H1 | 48–56 px | 600–700 | 1.15 |
| H2 | 36–40 px | 600 | 1.2 |
| H3 | 28–32 px | 600 | 1.25 |
| H4 | 22–24 px | 600 | 1.3 |
| Body large | 18 px | 400 | 1.6 |
| Body | 16 px | 400 | 1.6 |
| Small | 14 px | 400 | 1.5 |
| Caption | 12 px | 400 | 1.4 |
| Button | 14–16 px | 600 | 1.2 |

### 3.3 Aturan Tipografi

- Gunakan heading secara berurutan dan konsisten.
- Hindari paragraf yang terlalu panjang; pecah informasi menjadi bagian yang mudah dipindai.
- Gunakan huruf kapital seperlunya, terutama untuk label pendek.
- Pastikan teks isi tetap nyaman dibaca pada ponsel.
- Jangan menggunakan font dekoratif untuk deskripsi produk atau informasi penting.

---

## 4. Layout dan Grid

### 4.1 Struktur Kontainer

- Lebar maksimum konten desktop: **1200 px**.
- Lebar konten tablet: mengikuti lebar layar dengan padding samping.
- Lebar konten mobile: 100% dengan padding yang cukup.
- Gunakan sistem grid yang konsisten agar posisi teks, foto, dan kartu sejajar.

### 4.2 Breakpoint Responsif

| Perangkat | Rentang lebar | Perilaku |
|---|---:|---|
| Mobile | 320–767 px | Satu kolom, navigasi ringkas |
| Tablet | 768–1023 px | Dua kolom bila sesuai |
| Desktop | 1024 px ke atas | Layout penuh dan beberapa kolom |

Breakpoint tersebut merupakan acuan awal, bukan aturan kaku. Uji tampilan pada ukuran layar di antara breakpoint.

### 4.3 Grid Produk

- Desktop: 3–4 kartu produk per baris, bergantung pada lebar konten.
- Tablet: 2–3 kartu produk per baris.
- Mobile: 2 kartu per baris jika foto dan teks masih terbaca; gunakan 1 kolom bila konten membutuhkan ruang lebih besar.
- Pertahankan rasio foto produk yang konsisten dalam satu katalog.

### 4.4 Spacing

Gunakan skala kelipatan 4 px agar jarak antar-elemen konsisten.

| Token | Nilai |
|---|---:|
| `space-1` | 4 px |
| `space-2` | 8 px |
| `space-3` | 12 px |
| `space-4` | 16 px |
| `space-5` | 20 px |
| `space-6` | 24 px |
| `space-8` | 32 px |
| `space-10` | 40 px |
| `space-12` | 48 px |
| `space-16` | 64 px |
| `space-20` | 80 px |

Gunakan jarak yang lebih besar antar-section dibandingkan jarak antar-elemen dalam satu komponen.

---

## 5. Bentuk, Border, dan Elevation

### 5.1 Radius

| Token | Nilai | Penggunaan |
|---|---:|---|
| `radius-sm` | 4 px | Label dan elemen kecil |
| `radius-md` | 8 px | Input dan tombol |
| `radius-lg` | 12 px | Kartu dan panel |
| `radius-xl` | 20 px | Area promosi atau gambar tertentu |
| `radius-full` | 999 px | Chip atau tombol berbentuk pil |

Gunakan sudut membulat secara konsisten. Hindari radius yang terlalu besar pada semua elemen karena dapat mengurangi kesan rapi dan sophisticated.

### 5.2 Border

- Warna border utama: `#E8E7E7`.
- Ketebalan umum: 1 px.
- Gunakan border untuk memisahkan komponen, bukan sebagai dekorasi berlebihan.

### 5.3 Shadow

Bayangan harus halus dan tidak mendominasi.

- Kartu standar: `0 2px 10px rgba(29, 29, 31, 0.06)`.
- Kartu saat hover: `0 6px 18px rgba(29, 29, 31, 0.10)`.
- Hindari shadow gelap atau tebal.

---

## 6. Fotografi dan Aset Visual

### 6.1 Gaya Fotografi

Foto merupakan elemen penting karena website berfungsi memperkenalkan dan menampilkan produk hijab Nizana.

Arah visual:
- Pencahayaan jelas dan warna produk mendekati kondisi sebenarnya.
- Komposisi bersih dengan latar yang tidak mengganggu.
- Detail bahan, motif, tekstur, dan warna terlihat jelas.
- Gunakan gaya foto yang konsisten pada katalog.
- Sediakan beberapa sudut foto untuk produk yang membutuhkan penjelasan lebih detail.

### 6.2 Kebutuhan Foto

| Area | Aset yang dibutuhkan |
|---|---|
| Hero Home | Foto kampanye atau foto produk unggulan |
| Featured Products | Foto produk pilihan |
| Product Catalog | Foto utama setiap produk |
| Product Detail | Foto depan, detail bahan/motif, dan variasi warna jika tersedia |
| About Us | Foto brand, aktivitas, atau koleksi Nizana |
| Location | Foto outlet atau tampilan lokasi jika tersedia |

### 6.3 Aturan Penggunaan Aset

- Gunakan foto resmi yang telah disetujui Nizana.
- Jangan mengubah warna produk secara berlebihan.
- Jangan menampilkan bahan, ukuran, sertifikasi, atau klaim keberlanjutan yang belum dikonfirmasi.
- Optimalkan ukuran file gambar agar website tetap cepat.
- Gunakan teks alternatif (alt text) yang menjelaskan isi gambar secara singkat.

---

## 7. Ikonografi

- Gunakan satu gaya ikon secara konsisten, disarankan outline sederhana.
- Ikon harus mudah dikenali dan memiliki fungsi yang jelas.
- Gunakan ikon untuk membantu pemahaman, bukan menggantikan label pada tindakan penting.
- Ukuran umum: 16 px untuk elemen kecil, 20 px untuk navigasi, dan 24 px untuk aksi utama.
- Pastikan ikon memiliki kontras yang cukup dengan latar.

Contoh kebutuhan ikon:
- Menu navigasi
- Pencarian
- WhatsApp atau kontak
- Lokasi
- Keranjang atau tautan pembelian, jika fitur tersebut diterapkan
- Panah atau chevron untuk navigasi

---

## 8. Komponen Antarmuka

### 8.1 Header dan Navigasi

**Elemen:**
- Logo Nizana
- Menu Home
- About Us
- Products
- Location
- Contact
- Tombol CTA, misalnya “Hubungi Kami”

**Aturan:**
- Header mudah ditemukan dan konsisten pada seluruh halaman.
- Menu aktif memiliki penanda visual yang jelas.
- Pada mobile, navigasi berubah menjadi menu ringkas.
- Pastikan logo memiliki ukuran yang cukup dan tidak terdistorsi.

### 8.2 Button

| Jenis | Tampilan | Penggunaan |
|---|---|---|
| Primary | Latar Terracotta Brown, teks putih | CTA utama |
| Secondary | Latar transparan/putih, border Terracotta Brown | Aksi pendukung |
| Text | Tanpa latar, teks Terracotta Brown atau Black | Tautan aksi ringan |
| Disabled | Kontras lebih rendah dan tidak aktif | Aksi yang belum tersedia |

**Contoh label:** “Lihat Produk”, “Hubungi Nizana”, “Lihat Lokasi”, “Tanyakan Produk”.

Aturan:
- Tinggi tombol disarankan minimal 44 px untuk kenyamanan sentuh.
- Gunakan kata kerja yang menjelaskan tindakan.
- Sediakan kondisi hover, focus, active, dan disabled.
- Jangan menggunakan tombol yang hanya terlihat menarik tetapi tidak memiliki fungsi.

### 8.3 Product Card

**Elemen:**
- Foto produk
- Nama produk
- Harga, jika telah dikonfirmasi
- Informasi singkat, bila diperlukan
- Tombol atau tautan “Lihat Detail”

**Aturan:**
- Seluruh foto pada satu grid menggunakan rasio yang konsisten.
- Nama dan harga mudah dipindai.
- Jangan menampilkan stok atau label “Best Seller” tanpa data yang valid.
- Area kartu dapat mengarah ke halaman detail, tetapi tombol CTA tetap harus jelas.

### 8.4 Product Detail

**Elemen yang dapat ditampilkan jika datanya tersedia:**
- Galeri foto
- Nama produk
- Harga
- Deskripsi
- Bahan
- Motif dan pilihan warna
- Ukuran atau dimensi
- Informasi perawatan
- CTA untuk bertanya atau melakukan pemesanan

Informasi yang belum diberikan oleh Nizana harus ditandai sebagai data yang perlu dikonfirmasi, bukan diisi dengan perkiraan.

### 8.5 Form

Gunakan untuk pertanyaan atau permintaan informasi jika form memang dibutuhkan.

**Elemen:**
- Label yang jelas
- Input dengan placeholder seperlunya
- Pesan validasi
- Tombol kirim
- Konfirmasi setelah pengiriman berhasil

Aturan:
- Jangan menjadikan placeholder sebagai satu-satunya label.
- Jelaskan format input jika diperlukan.
- Berikan pesan kesalahan yang spesifik dan mudah dipahami.

### 8.6 FAQ Accordion

- Pertanyaan ditampilkan secara ringkas.
- Pengguna dapat membuka dan menutup jawaban.
- Gunakan indikator visual yang konsisten.
- Jawaban harus berasal dari kebijakan atau informasi resmi Nizana.

### 8.7 Footer

**Konten yang direncanakan:**
- Logo dan ringkasan singkat Nizana
- Tautan navigasi
- Kontak resmi
- Tautan media sosial
- Informasi hak cipta

Pastikan seluruh alamat, nomor, dan tautan telah diverifikasi sebelum website dipublikasikan.

---

## 9. Struktur Halaman dan Penerapan Visual

### 9.1 Home

Urutan konten yang disarankan:
1. Header dan navigasi.
2. Hero banner berisi pesan utama dan CTA.
3. Pengenalan singkat Nizana.
4. Produk unggulan.
5. Nilai atau karakter brand.
6. Informasi outlet atau lokasi.
7. CTA untuk menghubungi Nizana.
8. Footer.

### 9.2 About Us

- Perkenalan Nizana.
- Konsep dan karakter brand.
- Visi dan misi.
- Cerita atau aktivitas brand yang telah dikonfirmasi.
- Gunakan kombinasi teks dan foto dengan komposisi yang lapang.

### 9.3 Products

- Judul dan pengantar katalog.
- Kategori atau filter jika jumlah produk mendukung.
- Grid product card.
- Informasi harga dan ketersediaan hanya jika datanya mutakhir.

### 9.4 Product Detail

- Galeri foto.
- Informasi produk yang terstruktur.
- CTA untuk bertanya atau memesan.
- Produk terkait dapat ditambahkan jika datanya tersedia.

### 9.5 Location

- Informasi outlet.
- Alamat dan jam operasional yang telah diverifikasi.
- Peta atau tautan petunjuk arah.
- Foto outlet jika tersedia.

### 9.6 Contact

- Nomor WhatsApp.
- Instagram.
- Email.
- Alamat kontak jika telah dipastikan boleh dipublikasikan.
- CTA yang langsung membuka kanal komunikasi terkait.

---

## 10. Interaksi dan Microinteraction

Interaksi harus membantu pengguna memahami status dan hasil tindakannya.

| Kondisi | Perilaku |
|---|---|
| Hover button | Warna atau elevasi berubah secara halus |
| Focus | Outline terlihat jelas saat navigasi keyboard |
| Active | Tombol memberi respons visual saat ditekan |
| Loading | Tampilkan indikator proses |
| Success | Tampilkan konfirmasi tindakan berhasil |
| Error | Jelaskan masalah dan cara memperbaikinya |
| Empty state | Jelaskan bahwa data belum tersedia dan tindakan berikutnya |

Gunakan transisi singkat sekitar 150–250 ms untuk perubahan sederhana. Hindari animasi berlebihan, gerakan berkedip, atau efek yang mengganggu pembacaan. Hormati preferensi perangkat untuk mengurangi animasi (*prefers-reduced-motion*).

---

## 11. Aksesibilitas dan Usability

- Gunakan struktur heading yang berurutan.
- Semua gambar informatif memiliki alt text.
- Semua fungsi dapat diakses menggunakan keyboard.
- Focus state harus terlihat.
- Form memiliki label yang jelas.
- Tautan dan tombol memiliki nama yang deskriptif.
- Jangan mengandalkan warna saja untuk menyampaikan status.
- Pastikan kontras teks memenuhi standar WCAG yang relevan.
- Ukuran area sentuh pada perangkat mobile disarankan minimal 44 × 44 px.
- Pastikan halaman dapat digunakan pada pembesaran teks dan ukuran layar yang berbeda.

---

## 12. Microcopy dan Gaya Bahasa

Gunakan bahasa Indonesia yang:
- Ramah dan sopan.
- Ringkas dan mudah dipahami.
- Elegan tetapi tidak berlebihan.
- Tidak membuat klaim yang tidak dapat dibuktikan.

Contoh microcopy:
- CTA utama: **“Jelajahi Koleksi”**
- CTA kontak: **“Hubungi Nizana”**
- CTA lokasi: **“Lihat Lokasi Outlet”**
- CTA produk: **“Lihat Detail Produk”**
- Status kosong: **“Produk belum tersedia untuk ditampilkan.”**
- Pesan kesalahan: **“Pesan belum berhasil dikirim. Silakan coba kembali.”**

Hindari klaim seperti “paling berkualitas”, “100% ramah lingkungan”, atau “produk terbaik” jika belum memiliki bukti pendukung.

---

## 13. Design Tokens untuk CSS

Token berikut dapat dijadikan dasar implementasi pada file CSS.

```css
:root {
  /* Brand colors */
  --color-soft-pink: #E8BFC5;
  --color-silver-grey: #BFC0C2;
  --color-terracotta: #A65F49;
  --color-blush-pink: #F1D6D8;
  --color-black: #1D1D1F;

  /* Supporting colors */
  --color-white: #FFFFFF;
  --color-warm-white: #FCFAF9;
  --color-light-grey: #E8E7E7;
  --color-mid-grey: #777477;
  --color-dark-grey: #403D3E;

  /* Typography */
  --font-heading: "Playfair Display", Georgia, serif;
  --font-body: "DM Sans", Arial, sans-serif;
  --font-ui: "Manrope", Arial, sans-serif;

  /* Font sizes */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 2rem;
  --text-4xl: 2.5rem;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;

  /* Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 20px;
  --radius-full: 999px;

  /* Borders and shadows */
  --border-color: var(--color-light-grey);
  --border-width: 1px;
  --shadow-card: 0 2px 10px rgba(29, 29, 31, 0.06);
  --shadow-card-hover: 0 6px 18px rgba(29, 29, 31, 0.10);

  /* Layout */
  --container-width: 1200px;
  --page-padding: 24px;
}
```

Contoh penerapan dasar:

```css
body {
  margin: 0;
  background: var(--color-warm-white);
  color: var(--color-black);
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.6;
}

h1, h2, h3, h4 {
  color: var(--color-black);
  font-family: var(--font-heading);
  line-height: 1.2;
}

.container {
  width: min(
    calc(100% - (2 * var(--page-padding))),
    var(--container-width)
  );
  margin-inline: auto;
}

.button-primary {
  min-height: 44px;
  padding: 12px 24px;
  border: 1px solid var(--color-terracotta);
  border-radius: var(--radius-md);
  background: var(--color-terracotta);
  color: var(--color-white);
  font-family: var(--font-ui);
  font-weight: 600;
  cursor: pointer;
}

.button-primary:hover {
  filter: brightness(0.94);
}

.button-primary:focus-visible {
  outline: 3px solid var(--color-soft-pink);
  outline-offset: 3px;
}
```

---

## 14. Quality Assurance Checklist

Sebelum website dipublikasikan, lakukan pemeriksaan berikut.

### Visual
- [ ] Warna sesuai palet dan digunakan secara konsisten.
- [ ] Heading, body text, dan UI menggunakan tipografi yang ditentukan.
- [ ] Foto produk memiliki kualitas dan rasio yang konsisten.
- [ ] Spacing dan alignment antar-section rapi.
- [ ] Tidak ada elemen yang saling bertumpuk.

### Responsif
- [ ] Tampilan diuji pada mobile, tablet, dan desktop.
- [ ] Navigasi mobile berfungsi.
- [ ] Foto dan kartu produk menyesuaikan ukuran layar.
- [ ] Tidak ada scroll horizontal yang tidak diperlukan.

### Fungsional
- [ ] Semua menu dan tautan mengarah ke tujuan yang benar.
- [ ] CTA WhatsApp, Instagram, email, dan lokasi berfungsi.
- [ ] Form menampilkan validasi dan status pengiriman.
- [ ] FAQ dapat dibuka dan ditutup.
- [ ] Tidak ada tombol atau tautan yang tidak berfungsi.

### Konten dan Kepercayaan
- [ ] Nama, harga, deskripsi, dan detail produk telah diverifikasi.
- [ ] Alamat dan jam outlet telah dikonfirmasi.
- [ ] Kontak yang ditampilkan merupakan kontak resmi.
- [ ] Foto dan logo telah mendapat persetujuan penggunaan.
- [ ] Klaim bahan ramah lingkungan atau keberlanjutan memiliki bukti pendukung.

### Aksesibilitas dan Performa
- [ ] Kontras warna telah diperiksa.
- [ ] Gambar memiliki alt text yang sesuai.
- [ ] Website dapat dinavigasi dengan keyboard.
- [ ] Ukuran gambar telah dioptimalkan.
- [ ] Website diuji pada browser dan perangkat yang umum digunakan.

---

## 15. Informasi yang Perlu Dikonfirmasi

Sebelum desain final dan implementasi, konfirmasikan hal-hal berikut kepada pihak Nizana:

1. Logo resmi dengan kualitas resolusi yang memadai.
2. Foto produk dan foto brand yang boleh digunakan.
3. Nama produk, harga, bahan, ukuran, motif, dan pilihan warna.
4. Produk unggulan atau produk yang paling diminati.
5. Alamat lengkap dan jam operasional setiap outlet.
6. Apakah alamat Margawangi Estate merupakan alamat yang boleh ditampilkan sebagai alamat publik.
7. Kanal pemesanan yang ingin diprioritaskan: WhatsApp, marketplace, atau kanal lain.
8. Kebijakan pemesanan, pembayaran, pengiriman, penukaran, dan pengembalian jika akan ditampilkan.
9. Bukti atau detail pendukung untuk klaim bahan ramah lingkungan dan keberlanjutan.
10. Persetujuan akhir atas desain dan konten website.

---

## 16. Catatan Implementasi

Dokumen ini merupakan pedoman desain awal untuk website pemasaran Nizana. Nilai ukuran, breakpoint, dan komponen dapat disesuaikan setelah prototipe diuji pada perangkat nyata.

Urutan implementasi yang disarankan:
1. Siapkan aset logo, foto, dan konten resmi.
2. Buat design tokens pada CSS.
3. Bangun header, navigasi, tombol, dan footer.
4. Bangun layout Home dan About Us.
5. Bangun katalog dan halaman detail produk.
6. Bangun Location dan Contact.
7. Uji responsivitas, aksesibilitas, performa, serta seluruh tautan.
8. Lakukan validasi konten bersama pihak Nizana sebelum publikasi.
