# 🐦 Flappy Bird - Mini Game

Game Flappy Bird klasik dibuat dengan HTML5 Canvas, CSS3, dan JavaScript murni.

## 📁 Struktur File

```
flappy-bird/
│
├── index.html      # File HTML utama
├── style.css       # File CSS untuk styling
├── script.js       # File JavaScript untuk logika game
└── README.md       # Dokumentasi project
```

## 🎮 Cara Bermain

### Desktop (Keyboard/Mouse):
1. Buka file `index.html` di browser
2. Klik tombol "Mulai Game"
3. Tekan **SPASI** atau **Klik canvas** untuk membuat burung terbang
4. Hindari pipa hijau dan tanah
5. Lewati pipa untuk mendapat poin!

### Mobile (Touch):
1. Buka file `index.html` di browser mobile
2. Tap tombol "Mulai Game"
3. **Tap layar** untuk membuat burung terbang
4. Hindari pipa dan dapatkan skor tertinggi!

## ✨ Fitur

- ✅ Kontrol keyboard (SPASI) dan mouse (klik)
- ✅ Kontrol touch untuk mobile
- ✅ Sistem scoring real-time
- ✅ High score tersimpan otomatis (localStorage)
- ✅ Animasi smooth menggunakan requestAnimationFrame
- ✅ Fisika gravitasi realistis
- ✅ Pipa dengan tinggi random
- ✅ Desain responsive untuk mobile dan desktop
- ✅ Visual yang menarik dengan gradient dan shadow

## 🛠️ Teknologi

- **HTML5** - Struktur halaman dan Canvas API
- **CSS3** - Styling, gradient, dan animasi
- **JavaScript (Vanilla)** - Logika game dan physics

## 🎯 Gameplay

- Burung akan jatuh karena gravitasi
- Setiap tap/klik membuat burung terbang ke atas
- Hindari pipa hijau di atas dan bawah
- Jangan sampai menabrak tanah atau langit
- Setiap berhasil melewati pipa = +1 poin
- Pipa muncul dengan interval dan tinggi random

## 📝 Penjelasan File

### index.html
File HTML utama yang berisi:
- Struktur halaman game
- Canvas untuk rendering game
- Elemen UI (skor, tombol, pesan)
- Pesan berbeda untuk desktop dan mobile

### style.css
File CSS yang mengatur:
- Layout responsive
- Background gradient langit
- Styling tombol dan UI
- Animasi pulse untuk game over
- Media queries untuk mobile

### script.js
File JavaScript berisi logika game:
- Physics engine (gravity, jump)
- Rendering burung dan pipa
- Collision detection
- Scoring system
- Game loop dengan requestAnimationFrame
- Local storage untuk high score
- Event handlers untuk kontrol

## 🚀 Cara Menjalankan

1. Download semua file dalam satu folder
2. Buka `index.html` dengan browser
3. Mainkan!

Tidak memerlukan instalasi, server, atau dependency tambahan.

## 📱 Kompatibilitas

- ✅ Chrome, Firefox, Safari, Edge (semua browser modern)
- ✅ Desktop (Windows, Mac, Linux)
- ✅ Mobile (Android, iOS)
- ✅ Tablet

## 🎯 Tips Bermain

- Jangan tap terlalu cepat - kontrol ritme Anda
- Fokus pada celah tengah pipa
- Timing adalah segalanya!
- Latihan membuat sempurna 💪

## 📊 Scoring

- 1 poin per pipa yang berhasil dilewati
- High score tersimpan otomatis di browser
- Tantang diri Anda untuk memecahkan rekor!

## 📄 Lisensi

Free to use dan modify sesuai kebutuhan.

Selamat bermain! 🎮🐦
