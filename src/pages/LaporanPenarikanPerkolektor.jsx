import React from "react";
import { Search } from "lucide-react";

const LaporanPenarikanPerkolektor = () => {
  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Laporan Penarikan Perkolektor
          </h1>
        </div>
      </div>

      {/* Forms */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
        <div className="p-6">
          <div className="flex flex-col gap-4">
            {/* Tanggal Awal */}
            <div>
              <label className="text-base font-medium text-gray-700 block mb-1">
                Tanggal Awal
              </label>
              <input
                type="date"
                className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
              ></input>
            </div>

            {/* Tanggal Akhir */}
            <div>
              <label className="text-base font-medium text-gray-700 block mb-1">
                Tanggal Akhir
              </label>
              <input
                type="date"
                className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
              ></input>
            </div>

            {/* Staus Validasi */}

            <div>
              <label className="text-base font-medium text-gray-700 block mb-1">
                Status Validasi
              </label>
              <select className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                <option value="Laki-laki">Sudah Divalidasi</option>
                <option value="Perempuan">Belum Divalidasi</option>
              </select>
            </div>

            {/* Jenis Pembayaran */}

            <div>
              <label className="text-base font-medium text-gray-700 block mb-1">
                Jenis Pembayaran
              </label>
              <select className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                <option value="Laki-laki">Pilih</option>
                <option value="Laki-laki">...</option>
                <option value="Perempuan">...</option>
              </select>
            </div>

            {/* Gerai */}
            <div>
              <label className="text-base font-medium text-gray-700 block mb-1">
                Gerai
              </label>
              <textarea
                placeholder="Untuk Memilih Multiple Pilih Ctrl + Klik / Ctrl + A Untuk Memilih Semua"
                className="w-[48rem] h-32 px-4 py-2 border border-gray-300 rounded-md resize-none"
              ></textarea>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                Lihat Laporan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LaporanPenarikanPerkolektor;
