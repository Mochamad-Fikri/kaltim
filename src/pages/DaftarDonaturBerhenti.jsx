import React, { useState } from "react";

import {
  MagnifyingGlassIcon,
  FunnelIcon,
  DocumentTextIcon,
  DocumentChartBarIcon,
  EyeIcon,
  PencilSquareIcon,
  TrashIcon,
  PlusIcon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/20/solid";

const DaftarDonaturBerhenti = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    petugas: "",
    date: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock Daftar Data Donatur Berhenti
  const [daftardonaturberhenti] = useState([
    {
      petugas: "Dwi Kurniawan",
      kode: 1011,
      nama: "Ujang",
      alamat: "Jl. Kebon Jeruk",
      donasi: 50000,
      keterangan: "dialihkan ke keluarga",
      tanggal: 12-10-2025,
    },
    {
      petugas: "Asep Suryadi",
      kode: 1012,
      nama: "Rohman Hidayat",
      alamat: "Jl. Kebon Jeruk",
      donasi: 50000,
      keterangan: "minta off",
      tanggal:10-11-2025,
    },
    {
      petugas: "Dwi Kurniawan",
      kode: 1013,
      nama: "Budi",
      alamat: "Jl. Kebon Jeruk",
      donasi: 50000,
      keterangan: "dialihkan ke pondok anak",
      tanggal: 15-11-2025,
    },
    {
      petugas: "Dwi Kurniawan",
      kode: 1014,
      nama: "Andi",
      alamat: "Jl. Kebon Jeruk",
      donasi: 50000,
      keterangan: "off karena sudah tidak kerja lagi",
      tanggal: 12-11-2025,
    },
  ]);

  // Filter & Search Data
  const filteredData = daftardonaturberhenti.filter((item) => {
    const matchSearch =
      item.petugas.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.alamat.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.keterangan.toLowerCase().includes(searchTerm.toLowerCase());

    const matchFilters =
      (filters.petugas === "" || item.petugas === filters.petugas) &&
      (filters.gerai === "" || item.gerai === filters.gerai);
    return matchSearch && matchFilters;
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      petugas: "",
      date: "",
    });
  };

  const downloadExcel = () => {
    alert("Download Excel: Data kotak akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    alert("Download Word: Data kotak akan diunduh dalam format Word");
  };

  const downloadPDF = () => {
    alert("Download PDF: Data petugas akan diunduh dalam format PDF");
  };

  const downloadCSV = () => {
    alert("Download CSV: Data petugas akan diunduh dalam format CSV");
  };

  return (
    <div className="p-3">
      <div className="max-w-full mx auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Daftar Donatur Berhenti
        </h1>
      </div>

      {/* Action Bar */}
      <div className="bg-white rounded-xl border-gray-200 shadow-sm mb-6">
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Left side - Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 flex-1 ">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari Transaksi Kotak..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              {/* Filter Button */}
              <button
                onClick={() => setShowFilter(!showFilter)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FunnelIcon className="w-5 h-5" /> Filter
                <ChevronDownIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Right side - Download */}
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <PlusIcon className="w-5 h-5" /> Tambah
              </button>
              <button
                onClick={downloadExcel}
                className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors "
              >
                <DocumentChartBarIcon className="w-5 h-5" /> Excel
              </button>
              <button
                onClick={downloadWord}
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <DocumentTextIcon className="w-5 h-5" /> Word
              </button>
              <button
                onClick={downloadCSV}
                className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <DocumentChartBarIcon className="w-5 h-5" /> CSV
              </button>

              <button
                onClick={downloadPDF}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2"
              >
                <DocumentTextIcon className="w-5 h-5" /> PDF
              </button>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilter && (
            <div className="mt-6 p-4 border-t border-gray-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Petugas
                  </label>
                  <select
                    value={filters.petugas}
                    onChange={(e) =>
                      handleFilterChange("petugas", e.target.value)
                    }
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Semua Petugas</option>
                    <option value="Dwi Kurniawan">Dwi Kurniawan</option>
                    <option value="Asep Suryadi">Asep Suryadi</option>
                  </select>
                </div>
                <div className="block text-sm font-medium text-gray-700">
                  <label className="block text-sm font-medium text-gray-700">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    value={filters.tanggal}
                    onChange={(e) =>
                      handleFilterChange("tanggal", e.target.value)
                    }
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex justify-end mt-4">
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    <X size={20} /> Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Petugas
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Kode
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Nama
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Alamat
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Donasi
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Keterangan
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((item) => (
                <tr key={item.petugas}>
                  <td className="p-3 text-sm text-gray-900">{item.kode}</td>
                  <td className="p-3 text-sm text-gray-900">{item.alamat}</td>
                  <td className="p-3 text-sm text-gray-900">
                    {item.jenisdana}
                  </td>
                  <td className="p-3 text-sm text-gray-900">{item.nama}</td>
                  <td className="p-3 text-sm text-gray-900">{item.alamat}</td>
                  <td className="p-3 text-sm text-gray-900">{item.donasi}</td>
                  <td className="p-3 text-sm text-gray-900">
                    {item.keterangan}
                  </td>
                  <td className="p-3 text-sm text-gray-900">{item.aksi}</td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <button
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Lihat Detail"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Menampilkan {startIndex + 1} -{" "}
              {Math.min(startIndex + itemsPerPage, filteredData.length)} dari{" "}
              {filteredData.length} data
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-2 border rounded-lg ${
                    currentPage === i + 1
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() =>
                  setCurrentPage(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
                className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DaftarDonaturBerhenti;
