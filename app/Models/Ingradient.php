<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Enum\IngradientUnit;

class Ingradient extends Model
{
    /** @use HasFactory<\Database\Factories\IngradientFactory> */
    use HasFactory;

    protected $fillable = [
        'name',
        'unit',
    ];

    protected $casts = [
        'unit' => IngradientUnit::class,
        'created_at' => 'immutable_datetime',
        'updated_at' => 'immutable_datetime',
    ];
}
