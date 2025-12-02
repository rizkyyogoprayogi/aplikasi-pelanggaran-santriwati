<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Siswa extends Model
{
    protected $table = 'siswa';

    protected $fillable = [
        'nama',
        'nomorinduk',
        'kelas',
        'orangtua',
    ];

    public function pelanggarans()
    {
        return $this->hasMany(Pelanggaran::class);
    }
}
