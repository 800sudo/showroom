<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Banner extends Model
{
    protected $fillable = ['showroom_id', 'title', 'subtitle', 'image_path', 'link', 'is_active', 'sort_order'];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function showroom(): BelongsTo
    {
        return $this->belongsTo(Showroom::class);
    }
}
