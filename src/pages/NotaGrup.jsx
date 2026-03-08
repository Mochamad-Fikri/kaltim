import React, { useState } from "react";
import { Search } from "lucide-react";

const NotaGrup = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Nota Grup</h1>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Left side - Search */}
              <div className="flex flex-col sm:flex-row gap-4 flex-1 ">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Cari Nota Grup..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-x-4 gap-y-6">
              {/* ID */}
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kolektor
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="Laki-laki">=</option>
                    <option value="Laki-laki">...</option>
                    <option value="Perempuan">...</option>
                  </select>
                </div>
                {/* Tanggal Pembayaran */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tanggal Pembayaran
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="Laki-laki">=</option>
                    <option value="Laki-laki">...</option>
                    <option value="Perempuan">...</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1 invisible">
                    Placeholder Label
                  </label>
                  <select className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                    <option value="Laki-laki">Pilih</option>
                    <option value="Laki-laki">...</option>
                    <option value="Perempuan">...</option>
                  </select>
                </div>

                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1 invisible">
                    Placeholder Label
                  </label>
                  <input
                    type="date"
                    className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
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

export default NotaGrup;
