import React, { useState } from "react";
import {
  Search,
  FileText,
  FileSpreadsheet,
  Plus,
  Eye,
  Trash2,
  Edit,
  X,
} from "lucide-react";

const HariLibur = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data hari libur
  const [hariLibur] = useState([
    {
      id: 1,
      tanggal: "2023-08-28",
    },
    {
      id: 2,
      tanggal: "2023-05-29",
    },
  ]);

  //Filtered dan search data
  const filteredData = hariLibur.filter((item) => {
    const matchSearch = item.tanggal
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedData = filteredData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const tambahHariLibur = () => {
    // Mock tambah hari libur
    alert("Tambah Hari Libur: Hari libur baru berhasil ditambahkan");
  };
  const downloadExcel = () => {
    // Mock download Excel
    alert("Download Excel: Data hari libur akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    // Mock download Word
    alert("Download Word: Data hari libur akan diunduh dalam format Word");
  };

  const downloadPDF = () => {
    // Mock download PDF
    alert("Download PDF: Data hari libur akan diunduh dalam format PDF");
  };

  const downloadCSV = () => {
    // Mock download CSV
    alert("Download CSV: Data hari libur akan diunduh dalam format CSV");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Hari Libur</h1>
        </div>

        {/* Search dan Actions */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex flexcol sm:flex-row gap-4 flex-1 ">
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
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Right side - Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={tambahHariLibur}
                  className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  Tambah
                </button>

                <button
                  onClick={downloadExcel}
                  className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  Excel
                </button>

                <button
                  onClick={downloadWord}
                  className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  Word
                </button>

                <button
                  onClick={downloadCSV}
                  className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <FileSpreadsheet className="h-4 w-4" /> CSV
                </button>

                <button
                  onClick={downloadPDF}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2"
                >
                  <FileText className="h-4 w-4" /> PDF
                </button>
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    ID
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Tanggal
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Aksi
                  </th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-200">
                {displayedData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="text-left p-4 font-semibold text-gray-900">
                      {item.id}
                    </td>
                    <td className="text-left p-4 font-semibold text-gray-900">
                      {formatDate(item.tanggal)}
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

export default HariLibur;
