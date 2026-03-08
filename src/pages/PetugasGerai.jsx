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

const PetugasGerai = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    gerai: "",
    userLevel: "",
    aktif: "",
    bertugas: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data petugas
  const [petugasData] = useState([
    {
      id: 1,
      username: "ahmad123",
      namaPetugas: "Ahmad Wahyudi",
      gerai: "Gerai Yogyakarta",
      userLevel: "Admin",
      aktif: true,
      keterangan: "Petugas aktif",
      email: "ahmad@bmh.or.id",
      hp: "08123456789",
      bertugas: true,
    },
    {
      id: 2,
      username: "siti456",
      namaPetugas: "Siti Nurhaliza",
      gerai: "Gerai Bantul",
      userLevel: "Staff",
      aktif: true,
      keterangan: "Petugas baru",
      email: "siti@bmh.or.id",
      hp: "08234567890",
      bertugas: true,
    },
    {
      id: 3,
      username: "budi789",
      namaPetugas: "Budi Santoso",
      gerai: "Gerai Sleman",
      userLevel: "Kolektor",
      aktif: false,
      keterangan: "Sedang cuti",
      email: "budi@bmh.or.id",
      hp: "08345678901",
      bertugas: false,
    },
    {
      id: 4,
      username: "maya321",
      namaPetugas: "Maya Sari",
      gerai: "Gerai Kulon Progo",
      userLevel: "Staff",
      aktif: true,
      keterangan: "Petugas terbaik",
      email: "maya@bmh.or.id",
      hp: "08456789012",
      bertugas: true,
    },
    {
      id: 5,
      username: "rizki654",
      namaPetugas: "Rizki Pratama",
      gerai: "Gerai Gunungkidul",
      userLevel: "Admin",
      aktif: true,
      keterangan: "Koordinator wilayah",
      email: "rizki@bmh.or.id",
      hp: "08567890123",
      bertugas: true,
    },
  ]);

  // Filter dan search data
  const filteredData = petugasData.filter((petugas) => {
    const matchSearch =
      petugas.namaPetugas.toLowerCase().includes(searchTerm.toLowerCase()) ||
      petugas.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      petugas.gerai.toLowerCase().includes(searchTerm.toLowerCase()) ||
      petugas.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchFilter =
      (filters.gerai === "" || petugas.gerai.includes(filters.gerai)) &&
      (filters.userLevel === "" || petugas.userLevel === filters.userLevel) &&
      (filters.aktif === "" || petugas.aktif.toString() === filters.aktif) &&
      (filters.bertugas === "" ||
        petugas.bertugas.toString() === filters.bertugas);

    return matchSearch && matchFilter;
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ gerai: "", userLevel: "", aktif: "", bertugas: "" });
  };

  const downloadExcel = () => {
    // Mock download Excel
    alert("Download Excel: Data petugas akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    // Mock download Word
    alert("Download Word: Data petugas akan diunduh dalam format Word");
  };

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Petugas Gerai
          </h1>
          <p className="text-gray-600">Kelola Data Petugas Gerai BMH</p>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Left side - Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Cari petugas..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Filter Button */}
                <button
                  onClick={() => setShowFilter(!showFilter)}
                  className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Filter size={20} />
                  Filter
                  <ChevronDown size={16} />
                </button>
              </div>

              {/* Right side - Download and Add */}
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus size={20} />
                  Tambah Petugas
                </button>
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

            {/* Filter Panel */}
            {showFilter && (
              <div className="mt-6 p-4 border-t border-gray-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Gerai
                    </label>
                    <select
                      value={filters.gerai}
                      onChange={(e) =>
                        handleFilterChange("gerai", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Gerai</option>
                      <option value="Yogyakarta">Gerai Yogyakarta</option>
                      <option value="Bantul">Gerai Bantul</option>
                      <option value="Sleman">Gerai Sleman</option>
                      <option value="Kulon Progo">Gerai Kulon Progo</option>
                      <option value="Gunungkidul">Gerai Gunungkidul</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      User Level
                    </label>
                    <select
                      value={filters.userLevel}
                      onChange={(e) =>
                        handleFilterChange("userLevel", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Level</option>
                      <option value="Admin">Admin</option>
                      <option value="Staff">Staff</option>
                      <option value="Kolektor">Kolektor</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status Aktif
                    </label>
                    <select
                      value={filters.aktif}
                      onChange={(e) =>
                        handleFilterChange("aktif", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Status</option>
                      <option value="true">Aktif</option>
                      <option value="false">Tidak Aktif</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status Bertugas
                    </label>
                    <select
                      value={filters.bertugas}
                      onChange={(e) =>
                        handleFilterChange("bertugas", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Status</option>
                      <option value="true">Bertugas</option>
                      <option value="false">Tidak Bertugas</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    <X size={16} />
                    Clear Filters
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
                  <th className="text-left p-4 font-semibold text-gray-900">
                    ID
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Username
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Nama Petugas
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Gerai
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    User Level
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Aktif
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Keterangan
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Email
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    HP
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Bertugas
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((petugas) => (
                  <tr
                    key={petugas.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="p-4 text-gray-900">{petugas.id}</td>
                    <td className="p-4 text-gray-900 font-medium">
                      {petugas.username}
                    </td>
                    <td className="p-4 text-gray-900">{petugas.namaPetugas}</td>
                    <td className="p-4 text-gray-600">{petugas.gerai}</td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          petugas.userLevel === "Admin"
                            ? "bg-purple-100 text-purple-800"
                            : petugas.userLevel === "Staff"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {petugas.userLevel}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          petugas.aktif
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {petugas.aktif ? "Aktif" : "Tidak Aktif"}
                      </span>
                    </td>
                    <td
                      className="p-4 text-gray-600 max-w-32 truncate"
                      title={petugas.keterangan}
                    >
                      {petugas.keterangan}
                    </td>
                    <td className="p-4 text-gray-600">{petugas.email}</td>
                    <td className="p-4 text-gray-600">{petugas.hp}</td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          petugas.bertugas
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {petugas.bertugas ? "Bertugas" : "Tidak Bertugas"}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Lihat Detail"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={16} />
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

export default PetugasGerai;
