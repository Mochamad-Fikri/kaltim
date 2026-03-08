import React from "react";

const Transaksi = () => {
  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Transaksi</h1>
          <p>Penarikan Donasi Tetap</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-col gap-4">
              {/* Donatur */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Donatur
                </label>
                <input
                  type="text"
                  className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>

              {/* Nama Donatur */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Nama Donatur
                </label>
                <input
                  type="text"
                  className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>

              {/* ID Jenis Dana */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Jenis Dana
                </label>
                <select className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Laki-laki">Aktif</option>
                  <option value="Perempuan">Tidak Aktif</option>
                </select>
              </div>

              {/* Master Kontrol */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Kontrol
                </label>
                <select className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Laki-laki">Aktif</option>
                  <option value="Perempuan">Tidak Aktif</option>
                </select>
              </div>

              {/* Donasi Sebelumnya */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Donasi Sebelumnya
                </label>
                <input
                  type="text"
                  className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>

              {/* Untuk Tanggal */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Untuk Tanggal
                </label>
                <input
                  type="date"
                  className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>

              {/* Donasi */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Donasi
                </label>
                <input
                  type="text"
                  className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>

              {/* Jenis Pembayaran */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Jenis Pembayaran
                </label>
                <select className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Laki-laki">Cash</option>
                  <option value="Perempuan">Transaksi Online</option>
                </select>
              </div>

              {/* Keterangan */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Keterangan
                </label>
                <textarea className="w-[48rem] h-32 px-4 py-2 border border-gray-300 rounded-md resize-none"></textarea>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  Simpan
                </button>
                <button className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors">
                  Batal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transaksi;
