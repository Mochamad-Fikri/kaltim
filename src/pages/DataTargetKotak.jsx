import React, { useState } from "react";
import { Search } from "lucide-react";

const DataTarget = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Target Kotak
          </h1>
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
                    placeholder="Cari Target Kotak..."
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
            <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-x-4 items-start">
              {/* Left Column */}
              <div className="flex flex-col gap-4">
                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kolektor
                  </label>
                  <select className="flex-1 px-4 py-2 border border-gray-300 rounded-md">
                    <option value="=">=</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kotak
                  </label>
                  <select className="flex-1 px-4 py-2 border border-gray-300 rounded-md">
                    <option value="=">=</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tanggal Awal
                  </label>
                  <select className="flex-1 px-4 py-2 border border-gray-300 rounded-md">
                    <option value="...">=</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tanggal Akhir
                  </label>
                  <select className="flex-1 px-4 py-2 border border-gray-300 rounded-md">
                    <option value="...">=</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Status
                  </label>
                  <select className="flex-1 px-4 py-2 border border-gray-300 rounded-md">
                    <option value="=">=</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-4">
                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1 opacity-0">
                    Placeholder
                  </label>
                  <select className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                    <option value="Pilih">Pilih</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1 opacity-0">
                    Placeholder
                  </label>
                  <input
                    type="text"
                    placeholder="Masukkan nama kotak"
                    className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1 opacity-0">
                    Placeholder
                  </label>
                  <input
                    type="date"
                    className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1 opacity-0">
                    Placeholder
                  </label>
                  <input
                    type="date"
                    className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                <div className="h-[66px] flex flex-col">
                  <label className="text-base font-medium text-gray-700 block mb-1 opacity-0">
                    Placeholder
                  </label>
                  <select className="flex-1 w-[36rem] px-4 py-2 border border-gray-300 rounded-md">
                    <option value="Pilih">Pilih</option>
                    <option value="Aktif">Aktif</option>
                    <option value="Tidak Aktif">Tidak Aktif</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                Cari
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTarget;
