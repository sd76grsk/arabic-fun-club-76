# 🌙 Arabic Fun Club 76

**Arabic Fun Club 76** adalah aplikasi web **LMS (Learning Management System) Bahasa Arab interaktif** untuk anak Sekolah Dasar (Kelas 1–6 SD, Edisi Gresik). Aplikasi ini menggabungkan materi bergambar, pelafalan audio Bahasa Arab, lab kalimat interaktif, mini game, kuis evaluasi, rapor perkembangan, hingga sertifikat siap cetak dalam satu paket web ringan tanpa backend.

---

## ✨ Fitur Utama

- **🔐 Login Kelas & Multi-Profil Siswa**  
  Mendukung banyak profil siswa pada satu perangkat (cocok untuk komputer sekolah, tablet kelas, atau HP keluarga). Progres tersimpan otomatis di `localStorage` dengan cadangan memori (*in-memory fallback*) agar tetap stabil di berbagai browser.
- **🗺️ Kurikulum Berjenjang 6 Level (Sequential Unlock)**  
  Materi disusun bertahap dari Kelas 1 hingga Kelas 6 SD. Level berikutnya terbuka otomatis setelah siswa menuntaskan syarat kelulusan pada level sebelumnya.
- **🔊 Audio Pelafalan Arab & Efek Suara**  
  Dilengkapi fitur *Text-to-Speech* Bahasa Arab (`ar-SA` via Web Speech API) di setiap kartu kosakata, contoh kalimat, dan soal, serta efek suara sintetis (Web Audio API) dan animasi konfeti.
- **🧪 Lab Interaktif, Mini Game & Kuis Evaluasi**  
  Setiap level memiliki bab materi + lab praktik interaktif, **Mini Game (8 ronde)**, dan **Kuis Evaluasi (10 soal)** lengkap dengan pembahasan jawaban.
- **📊 Rapor Santri & Sistem Bintang (⭐)**  
  Menampilkan ringkasan progres, total bintang, peringkat (*rank*), nilai terbaik setiap level, serta rata-rata kuis.
- **🏆 7 Sertifikat Siap Cetak**  
  Tersedia **6 Sertifikat Kelulusan Level** dan **1 Sertifikat Kelulusan Akhir** lengkap dengan kode sertifikat unik dan tampilan ramah cetak (`Print / Save as PDF`).
- **📱 Responsif & Tanpa Instalasi**  
  Berjalan langsung di browser desktop maupun ponsel tanpa perlu database atau server backend.

---

## 📚 Struktur Kurikulum (6 Level)

