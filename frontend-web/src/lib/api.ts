const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
const SHOWROOM_SLUG = process.env.NEXT_PUBLIC_SHOWROOM_SLUG || 'my-showroom';

async function fetchApi(endpoint: string) {
  const res = await fetch(`${API_BASE}/showroom/${SHOWROOM_SLUG}${endpoint}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export async function getShowroom() {
  return fetchApi('/');
}

export async function getBanners() {
  return fetchApi('/banners');
}

export async function getCategories() {
  return fetchApi('/categories');
}

export async function getVehicles(params?: string) {
  return fetchApi(`/vehicles${params ? `?${params}` : ''}`);
}

export async function getVehicleDetail(slug: string) {
  return fetchApi(`/vehicles/${slug}`);
}

export { SHOWROOM_SLUG };
