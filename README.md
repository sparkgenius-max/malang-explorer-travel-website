# Malang Explorer - Travel Booking Website

Website pemesanan perjalanan wisata yang responsif untuk agen travel berbasis di Malang, menampilkan panduan destinasi interaktif dan sistem reservasi terintegrasi.

![Malang Explorer](https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400)

## 🌟 Fitur Utama

### 🏞️ Panduan Destinasi Interaktif
- Showcase destinasi unggulan di sekitar Malang
- Gunung Bromo, Kota Batu, Kota Tua Malang, Air Terjun Coban Sewu
- Label "Popular" dan "New" untuk destinasi terbaru
- Gambar berkualitas tinggi dengan overlay informasi

### 📦 Paket Perjalanan Fleksibel
- **Essential Explorer** ($299) - 3 hari/2 malam untuk first-timer
- **Premium Adventure** ($599) - 5 hari/4 malam dengan pengalaman eksklusif
- **Luxury Escape** ($1299) - 7 hari/6 malam dengan akomodasi mewah
- Fitur lengkap untuk setiap paket dengan daftar fasilitas

### 🎯 Sistem Booking Terintegrasi
- Interface booking online dengan seleksi tanggal
- Pengecekan ketersediaan real-time
- Form booking lengkap dengan validasi
- Ringkasan pemesanan otomatis
- Status konfirmasi booking

### 📞 Kontak & Dukungan Pelanggan
- Form kontak dengan berbagai kategori
- Informasi kontak lengkap (alamat, telepon, email)
- Jam operasional bisnis
- Link media sosial

## 🎨 Desain & UI/UX

### Palet Warna
- **Primary**: #2E8B57 (Indonesian Green)
- **Secondary**: #FF6B35 (Warm Orange)  
- **Accent**: #4A90E2 (Sky Blue)
- **Background**: #FAFAFA (Light Grey)
- **Text**: #2C3E50 (Dark Slate)
- **Success**: #27AE60 (Emerald)

### Karakteristik Desain
- Desain mobile-first dengan responsivitas penuh
- Font Poppins/Open Sans untuk keterbacaan optimal
- Hero imagery dengan overlay teks
- Layout berbasis card untuk paket
- Form booking yang bersih dan intuitif
- Spasi 16px konsisten
- Tombol touch-friendly untuk mobile

## 🛠️ Stack Teknologi

### Frontend
- **React 18** dengan TypeScript
- **Vite** sebagai build tool
- **Wouter** untuk client-side routing
- **shadcn/ui** component library dengan Radix UI
- **Tailwind CSS** untuk styling
- **TanStack Query** untuk state management
- **React Hook Form** dengan validasi Zod
- **Lucide React** untuk ikon

### Backend
- **Express.js** dengan TypeScript
- **Drizzle ORM** untuk database operations
- **In-memory storage** untuk development
- **Zod** untuk validasi schema
- RESTful API design

### Struktur Database
- **destinations** - Data destinasi wisata
- **packages** - Paket perjalanan dengan pricing
- **bookings** - Pemesanan pelanggan
- **contact_messages** - Pesan kontak pelanggan

## 🚀 Instalasi & Development

### Prerequisites
- Node.js 20+
- npm atau yarn

### Langkah Instalasi
```bash
# Clone repository
git clone <repository-url>
cd malang-explorer

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Server akan berjalan di `http://localhost:5000` dengan hot reload aktif.

### Scripts Available
```bash
npm run dev      # Start development server
npm run build    # Build untuk production
npm run start    # Start production server
```

## 📱 Responsive Design

Website dioptimalkan untuk berbagai ukuran layar:
- **Mobile** (< 768px): Single column, navigation menu tersembunyi
- **Tablet** (768px - 1024px): Grid 2 kolom untuk packages
- **Desktop** (> 1024px): Grid 3 kolom penuh

## 🔧 API Endpoints

### Destinations
- `GET /api/destinations` - Mengambil semua destinasi

### Packages  
- `GET /api/packages` - Mengambil semua paket
- `GET /api/packages/:id` - Detail paket spesifik

### Bookings
- `POST /api/bookings` - Membuat booking baru
- `POST /api/availability` - Cek ketersediaan

### Contact
- `POST /api/contact` - Kirim pesan kontak

## 🌐 Deployment

Website dapat di-deploy ke berbagai platform:
- **Vercel** (Recommended untuk Next.js/React)
- **Netlify** 
- **Heroku**
- **Railway**
- **DigitalOcean App Platform**

### Environment Variables
Tidak ada environment variables yang diperlukan untuk development. Untuk production, pastikan mengatur:
- Database connection string (jika menggunakan PostgreSQL)
- API keys untuk service eksternal (jika ada)

## 📄 Lisensi

© 2024 Malang Explorer. All rights reserved. Licensed Tour Operator ID: 123456789

## 🤝 Kontribusi

Untuk melaporkan bug atau request fitur baru, silakan buat issue di repository ini.

## 📞 Support

Untuk pertanyaan teknis atau dukungan:
- Email: hello@malangexplorer.com  
- WhatsApp: +62 812 3456 7890
- Jam Operasional: Senin-Jumat 9:00-18:00, Weekend 9:00-16:00