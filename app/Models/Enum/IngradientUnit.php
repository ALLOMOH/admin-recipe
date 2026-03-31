<?php

namespace App\Models\Enum;

enum IngradientUnit: string
{
    case GRAM = 'g';
    case Kilograms = 'kg';
    case Slice = 'slice';
    case ML = 'ml';
    case tablespoon = 'tbsp';
    case teaspoon = 'tsp';
    case None = 'none';

    public function label(): string
    {
        return match ($this) {
            self::GRAM => 'g',
            self::Kilograms => 'kg',
            self::Slice => 'tranch',
            self::ML => 'ml',
            self::tablespoon => 'Cuillères à Soupe',
            self::teaspoon => 'cuillère à café',
            self::None => 'none',
        };
    }
}