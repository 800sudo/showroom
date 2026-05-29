<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Showroom extends Model
{
    protected $fillable = [
        'name', 'slug', 'description', 'logo', 'address',
        'phone', 'whatsapp', 'email', 'instagram', 'facebook',
        'primary_color', 'secondary_color', 'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function categories(): HasMany
    {
        return $this->hasMany(Category::class);
    }

    public function vehicles(): HasMany
    {
        return $this->hasMany(Vehicle::class);
    }

    public function banners(): HasMany
    {
        return $this->hasMany(Banner::class);
    }
}
