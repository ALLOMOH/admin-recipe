<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Enum\IngradientUnit;
use App\Models\Traits\HasSortable;

class Ingradient extends Model
{
    use HasFactory;
    use HasSortable;

    protected $fillable = [
        'name',
        'unit',
    ];

    protected $sortable = [
        'name',
        'unit',
        'id',
    ];

    protected $casts = [
        'unit' => IngradientUnit::class,
        'created_at' => 'immutable_datetime',
        'updated_at' => 'immutable_datetime',
    ];
}
