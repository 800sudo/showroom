# Showroom Backend (Laravel + Filament)

## Setup

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan make:filament-user
php artisan storage:link
php artisan serve
```

## Admin Panel
Akses: `http://localhost:8000/admin`

## API Endpoints
Base URL: `http://localhost:8000/api/v1/showroom/{slug}`

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/` | Info showroom |
| GET | `/banners` | Banner/slider |
| GET | `/categories` | Kategori kendaraan |
| GET | `/vehicles` | List kendaraan (filter: category, search, featured) |
| GET | `/vehicles/{vehicleSlug}` | Detail kendaraan |

## Multi-tenant
Cukup buat record baru di tabel `showrooms` dengan slug berbeda. Semua data (vehicles, categories, banners) terikat ke showroom_id.
