import { getVehicleDetail, getShowroom } from '@/lib/api';
import { formatPrice, imageUrl } from '@/lib/utils';
import { ArrowLeft, Phone, Fuel, Gauge, Calendar, Palette, MapPin } from 'lucide-react';
import Link from 'next/link';
import ImageGallery from '@/components/ImageGallery';

function getYoutubeId(url: string): string {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^&?\s]+)/);
  return match ? match[1] : '';
}

export default async function VehicleDetailPage({ params }: { params: { slug: string } }) {
  let vehicle: any = {};
  let showroom: any = {};

  try {
    const [v, s] = await Promise.all([
      getVehicleDetail(params.slug),
      getShowroom(),
    ]);
    vehicle = v.data;
    showroom = s.data;
  } catch (e) {}

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/vehicles" className="flex items-center gap-2 text-gray-600 hover:text-primary transition">
            <ArrowLeft size={20} /> Kembali
          </Link>
          {showroom.whatsapp && (
            <a href={`https://wa.me/${showroom.whatsapp}?text=Halo, saya tertarik dengan ${vehicle.name}`}
              target="_blank"
              className="flex items-center gap-2 bg-green-500 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-green-600 transition">
              <Phone size={16} /> Hubungi Kami
            </a>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <ImageGallery images={vehicle.images || []} alt={vehicle.name || ''} />

          {/* Info */}
          <div>
            <span className="inline-block bg-blue-100 text-primary text-sm font-medium px-3 py-1 rounded-full mb-3">
              {vehicle.category?.name}
            </span>
            <h1 className="text-3xl font-bold text-gray-800">{vehicle.name}</h1>
            <p className="text-gray-500 mt-1">{vehicle.brand} • {vehicle.model} • {vehicle.year}</p>
            <p className="text-3xl font-bold text-primary mt-6">{formatPrice(vehicle.price)}</p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {vehicle.transmission && (
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                  <Gauge size={20} className="text-primary mb-2" />
                  <p className="text-xs text-gray-400">Transmisi</p>
                  <p className="font-semibold capitalize">{vehicle.transmission}</p>
                </div>
              )}
              {vehicle.fuel_type && (
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                  <Fuel size={20} className="text-primary mb-2" />
                  <p className="text-xs text-gray-400">Bahan Bakar</p>
                  <p className="font-semibold capitalize">{vehicle.fuel_type}</p>
                </div>
              )}
              {vehicle.mileage && (
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                  <MapPin size={20} className="text-primary mb-2" />
                  <p className="text-xs text-gray-400">Kilometer</p>
                  <p className="font-semibold">{vehicle.mileage.toLocaleString()} km</p>
                </div>
              )}
              {vehicle.color && (
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                  <Palette size={20} className="text-primary mb-2" />
                  <p className="text-xs text-gray-400">Warna</p>
                  <p className="font-semibold">{vehicle.color}</p>
                </div>
              )}
            </div>

            {/* Description */}
            {vehicle.description && (
              <div className="mt-8">
                <h3 className="font-semibold text-lg mb-3">Deskripsi</h3>
                <div className="prose prose-sm text-gray-600" dangerouslySetInnerHTML={{ __html: vehicle.description }} />
              </div>
            )}

            {/* YouTube Video */}
            {vehicle.youtube_url && (
              <div className="mt-8">
                <h3 className="font-semibold text-lg mb-3">Video</h3>
                <a href={vehicle.youtube_url} target="_blank" rel="noopener noreferrer"
                  className="group relative block rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition">
                  <img
                    src={`https://img.youtube.com/vi/${getYoutubeId(vehicle.youtube_url)}/hqdefault.jpg`}
                    alt="Video thumbnail"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition">
                    <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                      <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                </a>
              </div>
            )}

            {/* CTA */}
            {showroom.whatsapp && (
              <a href={`https://wa.me/${showroom.whatsapp}?text=Halo, saya tertarik dengan ${vehicle.name} (${formatPrice(vehicle.price)})`}
                target="_blank"
                className="mt-8 w-full flex items-center justify-center gap-3 bg-green-500 text-white py-4 rounded-2xl font-semibold text-lg hover:bg-green-600 transition shadow-lg">
                <Phone size={22} /> Chat via WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
