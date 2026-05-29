import { getVehicles, getCategories } from '@/lib/api';
import { formatPrice, imageUrl } from '@/lib/utils';
import { Fuel, Gauge, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default async function VehiclesPage({ searchParams }: { searchParams: any }) {
  const params = new URLSearchParams();
  if (searchParams.category) params.set('category', searchParams.category);
  if (searchParams.search) params.set('search', searchParams.search);
  params.set('per_page', '12');

  let vehicles: any = { data: [] };
  let categories: any[] = [];

  try {
    [vehicles, { data: categories }] = await Promise.all([
      getVehicles(params.toString()),
      getCategories(),
    ]);
  } catch (e) {}

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="gradient-primary text-white py-12 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-blue-200 hover:text-white mb-4 transition">
            <ArrowLeft size={18} /> Kembali
          </Link>
          <h1 className="text-3xl font-bold">Katalog Kendaraan</h1>
          <p className="text-blue-200 mt-2">Temukan kendaraan yang sesuai dengan kebutuhan Anda</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Link href="/vehicles"
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${!searchParams.category ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border'}`}>
            Semua
          </Link>
          {categories.map((cat: any) => (
            <Link key={cat.id} href={`/vehicles?category=${cat.slug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${searchParams.category === cat.slug ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border'}`}>
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(vehicles.data || []).map((vehicle: any) => (
            <Link key={vehicle.id} href={`/vehicles/${vehicle.slug}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100">
              <div className="relative h-52 overflow-hidden">
                {vehicle.images?.[0] ? (
                  <img src={imageUrl(vehicle.images[0].image_path)} alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">No Image</div>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-800">{vehicle.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{vehicle.brand} • {vehicle.model}</p>
                <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
                  {vehicle.transmission && <span className="flex items-center gap-1"><Gauge size={14} /> {vehicle.transmission}</span>}
                  {vehicle.fuel_type && <span className="flex items-center gap-1"><Fuel size={14} /> {vehicle.fuel_type}</span>}
                  <span className="flex items-center gap-1"><Calendar size={14} /> {vehicle.year}</span>
                </div>
                <p className="mt-4 text-xl font-bold text-primary">{formatPrice(vehicle.price)}</p>
              </div>
            </Link>
          ))}
        </div>

        {vehicles.data?.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">Tidak ada kendaraan ditemukan</p>
          </div>
        )}
      </div>
    </main>
  );
}