| Level | Kelas | File | Judul Materi | Fokus Pembelajaran |
| :---: | :---: | :--- | :--- | :--- |
| **1** | Kelas 1 SD | `level-1.html` | **Hijaiyah, Bunyi & Sapaan** (`الْحُرُوْفُ وَالتَّحِيَّةُ`) | Harakat, bunyi pendek & panjang (*mad*), salam & perkenalan, angka 1–10, warna dasar |
| **2** | Kelas 2 SD | `level-2.html` | **Sekolah, Keluarga & Kata Tunjuk Dekat** (`الْمَدْرَسَةُ وَالْأُسْرَةُ`) | Warga sekolah, keluarga, alat tulis, Muzakkar vs Muannats (`ة`), kata tunjuk dekat (`هٰذَا / هٰذِهِ`) |
| **3** | Kelas 3 SD | `level-3.html` | **Hari, Waktu, Jajanan & Kata Tunjuk Jauh** (`الْأَيَّامُ وَالْأَوْقَاتُ`) | Angka 11–30, nama hari & waktu, buah/jajanan, aturan Alif Lam (`الـ`), kata tunjuk jauh (`ذٰلِكَ / تِلْكَ`) |
| **4** | Kelas 4 SD | `level-4.html` | **Profesi, Alamat, Kata Ganti & Huruf Jar** (`الْمِهْنَةُ وَالْعُنْوَانُ`) | Angka 40–100 & alamat rumah, profesi (*Al-Mihnah*), 5 kata ganti tunggal (*Dhamir*), huruf Jar & aturan kasrah |
| **5** | Kelas 5 SD | `level-5.html` | **Jam, Ruangan & Kata Kerja Harian** (`السَّاعَةُ وَالْأَعْمَالُ الْيَوْمِيَّةُ`) | Membaca jam Arab (*As-Sa'ah*), ruangan rumah & sekolah, *Fi'il Mudhari'* (rumus `أَنَيْتُ`), kalimat rutinitas harian |
| **6** | Kelas 6 SD | `level-6.html` | **Dialog, Kata Tanya & Bacaan Tematik** (`الْمُحَادَثَةُ وَالْقِرَاءَةُ`) | Kata tanya (`مَا، مَنْ، أَيْنَ، كَيْفَ، هَلْ`), Jar-Majrur, sinonim/antonim, percakapan nyata & bacaan pendek |

---

## 🗂️ Struktur Folder Proyek

```text
arabic-fun-club-76/
├── index.html          # Halaman utama: Login kelas, Peta Level, Rapor Santri & Galeri Sertifikat
├── shared.css          # Stylesheet bersama, font (Nunito & Noto Naskh Arabic), animasi & mode cetak
├── shared.js           # Mesin utama LMS (profil, localStorage, unlock level, TTS, audio, sertifikat)
├── level-1.html        # Materi, Lab, Mini Game & Kuis Level 1
├── level-2.html        # Materi, Lab, Mini Game & Kuis Level 2
├── level-3.html        # Materi, Lab, Mini Game & Kuis Level 3
├── level-4.html        # Materi, Lab, Mini Game & Kuis Level 4
├── level-5.html        # Materi, Lab, Mini Game & Kuis Level 5
├── level-6.html        # Materi, Lab, Mini Game & Kuis Level 6
└── README.md           # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan

### 1. Buka Langsung di Browser
1. Pastikan seluruh file (`index.html`, `shared.css`, `shared.js`, dan `level-1.html` – `level-6.html`) berada di dalam **satu folder yang sama**.
2. Klik dua kali `index.html` untuk membukanya di Chrome, Edge, Safari, atau Firefox.
3. Masukkan **Nama Siswa** dan **Kata Sandi Kelas** default:
   - **Kata Sandi Default:** `arabic76`

### 2. Menjalankan dengan Local Server (Disarankan)
Jika ingin pengalaman paling stabil saat berpindah halaman atau mencetak sertifikat:

```bash
# Menggunakan Python 3
python -m http.server 8000

# Atau menggunakan Node.js
npx serve .
```
Lalu buka `http://localhost:8000` di browser.

### 3. Deploy Gratis (Online)
Karena aplikasi ini bersifat statis (*static web app*), Anda dapat langsung mengunggah folder proyek ke:
- **GitHub Pages**
- **Netlify** (drag & drop folder)
- **Vercel** atau **Cloudflare Pages**

---

## 🏅 Syarat Kelulusan, Bintang & Predikat

Untuk lulus dari setiap level dan membuka level berikutnya serta Sertifikat Level, siswa wajib menuntaskan 3 syarat:
1. **Materi & Audio** selesai dibaca/dibuka semua bab (`+25 ⭐`)
2. **Mini Game** (8 ronde) dituntaskan (`+20 ⭐`)
3. **Kuis Evaluasi** (10 soal) mencapai skor minimal **75%** / 8 benar (`+30 ⭐` bonus lulus level, `+20 ⭐` bonus nilai 100%, dan `+100 ⭐` bonus kelulusan akhir seluruh level)

| Rentang Nilai Kuis | Predikat |
| :---: | :--- |
| **90% – 100%** | 👑 **Mumtaz** *(Istimewa)* |
| **80% – 89%** | 🌟 **Jayyid Jiddan** *(Sangat Baik)* |
| **75% – 79%** | 🏅 **Jayyid** *(Lulus Baik)* |
| **< 75%** | 💪 **Terus Berlatih** *(Belum Lulus)* |

---

## ⚙️ Konfigurasi & Kustomisasi

Pengaturan utama aplikasi dapat diubah melalui objek `CONFIG` di bagian atas file `shared.js`:

```javascript
const CONFIG = {
  STORAGE_KEY: "lms_arab_gresik_v1",
  CLASS_PASSWORD: "arabic76",   // Ganti kata sandi kelas sesuai kebutuhan
  PASS_THRESHOLD: 75,           // Ambang batas nilai minimal lulus kuis (%)
  APP_NAME: "Arabic Fun Club 76",
  EDITION_LABEL: "SD Kelas 1–6 • Edisi Gresik",
  DEVELOPER_NAME: "Ustad Ilmi",
  DEVELOPER_ARABIC: "الأستاذ علمي",
  TOTAL_LEVELS: 6
};
```

> **Tip:** Jika nama aplikasi di header portal/sertifikat masih tertulis *"Madrasah Bahasa Arab"*, cukup perbarui nilai `APP_NAME` di `shared.js` serta `<title>` di `index.html` menjadi **`Arabic Fun Club 76`**.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** & **Vanilla JavaScript (ES6+)**
- **Tailwind CSS** (via CDN) + Custom CSS (`shared.css`)
- **Google Fonts** (`Nunito` & `Noto Naskh Arabic`)
- **Web Storage API** (`localStorage` + *in-memory fallback*)
- **Web Speech API** (`speechSynthesis` bahasa `ar-SA`) & **Web Audio API**

---

## 📌 Catatan Penggunaan

- Diperlukan koneksi internet ringan saat memuat pertama kali untuk **Tailwind CSS CDN** dan **Google Fonts** (khususnya font Arab *Noto Naskh Arabic*).
- Kualitas suara pelafalan Bahasa Arab bergantung pada paket suara `ar-SA` (*Arabic*) yang terpasang di sistem operasi/browser perangkat pengguna.

---

## 👨‍🏫 Pengembang

Dikembangkan oleh **Ustad Ilmi (`الأستاذ علمي`)** untuk mendukung pembelajaran Bahasa Arab anak SD yang menyenangkan, interaktif, dan kontekstual.
