<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Siswa;

class SiswaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Siswa::create([
            'nama' => 'Aisyah Rahma',
            'nomorinduk' => 'S001',
            'kelas' => '10A',
            'orangtua' => 'Bapak Rahman',
        ]);

        Siswa::create([
            'nama' => 'Nurul Huda',
            'nomorinduk' => 'S002',
            'kelas' => '11B',
            'orangtua' => 'Ibu Siti',
        ]);

        Siswa::create([
            'nama' => 'Maya Putri',
            'nomorinduk' => 'S003',
            'kelas' => '12C',
            'orangtua' => null,
        ]);
    }
}
