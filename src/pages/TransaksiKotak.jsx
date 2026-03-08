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

const TransaksiKotak = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    jeniskotak: "",
    kolektor: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data transaksi kotak
  const [transaksiKotak] = useState([
    {
      id: 2459899,
      masterkotakbaru: "k20241285733-7, Berkah Jaya Conter, Jl. Kintelan",
      jeniskotak: "Kencleng",
      tanggalpembayaran: "2023-01-01",
      donasi: "500000",
      bukti: "https://example.com/bukti.jpg",
      sudahdivalidasi: "Belum",
      tanggalvalidasi: "2023-01-01",
      kecamatan: "Yogyakarta",
      wilayah: "Yogyakarta",
      kolektor: "Dwi Kurniawan",
    },
    {
      id: 2459900,
      masterkotakbaru: "k20241285733-7, Berkah Jaya Conter, Jl. Kintelan",
      jeniskotak: "Kotak Kecil",
      tanggalpembayaran: "2023-01-01",
      donasi: "500000",
      bukti: "https://example.com/bukti.jpg",
      sudahdivalidasi: "Belum",
      tanggalvalidasi: "2023-01-01",
      kecamatan: "Yogyakarta",
      wilayah: "Yogyakarta",
      kolektor: "Kamaludin",
    },
    {
      id: 2459901,
      masterkotakbaru: "k20241285733-7, Berkah Jaya Conter, Jl. Kintelan",
      jeniskotak: "Kotak Besar",
      tanggalpembayaran: "2023-01-01",
      donasi: "500000",
      bukti: "https://example.com/bukti.jpg",
      sudahdivalidasi: "Belum",
      tanggalvalidasi: "2023-01-01",
      kecamatan: "Yogyakarta",
      wilayah: "Yogyakarta",
      kolektor: "Asep Ramadhan",
    },
  ]);

  // Filter dan Search data
  const filteredData = transaksiKotak.filter((item) => {
    const matchSearch =
      searchTerm === "" ||
      item.masterkotakbaru.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.jeniskotak.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sudahdivalidasi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kecamatan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.wilayah.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kolektor.toLowerCase().includes(searchTerm.toLowerCase());

    const matchFilters =
      (filters.jeniskotak === "" || item.jeniskotak === filters.jeniskotak) &&
      (filters.kolektor === "" || item.kolektor === filters.kolektor);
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
      jeniskotak: "",
      kolektor: "",
    });
  };

  const downloadExcel = () => {
    alert("Download Excel: Data kotak akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    alert("Download Word: Data kotak akan diunduh dalam format Word");
  };

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Transaksi Kotak
          </h1>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Left side - Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-4 flex-1 ">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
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
                  <Filter size={20} /> Filter
                  <ChevronDown size={20} />
                </button>
              </div>

              {/* Right side - Download */}
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus size={20} /> Tambah Data
                </button>
                <button
                  onClick={downloadExcel}
                  className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors "
                >
                  <FileSpreadsheet size={20} /> Excel
                </button>
                <button
                  onClick={downloadWord}
                  className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <FileText size={20} /> Word
                </button>
              </div>
            </div>

            {/* Filter Panel */}
            {showFilter && (
              <div className="mt-6 p-4 border-t border-gray-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Jenis Kotak
                    </label>
                    <select
                      value={filters.jeniskotak}
                      onChange={(e) =>
                        handleFilterChange("jeniskotak", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Jenis Kotak</option>
                      <option value="Kencleng">Kencleng</option>
                      <option value="Kotak Besar">Kotak Besar</option>
                      <option value="Kotak Kecil">Kotak Kecil</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Kolektor
                    </label>
                    <select
                      value={filters.kolektor}
                      onChange={(e) =>
                        handleFilterChange("kolektor", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Kolektor</option>
                      <option value="Dwi Kurniawan">Dwi Kurniawan</option>
                      <option value="Kamaludin">Kamaludin</option>
                      <option value="Asep Ramadhan">Asep Ramadhan</option>
                    </select>
                  </div>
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
                    ID
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Jenis Kotak
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Tanggal Pembayaran
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Donasi
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Bukti
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Sudah Divalidasi
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Tanggal Validasi
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Kecamatan
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Wilayah
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Kolektor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((item) => (
                  <tr key={item.id}>
                    <td className="p-3 text-sm text-gray-900">{item.id}</td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.jeniskotak}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.tanggalpembayaran}
                    </td>
                    <td className="p-3 text-sm text-gray-900">{item.donasi}</td>
                    <td className="p-3 text-sm text-gray-900">{item.bukti}</td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.sudahdivalidasi}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.tanggalvalidasi}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.kecamatan}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.wilayah}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.kolektor}
                    </td>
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

          {/* Pagination */}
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
    </div>
  );
};

export default TransaksiKotak;
