# Showroom Mobile App (Flutter)

## Setup

```bash
cd frontend-mobile
flutter pub get
flutter run
```

## Konfigurasi

Edit `lib/config/app_config.dart`:
- `apiBaseUrl`: URL backend API (gunakan `10.0.2.2` untuk emulator Android)
- `showroomSlug`: Slug showroom yang ingin ditampilkan
- `storageUrl`: URL storage untuk gambar

## Fitur
- Home: Banner carousel, kategori, kendaraan unggulan
- Katalog: Grid kendaraan dengan filter kategori & search
- Detail: Gallery gambar, spesifikasi, deskripsi, CTA WhatsApp
- Floating WhatsApp button
- Shimmer loading effect
- Cached network images
