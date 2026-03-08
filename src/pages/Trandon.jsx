import React, { useState } from "react";
import {
  Search,
  Filter,
  Download,
  FileText,
  FileSpreadsheet,
  Eye,
  Edit,
  Trash2,
  Plus,
  ChevronDown,
  X,
} from "lucide-react";

const Trandon = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const downloadExcel = () => {
    // Mock download Excel
    alert(
      "Download Excel: Data perubahan donasi akan diunduh dalam format Excel"
    );
  };

  const downloadWord = () => {
    // Mock download Word
    alert(
      "Download Word: Data perubahan donasi akan diunduh dalam format Word"
    );
  };

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Trandon</h1>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            {/*  Download */}
            <div className="flex gap-2">
              <button
                onClick={downloadExcel}
                className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <FileSpreadsheet size={20} />
                Excel
              </button>
              <button
                onClick={downloadWord}
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FileText size={20} />
                Word
              </button>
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
                    ID
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="...">Pilih</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                {/* Kolektor */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kolektor
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="...">Pilih</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                {/* Jenis Dana */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Jenis Dana
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="...">Pilih</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tanggal Bayar
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="...">Pilih</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Untuk Bulan
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="...">Pilih</option>
                    <option value="...">...</option>
                    <option value="...">...</option>
                  </select>
                </div>

                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Pembayaran
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="Laki-laki">Pilih</option>
                    <option value="Laki-laki">...</option>
                    <option value="Perempuan">...</option>
                  </select>
                </div>

                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Sudah OCR
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="Laki-laki">Pilih</option>
                    <option value="Laki-laki">...</option>
                    <option value="Perempuan">...</option>
                  </select>
                </div>

                {/* Tervalidasi */}
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-base font-medium text-gray-700 block mb-1">
                      Tervalidasi
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    />
                  </div>

                  {/* Status Validasi */}
                  <div className="flex-1">
                    <label className="text-base font-medium text-gray-700 block mb-1 invisible">
                      Placeholder Label
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                      <option value="">Pilih Status</option>
                      <option value="valid">Valid</option>
                      <option value="tidak-valid">Tidak Valid</option>
                    </select>
                  </div>
                </div>

                {/* Action Button Cari */}
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  {/* Search */}
                  <div className="relative flex-1 max-w-md">
                    <Search
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="text"
                      placeholder="Cari..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  {/* Button Cari */}
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    Cari
                  </button>
                </div>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1 invisible">
                    Placeholder Label
                  </label>
                  <input
                    type="text"
                    className="w-[36rem] px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trandon;
