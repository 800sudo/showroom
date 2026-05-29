import { getShowroom, getBanners, getCategories, getVehicles } from '@/lib/api';
import { formatPrice, imageUrl } from '@/lib/utils';
import { Phone, MapPin, Mail, Instagram, Facebook, Search, ChevronRight, Star, Fuel, Gauge, Calendar } from 'lucide-react';
import Link from 'next/link';

export default async function HomePage() {
  let showroom: any = {};
  let banners: any[] = [];
  let categories: any[] = [];
  let vehicles: any = { data: [] };

  try {
    const [s, b, c, v] = await Promise.all([
      getShowroom(), getBanners(), getCategories(), getVehicles('featured=1&per_page=6'),
    ]);
    showroom = s.data;
    banners = b.data;
    categories = c.data;
    vehicles = v;
  } catch (e) {
    // fallback for demo
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            {showroom.logo && (
              <img src={imageUrl(showroom.logo)} alt="Logo" className="h-10 w-10 rounded-full object-cover" />
            )}
            <h1 className="text-xl font-bold text-primary">{showroom.name || 'Showroom'}</h1>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#home" className="hover:text-primary transition">Home</a>
            <a href="#katalog" className="hover:text-primary transition">Katalog</a>
            <a href="#kategori" className="hover:text-primary transition">Kategori</a>
            <a href="#kontak" className="hover:text-primary transition">Kontak</a>
          </div>
          {showroom.whatsapp && (
            <a href={`https://wa.me/${showroom.whatsapp}`} target="_blank"
              className="hidden sm:flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-600 transition">
              <Phone size={16} /> WhatsApp
            </a>
          )}
        </div>
      </nav>

      {/* Hero Banner */}
      <section id="home" className="pt-16">
        {banners.length > 0 ? (
          <div className="relative h-[70vh] overflow-hidden">
            <img src={imageUrl(banners[0].image_path)} alt={banners[0].title || 'Banner'}
              className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-xl">
                  <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
                    {banners[0].title || 'Temukan Kendaraan Impian Anda'}
                  </h2>
                  <p className="text-lg text-gray-200 mb-8">
                    {banners[0].subtitle || 'Koleksi kendaraan terbaik dengan harga kompetitif'}
                  </p>
                  <a href="#katalog"
                    className="inline-flex items-center gap-2 bg-secondary text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform shadow-lg">
                    Lihat Katalog <ChevronRight size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[70vh] gradient-primary flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h2 className="text-4xl md:text-6xl font-bold mb-4">Temukan Kendaraan Impian Anda</h2>
              <p className="text-xl text-blue-100 mb-8">Koleksi kendaraan terbaik dengan harga kompetitif</p>
              <a href="#katalog"
                className="inline-flex items-center gap-2 bg-secondary text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform">
                Lihat Katalog <ChevronRight size={20} />
              </a>
            </div>
          </div>
        )}
      </section>

      {/* Search Bar */}
      <section className="max-w-3xl mx-auto -mt-8 relative z-10 px-4">
        <form action="/vehicles" className="flex bg-white rounded-2xl shadow-xl overflow-hidden border">
          <input type="text" name="search" placeholder="Cari kendaraan... (merk, model, tipe)"
            className="flex-1 px-6 py-4 text-lg outline-none" />
          <button type="submit" className="bg-primary text-white px-8 hover:bg-blue-700 transition flex items-center gap-2">
            <Search size={20} /> <span className="hidden sm:inline">Cari</span>
          </button>
        </form>
      </section>

      {/* Kategori */}
      <section id="kategori" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800">Kategori Kendaraan</h3>
          <p className="text-gray-500 mt-2">Pilih kategori sesuai kebutuhan Anda</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat: any) => (
            <Link key={cat.id} href={`/vehicles?category=${cat.slug}`}
              className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-50 flex items-center justify-center text-primary text-2xl group-hover:bg-primary group-hover:text-white transition">
                🚗
              </div>
              <h4 className="font-semibold text-gray-800">{cat.name}</h4>
              <p className="text-sm text-gray-400 mt-1">{cat.vehicles_count} kendaraan</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Vehicles */}
      <section id="katalog" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-3xl font-bold text-gray-800">Kendaraan Unggulan</h3>
              <p className="text-gray-500 mt-2">Pilihan terbaik untuk Anda</p>
            </div>
            <Link href="/vehicles"
              className="text-primary font-medium hover:underline flex items-center gap-1">
              Lihat Semua <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(vehicles.data || []).map((vehicle: any) => (
              <Link key={vehicle.id} href={`/vehicles/${vehicle.slug}`}
                className="group bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100">
                <div className="relative h-56 overflow-hidden">
                  {vehicle.images?.[0] ? (
                    <img src={imageUrl(vehicle.images[0].image_path)} alt={vehicle.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">No Image</div>
                  )}
                  {vehicle.is_featured && (
                    <span className="absolute top-3 left-3 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Star size={12} /> Featured
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-white/90 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
                    {vehicle.condition === 'baru' ? 'Baru' : 'Bekas'}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-lg text-gray-800 group-hover:text-primary transition">{vehicle.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">{vehicle.brand} • {vehicle.model} • {vehicle.year}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                    {vehicle.transmission && (
                      <span className="flex items-center gap-1"><Gauge size={14} /> {vehicle.transmission}</span>
                    )}
                    {vehicle.fuel_type && (
                      <span className="flex items-center gap-1"><Fuel size={14} /> {vehicle.fuel_type}</span>
                    )}
                    <span className="flex items-center gap-1"><Calendar size={14} /> {vehicle.year}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xl font-bold text-primary">{formatPrice(vehicle.price)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Kontak / Footer */}
      <footer id="kontak" className="gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-2xl font-bold mb-4">{showroom.name || 'Showroom'}</h4>
              <p className="text-blue-100 leading-relaxed">{showroom.description || 'Showroom kendaraan terpercaya'}</p>
            </div>
            <div>
              <h5 className="font-semibold text-lg mb-4">Kontak</h5>
              <div className="space-y-3 text-blue-100">
                {showroom.address && (
                  <p className="flex items-start gap-2"><MapPin size={18} className="mt-0.5 shrink-0" /> {showroom.address}</p>
                )}
                {showroom.phone && (
                  <p className="flex items-center gap-2"><Phone size={18} /> {showroom.phone}</p>
                )}
                {showroom.email && (
                  <p className="flex items-center gap-2"><Mail size={18} /> {showroom.email}</p>
                )}
              </div>
            </div>
            <div>
              <h5 className="font-semibold text-lg mb-4">Sosial Media</h5>
              <div className="flex gap-4">
                {showroom.instagram && (
                  <a href={`https://instagram.com/${showroom.instagram}`} target="_blank"
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
                    <Instagram size={20} />
                  </a>
                )}
                {showroom.facebook && (
                  <a href={showroom.facebook} target="_blank"
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
                    <Facebook size={20} />
                  </a>
                )}
              </div>
              {showroom.whatsapp && (
                <a href={`https://wa.me/${showroom.whatsapp}`} target="_blank"
                  className="mt-6 inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-medium hover:bg-green-600 transition">
                  <Phone size={18} /> Chat WhatsApp
                </a>
              )}
            </div>
          </div>
          <div className="border-t border-white/20 mt-12 pt-8 text-center text-blue-200 text-sm">
            © {new Date().getFullYear()} {showroom.name || 'Showroom'}. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
