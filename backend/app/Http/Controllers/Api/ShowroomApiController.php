<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Category;
use App\Models\Showroom;
use App\Models\Vehicle;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ShowroomApiController extends Controller
{
    public function show(string $slug): JsonResponse
    {
        $showroom = Showroom::where('slug', $slug)->where('is_active', true)->firstOrFail();
        return response()->json(['data' => $showroom]);
    }

    public function banners(string $slug): JsonResponse
    {
        $showroom = Showroom::where('slug', $slug)->firstOrFail();
        $banners = Banner::where('showroom_id', $showroom->id)
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get();
        return response()->json(['data' => $banners]);
    }

    public function categories(string $slug): JsonResponse
    {
        $showroom = Showroom::where('slug', $slug)->firstOrFail();
        $categories = Category::where('showroom_id', $showroom->id)
            ->withCount('vehicles')
            ->orderBy('sort_order')
            ->get();
        return response()->json(['data' => $categories]);
    }

    public function vehicles(Request $request, string $slug): JsonResponse
    {
        $showroom = Showroom::where('slug', $slug)->firstOrFail();
        $query = Vehicle::where('showroom_id', $showroom->id)
            ->with(['images', 'category'])
            ->where('is_sold', false);

        if ($request->has('category')) {
            $query->whereHas('category', fn($q) => $q->where('slug', $request->category));
        }
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(fn($q) => $q->where('name', 'like', "%{$search}%")
                ->orWhere('brand', 'like', "%{$search}%")
                ->orWhere('model', 'like', "%{$search}%"));
        }
        if ($request->has('featured')) {
            $query->where('is_featured', true);
        }

        $vehicles = $query->latest()->paginate($request->get('per_page', 12));
        return response()->json($vehicles);
    }

    public function vehicleDetail(string $slug, string $vehicleSlug): JsonResponse
    {
        $showroom = Showroom::where('slug', $slug)->firstOrFail();
        $vehicle = Vehicle::where('showroom_id', $showroom->id)
            ->where('slug', $vehicleSlug)
            ->with(['images', 'category'])
            ->firstOrFail();
        return response()->json(['data' => $vehicle]);
    }
}
