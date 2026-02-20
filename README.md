# Staying - Lizzi (React App)

Web aplikasi React dengan Vite yang menampilkan pesan, gambar, dan lagu "Staying" oleh Lizzi.

## 🚀 Cara Menjalankan

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Development Server
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### 3. Build untuk Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## 📁 Struktur Folder

```
umik/
├── public/          # File static (gambar, audio)
│   ├── image.jpg
│   └── staying-lizzi.mp3
├── src/
│   ├── App.jsx     # Komponen utama
│   ├── App.css     # Styling komponen
│   ├── main.jsx    # Entry point
│   └── index.css   # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 📝 Catatan

- **File Audio**: Simpan file `staying-lizzi.mp3` di folder `public/`
- **File Gambar**: Simpan file `image.jpg` di folder `public/`
- **Auto-play**: Audio akan otomatis diputar saat halaman dibuka dan mulai dari bagian reff (default: detik ke-30)
- **Waktu Reff**: Ubah nilai `audio.currentTime = 30` di `App.jsx` sesuai waktu reff dimulai di lagu Anda

## 🎨 Fitur

- ✨ Desain Gen Z dengan gradient animasi
- 🎵 Auto-play audio dengan loop
- 📱 Responsive design
- 🎭 Animasi dan efek visual menarik
- 💫 Glassmorphism effect
