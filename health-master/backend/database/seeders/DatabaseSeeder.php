<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        // \App\Models\User::factory(10)->create();

        // Create Admin User
        \App\Models\Admin::create([
            'name' => 'Admin User',
            'email' => 'admin@healthmaster.com',
            'password' => \Illuminate\Support\Facades\Hash::make('password'),
        ]);
    }
}
