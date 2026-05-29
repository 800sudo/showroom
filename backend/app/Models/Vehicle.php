<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Vehicle extends Model
{
    protected $fillable = [
        'showroom_id', 'category_id', 'name', 'slug', 'brand', 'model',
        'year', 'transmission', 'fuel_type', 'color', 'mileage',
        'price', 'description', 'youtube_url', 'condition', 'is_sold', 'is_featured',
    ];

    protected $casts = [
        'price' => 'decimal:0',
        'is_sold' => 'boolean',
        'is_featured' => 'boolean',
    ];

    public function showroom(): BelongsTo
    {
        return $this->belongsTo(Showroom::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(VehicleImage::class);
    }

    public function primaryImage()
    {
        return $this->hasOne(VehicleImage::class)->where('is_primary', true);
    }
}
