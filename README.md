# 🚗 Showroom Multi-Tenant App

Aplikasi showroom kendaraan yang bisa dipakai untuk showroom mana saja. Cukup ubah data di tabel `showrooms` untuk mengganti kepemilikan/branding.

## Arsitektur

```
┌─────────────────────────────────────────────────┐
│                   BACKEND                        │
│         Laravel 11 + Filament 3                  │
│    (Admin Panel + REST API)                      │
│         http://localhost:8000                     │
└──────────────────────┬──────────────────────────┘
                       │ API
          ┌────────────┼────────────┐
          │                         │
┌─────────▼─────────┐   ┌─────────▼─────────┐
│   FRONTEND WEB    │   │  FRONTEND MOBILE  │
│    Next.js 14     │   │     Flutter       │
│  (Landing Page)   │   │   (Mobile App)    │
│ localhost:3000    │   │                   │
└───────────────────┘   └───────────────────┘
```

## Struktur Folder

```
showrom/
├── backend/              # Laravel + Filament (Admin + API)
├── frontend-web/         # Next.js (Landing Page Web)
└── frontend-mobile/      # Flutter (Mobile App)
```

## Quick Start

### 1. Backend
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan make:filament-user   # Buat akun admin
php artisan storage:link
php artisan serve
```

### 2. Frontend Web
```bash
cd frontend-web
npm install
cp .env.local.example .env.local
npm run dev
```

### 3. Frontend Mobile
```bash
cd frontend-mobile
flutter pub get
flutter run
```

## Multi-Tenant: Cara Ganti Showroom

1. Di admin panel (`/admin`), buat Showroom baru dengan slug unik
2. Tambahkan kategori, kendaraan, dan banner untuk showroom tersebut
3. Di frontend web: ubah `NEXT_PUBLIC_SHOWROOM_SLUG` di `.env.local`
4. Di flutter: ubah `showroomSlug` di `lib/config/app_config.dart`

**Satu backend bisa melayani banyak showroom sekaligus!**

## Fitur

### Admin Panel (Filament)
- ✅ CRUD Showroom (multi-tenant)
- ✅ CRUD Kategori Kendaraan
- ✅ CRUD Kendaraan + Multi-image upload
- ✅ CRUD Banner/Slider
- ✅ Filter & Search
- ✅ Custom warna per showroom

### Frontend Web (Next.js)
- ✅ Hero banner dengan overlay
- ✅ Search bar
- ✅ Grid kategori
- ✅ Grid kendaraan unggulan
- ✅ Halaman katalog dengan filter
- ✅ Halaman detail kendaraan
- ✅ WhatsApp integration
- ✅ Responsive design
- ✅ Dynamic theming

### Frontend Mobile (Flutter)
- ✅ Banner carousel (auto-play)
- ✅ Kategori horizontal scroll
- ✅ Grid kendaraan
- ✅ Search & filter
- ✅ Detail dengan image gallery
- ✅ Spesifikasi grid
- ✅ WhatsApp CTA
- ✅ Shimmer loading
- ✅ Cached images
- ✅ Material Design 3
