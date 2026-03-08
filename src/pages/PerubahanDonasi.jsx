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

const PerubahanDonasi = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    donatur: "",
    gerai: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  //Mock perubahan donasi data
  const [perubahanDonasi] = useState([
    {
      id: 1,
      donatur: "Donatur A",
      donasisebelumnya: "200.000",
      donasikini: "250.000",
      tanggalentri: "2023-06-01",
      gerai: "Mojokerto",
    },
    {
      id: 2,
      donatur: "Donatur B",
      donasisebelumnya: "300.000",
      donasikini: "350.000",
      tanggalentri: "2023-06-02",
      gerai: "Purwokerto",
    },
    {
      id: 3,
      donatur: "Donatur C",
      donasisebelumnya: "400.000",
      donasikini: "450.000",
      tanggalentri: "2023-06-03",
      gerai: "Mojokerto",
    },
    {
      id: 4,
      donatur: "Donatur D",
      donasisebelumnya: "500.000",
      donasikini: "550.000",
      tanggalentri: "2023-06-04",
      gerai: "Surakarta",
    },
    {
      id: 5,
      donatur: "Donatur E",
      donasisebelumnya: "600.000",
      donasikini: "650.000",
      tanggalentri: "2023-06-05",
      gerai: "Mojokerto",
    },
  ]);

  //Filter dan search data
  const filteredData = perubahanDonasi.filter((jenis) => {
    const matchSearch =
      jenis.donatur.toLowerCase().includes(searchTerm.toLowerCase()) ||
      jenis.gerai.toLowerCase().includes(searchTerm.toLowerCase());

    const matchFilter =
      (filters.donatur === "" || jenis.donatur === filters.donatur) &&
      (filters.gerai === "" || jenis.gerai === filters.gerai);

    return matchSearch && matchFilter;
  });

  //Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterCHange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      donatur: "",
      gerai: "",
    });
  };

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

  // Get unique donatur and gerai
  const uniqueDonatur = [
    ...new Set(perubahanDonasi.map((item) => item.donatur)),
  ];
  const uniqueGerai = [...new Set(perubahanDonasi.map((item) => item.gerai))];

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Perubahan Donasi
          </h1>
          <p>Input Data Perubahan Donasi</p>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            {/* Left side - Search and Filter */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Cari donasi...."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={() => setShowFilter(!showFilter)}
                  className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Filter size={20} />
                  Filter
                  <ChevronDown size={20} />
                </button>
              </div>
              {/* Right side - Download */}
              <div className="flex gap-4">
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
                  <FileText size={20} /> Word
                </button>
              </div>
            </div>

            {/* Filter Panel */}

            {showFilter && (
              <div className="mt-6 p-4 border-t border-gray-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg-grid-cols gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Donatur
                    </label>
                    <select
                      value={filters.donatur}
                      onChange={(e) =>
                        handleFilterCHange("donatur", e.target.value)
                      }
                      className="w-full p-2 border border-gray-200 rounded-lg focus-ring-blue-500 focus-border-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Donatur</option>
                      {uniqueDonatur.map((donatur) => (
                        <option key={donatur} value={donatur}>
                          {donatur}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Gerai
                    </label>
                    <select
                      value={filters.gerai}
                      onChange={(e) =>
                        handleFilterCHange("gerai", e.target.value)
                      }
                      className="w-full p-2 border border-gray-200 rounded-lg focus-ring-blue-500 focus-border-blue-500 focus:outline-none"
                    >
                      <option value={""}>Semua Gerai</option>
                      {uniqueGerai.map((gerai) => (
                        <option key={gerai} value={gerai}>
                          {gerai}
                        </option>
                      ))}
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
                    Donatur
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Donasi Sebelumnya
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Donasi Kini
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Tanggal Entri
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Gerai
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentData.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="p-8 text-center text-gray-500">
                      Tidak ada data yang diemukan
                    </td>
                  </tr>
                ) : (
                  currentData.map((donatur) => (
                    <tr
                      key={donatur.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="p-4 text-gray-900">{donatur.id}</td>
                      <td className="p-4 text-gray-900 ">{donatur.donatur}</td>
                      <td className="p-4 text-gray-900">
                        {donatur.donasisebelumnya}
                      </td>
                      <td className="p-4 text-gray-900">
                        {donatur.donasikini}
                      </td>
                      <td className="p-4 text-gray-900">
                        {donatur.tanggalentri}
                      </td>
                      <td className="p-4 text-gray-900">{donatur.gerai}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredData.length > 0 && (
            <div className="p-6 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Menampilkan {startIndex + 1} -{" "}
                  {Math.min(startIndex + itemsPerPage, filteredData.length)}{" "}
                  dari {filteredData.length} data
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
          )}
        </div>
      </div>
    </div>
  );
};

export default PerubahanDonasi;
