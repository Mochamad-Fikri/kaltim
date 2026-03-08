import React from "react";

const PerJenisDana = () => {
  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Per Jenis Dana
          </h1>
        </div>

        {/* Content */}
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
                  className="w-full sm:w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>

              {/* Tanggal Akhir */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Tanggal Akhir
                </label>
                <input
                  type="date"
                  className="w-full sm:w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>

              {/* Jenis Pembayaran */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Jenis Pembayaran
                </label>
                <select className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Pilih">Pilih</option>
                  <option value="Tunai">Tunai</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>

              {/* Sumber */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Sumber
                </label>
                <select className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Pilih">Pilih</option>
                  <option value="...">...</option>
                  <option value="...">...</option>
                </select>
              </div>

              {/* Jenis Validasi */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Jenis Validasi
                </label>
                <select className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Pilih">Pilih</option>
                  <option value="Sudah Divalidasi">Sudah Divalidasi</option>
                  <option value="Belum Divalidasi">Belum Divalidasi</option>
                </select>
              </div>

              {/* Kolektor */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Kolektor
                </label>
                <select className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Pilih">Pilih</option>
                  <option value="Aktif">Aktif</option>
                  <option value="Tidak Aktif">Tidak Aktif</option>
                </select>
              </div>

              {/* Gerai */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Gerai
                </label>
                <select className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Pilih">Pilih</option>
                  <option value="Aktif">...</option>
                  <option value="Tidak Aktif">...</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  Lihat Laporan Jenis Dana
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerJenisDana;
