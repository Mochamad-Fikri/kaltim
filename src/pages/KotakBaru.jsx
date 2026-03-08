import React from "react";

const KotakBaru = () => {
  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Laporan Kotak Baru
          </h1>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-4 md:p-6">
            <div className="flex flex-col gap-4 md:gap-6">
              {/* Tanggal Awal */}
              <div>
                <label className="text-sm md:text-base font-medium text-gray-700 block mb-2">
                  Tanggal Awal
                </label>
                <input
                  type="date"
                  className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                />
              </div>

              {/* Tanggal Akhir */}
              <div>
                <label className="text-sm md:text-base font-medium text-gray-700 block mb-2">
                  Tanggal Akhir
                </label>
                <input
                  type="date"
                  className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                />
              </div>

              {/* Gerai */}
              <div>
                <label className="text-sm md:text-base font-medium text-gray-700 block mb-2">
                  Gerai
                </label>
                <select className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base bg-white">
                  <option value="">Pilih Gerai</option>
                  <option value="Mojokerto">Mojokerto</option>
                  <option value="Yogyakarta">Yogyakarta</option>
                  <option value="Surakarta">Surakarta</option>
                </select>
              </div>

              {/* Petugas */}
              <div>
                <label className="text-sm md:text-base font-medium text-gray-700 block mb-2">
                  Petugas
                </label>
                <textarea
                  className="w-full h-24 md:h-32 px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                  placeholder="Masukkan nama petugas atau keterangan..."
                />
              </div>

              {/* Action Buttons */}
              <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium text-sm md:text-base">
                  Laporan Kotak Baru
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Info Card - Additional mobile-friendly feature */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 md:p-6">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <svg
                className="w-5 h-5 text-blue-600 mt-0.5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-sm md:text-base font-medium text-blue-800 mb-1">
                Informasi
              </h3>
              <p className="text-xs md:text-sm text-blue-700">
                Pastikan Semua Field Telah Diisi Dengan Benar Sebelum Generate
                Laporan .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KotakBaru;
