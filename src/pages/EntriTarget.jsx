import React from "react";

const EntriTarget = () => {
  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Entri Target
          </h1>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-col gap-4">
              {/* Gerai */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Gerai
                </label>
                <select className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                  <option value="Pilih">Pilih</option>
                  <option value="Mojokerto">Mojokero</option>
                  <option value="Purwokerto">Purwokerto</option>
                  <option value="Surabaya">Surabaya</option>
                </select>
              </div>

              {/* Tanggal Awal */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Tanggal Awal
                </label>
                <input
                  type="date"
                  className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>

              {/* Tanggal Akhir */}
              <div>
                <label className="text-base font-medium text-gray-700 block mb-1">
                  Tanggal Akhir
                </label>
                <input
                  type="date"
                  className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  Ketahap Pemilihan Kotak
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntriTarget;
