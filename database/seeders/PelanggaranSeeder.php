<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Pelanggaran;

class PelanggaranSeeder extends Seeder
{
    public function run(): void
    {
        Pelanggaran::insert([
            [
                'siswa_id' => 1,
                'jenis_pelanggaran' => 'Terlambat masuk asrama',
                'tanggal' => '2025-11-20',
                'keterangan' => 'Terlambat 30 menit dari jam yang ditentukan',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'siswa_id' => 1,
                'jenis_pelanggaran' => 'Tidak mengikuti shalat berjamaah',
                'tanggal' => '2025-11-25',
                'keterangan' => 'Ketinggalan shalat dhuhur di masjid',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'siswa_id' => 2,
                'jenis_pelanggaran' => 'Menyontek dalam ujian',
                'tanggal' => '2025-11-15',
                'keterangan' => 'Ketahuan menyontek saat ujian Matematika',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'siswa_id' => 3,
                'jenis_pelanggaran' => 'Membawa barang terlarang',
                'tanggal' => '2025-11-22',
                'keterangan' => 'Ditemukan membawa headphone di kamar',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
