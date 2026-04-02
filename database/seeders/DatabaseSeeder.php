<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\Ingradient;


class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->Create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('test@example.com')
        ]);

        $ingredients = [
            [
                'name' => 'Flour',
                'unit' => 'g'
            ],
            [
                'name' => 'Sugar',
                'unit' => 'g'
            ],
            [
                'name' => 'Butter',
                'unit' => 'g'
            ],
            [
                'name' => 'Eggs',
                'unit' => 'none'
            ],
             [
                'name' => 'Milk',
                'unit' => 'ml'
            ],
             [
                'name' => 'Salt',
                'unit' => 'g'
            ],
             [
                'name' => 'Baking Powder',
                'unit' => 'g'
            ],
             [
                'name' => 'Vanilla Extract',
                'unit' => 'ml'
            ],
             [
                'name' => 'Cocoa Powder',
                'unit' => 'g'
            ],
             [
                'name' => 'Chocolate Chips',
                'unit' => 'g'
            ]
        ];
        
        for ($i = 0 ; $i < 50 ; $i++) {
            $ingredients[] = [
                'name' => fake()->word(),
                'unit' => fake()->randomElement(['g', 'ml', 'none'])
            ];
        }
        

        Ingradient::factory()->createMany($ingredients);


    }
}
