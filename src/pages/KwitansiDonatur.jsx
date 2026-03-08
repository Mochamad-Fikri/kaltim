import React from "react";

const KwitansiDonatur = () => {
  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Pemilihan Bulan Penarikan Kwitansi
          </h1>
        </div>

        {/* Forms */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-col gap-4">
              {/* Untuk Bulan Penarikan */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Untuk Bulan Penarikan
                </label>
                <input
                  type="date"
                  className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                ></input>
              </div>

              {/* Gerai */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Gerai
                </label>
                <select className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Laki-laki">Pilih</option>
                  <option value="Laki-laki">...</option>
                  <option value="Perempuan">...</option>
                </select>
              </div>

              {/* Jenis */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Jenis
                </label>
                <select className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Laki-laki">A</option>
                  <option value="Laki-laki">...</option>
                  <option value="Perempuan">...</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  Ke Tahap Pemilihan Donatur
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KwitansiDonatur;
