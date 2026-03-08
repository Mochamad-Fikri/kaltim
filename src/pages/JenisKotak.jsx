import React, { useState } from "react";
import { Search, FileText, FileSpreadsheet, X } from "lucide-react";

const JenisKotak = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data jenis kotak
  const [jenisKotak] = useState([
    { id: 1, jenisKotak: "Kencleng" },
    { id: 2, jenisKotak: "Kotak Besar" },
    { id: 3, jenisKotak: "Kotak Sedang" },
    { id: 4, jenisKotak: "Kotak Kecil" },
    { id: 5, jenisKotak: "Kotak Kecil" },
    { id: 6, jenisKotak: "Kotak Kecil" },
    { id: 7, jenisKotak: "Kotak Kecil" },
    { id: 8, jenisKotak: "Kotak Kecil" },
    { id: 9, jenisKotak: "Kotak Kecil" },
    { id: 10, jenisKotak: "Kotak Kecil" },
    { id: 11, jenisKotak: "Kotak Kecil" },
  ]);

  // Filter dan search data
  const filteredData = jenisKotak.filter((item) => {
    const matchSearch = item.jenisKotak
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

  const downloadExcel = () => {
    alert("Download Excel: Data jenis kotak akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    alert("Download Word: Data jenis kotak akan diunduh dalam format Word");
  };

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Jenis Kotak</h1>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="p-6">
            <div className="flex flexc-col lg-flex-row gap-4 flex-1">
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
                    placeholder="Cari jenis kotak..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Right side - Download */}
              <div className="flex gap-3">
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
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl border-gray-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    ID
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Jenis Kotak
                  </th>
                </tr>
              </thead>
              <tbody>
                {displayedData.map((item) => (
                  <tr key={item.id}>
                    <td className="p-4 border-b border-gray-200">{item.id}</td>
                    <td className="p-4 border-b border-gray-200">
                      {item.jenisKotak}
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
                Menampilkan {startIndex + 1} - {""}
                {Math.min(
                  startIndex + itemsPerPage,
                  filteredData.length
                )} dari {filteredData.length} data
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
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
                  className="px-3 py-2 border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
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

export default JenisKotak;
