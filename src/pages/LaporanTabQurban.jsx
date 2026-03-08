import React from "react";

const LaporanTabQurban = () => {
  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Laporan Qurban
          </h1>
        </div>

        {/* Forms */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-col gap-4">
              {/* Jenis Validasi */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Jenis Validasi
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
                  className="w-[48rem] h-80 px-4 py-2 border border-gray-300 rounded-md resize-none"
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
    </div>
  );
};

export default LaporanTabQurban;
