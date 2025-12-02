<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Siswa;

class SiswaController extends Controller
{
    

    // Tambah siswa baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'nomorinduk' => 'required|string|max:50|unique:siswa',
            'kelas' => 'required|string|max:100',
            'orangtua' => 'nullable|string|max:100',
        ]);
        // simpan ke database
        $siswa = Siswa::create($validated);

         return response()->json([
        'message' => 'Data siswa berhasil ditambahkan',
        'data' => $siswa
    ], 201);
    }

    // Update data siswa
    public function update(Request $request, $id)
    {
        $siswa = Siswa::findOrFail($id);

        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'nomorinduk' => 'required|string|max:50|unique:siswa,nomorinduk,' . $id . ',id',
            'kelas' => 'required|string|max:100',
            'orangtua' => 'nullable|string|max:100',
        ]);

        $siswa->update($validated);
        return response()->json($siswa);
    }

    // Hapus siswa
    public function destroy($id)
    {
        $siswa = Siswa::findOrFail($id);
        $siswa->delete();

        return response()->json(['message' => 'Siswa berhasil dihapus']);
    }
    
    // Ambil semua data siswa
    public function index()
    {
        // Return array of siswa directly for simpler frontend consumption
        return response()->json(Siswa::all(), 200);
    }

    // Ambil siswa berdasarkan ID
    public function show($id)
    {
        $siswa = Siswa::findOrFail($id);
        return response()->json($siswa, 200);
    }

}
