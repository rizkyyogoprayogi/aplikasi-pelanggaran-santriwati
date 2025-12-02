<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pelanggaran;
use App\Models\Siswa;
use Illuminate\Http\Request;

class PelanggaranController extends Controller
{
    // Get violations by siswa ID
    public function bySiswa($siswaId)
    {
        $siswa = Siswa::findOrFail($siswaId);
        return response()->json($siswa->pelanggarans, 200);
    }

    // Create new violation
    public function store(Request $request)
    {
        $validated = $request->validate([
            'siswa_id' => 'required|exists:siswa,id',
            'jenis_pelanggaran' => 'required|string|max:255',
            'tanggal' => 'required|date',
            'keterangan' => 'nullable|string',
        ]);

        $pelanggaran = Pelanggaran::create($validated);
        return response()->json($pelanggaran, 201);
    }

    // Delete violation
    public function destroy($id)
    {
        $pelanggaran = Pelanggaran::findOrFail($id);
        $pelanggaran->delete();
        return response()->json(['message' => 'Pelanggaran berhasil dihapus']);
    }
}
