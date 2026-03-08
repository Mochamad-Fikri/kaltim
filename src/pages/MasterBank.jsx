import React, { useState } from "react";
import {
  Search,
  Filter,
  FileText,
  FileSpreadsheet,
  Eye,
  Edit,
  Trash2,
  ChevronDown,
  X,
} from "lucide-react";

const MasterBank = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    gerai: "",
    bank: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data bank dengan data yang lebih lengkap
  const [jenisBank] = useState([
    {
      id: 1,
      gerai: "Bangkalan",
      bank: "BRI",
      noRekening: "001-234-567-890",
    },
    {
      id: 2,
      gerai: "Banyuwangi",
      bank: "BNI",
      noRekening: "002-345-678-901",
    },
    {
      id: 3,
      gerai: "Banyuwangi",
      bank: "BCA",
      noRekening: "003-456-789-012",
    },
    {
      id: 4,
      gerai: "Banyuwangi",
      bank: "BSI",
      noRekening: "004-567-890-123",
    },
    {
      id: 5,
      gerai: "Banyuwangi",
      bank: "Mandiri",
      noRekening: "005-678-901-234",
    },
    {
      id: 6,
      gerai: "Bangkalan",
      bank: "BCA",
      noRekening: "006-789-012-345",
    },
    {
      id: 7,
      gerai: "Surabaya",
      bank: "BRI",
      noRekening: "007-890-123-456",
    },
    {
      id: 8,
      gerai: "Surabaya",
      bank: "Mandiri",
      noRekening: "008-901-234-567",
    },
    {
      id: 9,
      gerai: "Malang",
      bank: "BNI",
      noRekening: "009-012-345-678",
    },
    {
      id: 10,
      gerai: "Malang",
      bank: "BSI",
      noRekening: "010-123-456-789",
    },
    {
      id: 11,
      gerai: "Kediri",
      bank: "BCA",
      noRekening: "011-234-567-890",
    },
    {
      id: 12,
      gerai: "Kediri",
      bank: "BRI",
      noRekening: "012-345-678-901",
    },
  ]);

  // Filter dan search data
  const filteredData = jenisBank.filter((jenis) => {
    const matchSearch =
      jenis.gerai.toLowerCase().includes(searchTerm.toLowerCase()) ||
      jenis.bank.toLowerCase().includes(searchTerm.toLowerCase()) ||
      jenis.noRekening.toLowerCase().includes(searchTerm.toLowerCase());

    const matchFilter =
      (filters.gerai === "" || jenis.gerai === filters.gerai) &&
      (filters.bank === "" || jenis.bank === filters.bank);

    return matchSearch && matchFilter;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      gerai: "",
      bank: "",
    });
  };

  const downloadExcel = () => {
    alert("Download Excel: Data bank akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    alert("Download Word: Data bank akan diunduh dalam format Word");
  };

  // Get unique values for filter options
  const uniqueGerai = [...new Set(jenisBank.map((item) => item.gerai))];
  const uniqueBank = [...new Set(jenisBank.map((item) => item.bank))];

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Master Bank</h1>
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
                    placeholder="Cari jenis bank...."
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
                  <ChevronDown size={16} />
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
                  <FileText size={20} />
                  Word
                </button>
              </div>
            </div>

            {/* Filter Panel */}
            {showFilter && (
              <div className="mt-6 p-4 border-t border-gray-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Gerai
                    </label>
                    <select
                      value={filters.gerai}
                      onChange={(e) =>
                        handleFilterChange("gerai", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="">Semua Gerai</option>
                      {uniqueGerai.map((gerai) => (
                        <option key={gerai} value={gerai}>
                          {gerai}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bank
                    </label>
                    <select
                      value={filters.bank}
                      onChange={(e) =>
                        handleFilterChange("bank", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="">Semua Bank</option>
                      {uniqueBank.map((bank) => (
                        <option key={bank} value={bank}>
                          {bank}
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
                    Gerai
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Bank
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    No Rekening
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentData.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="p-8 text-center text-gray-500">
                      Tidak ada data yang ditemukan
                    </td>
                  </tr>
                ) : (
                  currentData.map((bank) => (
                    <tr
                      key={bank.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="p-4 text-gray-900">{bank.id}</td>
                      <td className="p-4 text-gray-900 font-medium">
                        {bank.gerai}
                      </td>
                      <td className="p-4 text-gray-600">{bank.bank}</td>
                      <td className="p-4 text-gray-900">{bank.noRekening}</td>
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

export default MasterBank;
