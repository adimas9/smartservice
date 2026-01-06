# 🔧 SmartService - Fuzzy Logic Vehicle Service Predictor

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Fuzzy Logic](https://img.shields.io/badge/AI-Fuzzy%20Logic-blue.svg)](https://en.wikipedia.org/wiki/Fuzzy_logic)

> **Sistem cerdas penentuan waktu servis kendaraan menggunakan Fuzzy Logic (Mamdani Method)**

![SmartService Demo](https://via.placeholder.com/800x400/667eea/ffffff?text=SmartService+Demo)

## 🚀 Demo Live

**[🌐 Try SmartService Now!](https://your-username.github.io/smartservice-fuzzy-logic)**

## ✨ Features

- 🧠 **AI-Powered**: Menggunakan Fuzzy Logic untuk analisis cerdas
- ⚡ **Real-time**: Hasil analisis dalam hitungan detik
- 📱 **Responsive**: Optimal di desktop, tablet, dan mobile
- 🎨 **Modern UI**: Interface yang clean dan user-friendly
- 🔄 **Offline Ready**: Tidak memerlukan koneksi internet
- 📊 **Visual Results**: Progress bar dan indikator warna yang jelas

## 🎯 Cara Kerja

SmartService menganalisis 3 faktor utama:

1. **📏 Jarak Tempuh Harian** (1-150 km/hari)
2. **📅 Umur Kendaraan** (0-20 tahun)  
3. **🚗 Jenis Kendaraan** (Motor/Mobil)

Menggunakan **9 aturan Fuzzy Logic** untuk menghasilkan rekomendasi:

- 🟢 **Servis Ringan** (0-39): Perawatan rutin
- 🟡 **Servis Sedang** (40-69): Perlu perhatian khusus
- 🔴 **Servis Berat** (70-100): Servis menyeluruh segera

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/your-username/smartservice-fuzzy-logic.git
cd smartservice-fuzzy-logic
```

### 2. Jalankan Aplikasi
```bash
# Metode 1: Buka langsung
# Double-click file index.html

# Metode 2: Local Server (opsional)
python -m http.server 8000
# Buka: http://localhost:8000
```

### 3. Mulai Analisis
1. Isi jarak tempuh harian kendaraan
2. Input umur kendaraan dalam tahun
3. Pilih jenis kendaraan (Motor/Mobil)
4. Klik "Analisis Sekarang"
5. Lihat hasil dan rekomendasi! 🎉

## 📁 Struktur Project

```
smartservice-fuzzy-logic/
├── 📄 index.html          # Main HTML file
├── 🎨 style.css           # Styling & animations
├── ⚙️ app.js              # Main application logic
├── 🧠 fuzzy-logic.js      # Fuzzy Logic engine
├── 📖 MANUAL_BOOK.md      # Comprehensive manual
└── 📝 README.md           # This file
```

## 🧠 Teknologi Fuzzy Logic

### Membership Functions
- **Jarak Tempuh**: Rendah, Sedang, Tinggi
- **Umur Kendaraan**: Baru, Sedang, Tua
- **Output**: Ringan, Sedang, Berat

### Inference Rules (9 Rules)
```
IF Jarak=Rendah AND Umur=Baru   THEN Servis=Ringan
IF Jarak=Rendah AND Umur=Sedang THEN Servis=Ringan
IF Jarak=Rendah AND Umur=Tua    THEN Servis=Sedang
...
```

### Defuzzification
Menggunakan **Center of Gravity (Centroid)** method untuk menghasilkan nilai crisp 0-100.

## 📊 Contoh Hasil

| Input | Jarak (km/hari) | Umur (tahun) | Jenis | Output | Kategori |
|-------|----------------|--------------|-------|---------|----------|
| Case 1 | 15 | 1.5 | Motor | 25 | 🟢 Ringan |
| Case 2 | 45 | 5.0 | Mobil | 55 | 🟡 Sedang |
| Case 3 | 80 | 8.5 | Motor | 85 | 🔴 Berat |

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript ES6
- **AI Engine**: Fuzzy Logic (Mamdani Method)
- **Design**: Responsive Web Design
- **Animation**: CSS Transitions & Transforms

## 📖 Dokumentasi

Untuk panduan lengkap, baca **[📖 Manual Book](MANUAL_BOOK.md)** yang mencakup:

- 🎯 Cara penggunaan detail
- 🧠 Penjelasan algoritma Fuzzy Logic
- 🔧 Troubleshooting & tips
- ❓ FAQ lengkap

## 🤝 Contributing

Kontribusi sangat diterima! Silakan:

1. Fork repository ini
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Fuzzy Logic theory by Lotfi Zadeh
- Mamdani inference method
- Modern web development practices

---

⭐ **Jangan lupa kasih star jika project ini membantu!** ⭐

**Made with ❤️ and ☕ in Indonesia**