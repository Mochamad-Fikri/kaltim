import React, { useState } from "react";
import { Search, FileText, FileSpreadsheet, X, Plus } from "lucide-react";

const MasterPendidikan = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const getCurrentDate = () => {
    return new Date().toISOString(); // format: "2025-08-28T09:00:00.000Z"
  };

  // Mock data dengan tanggal otomatis
  const [petugasData, setPetugasData] = useState([
    {
      id: 1,
      pendidikan: "S1",
      tanggaldibuat: getCurrentDate(),
      tanggaldiedit: getCurrentDate(),
    },
    {
      id: 2,
      pendidikan: "SMA",
      tanggaldibuat: getCurrentDate(),
      tanggaldiedit: getCurrentDate(),
    },
  ]);

  const tambahPendidikan = (pendidikanBaru) => {
    const newData = {
      id: petugasData.length + 1,
      pendidikan: pendidikanBaru,
      tanggaldibuat: getCurrentDate(),
      tanggaldiedit: getCurrentDate(),
    };
    setPetugasData([...petugasData, newData]);
  };

  // Filter dan search data
  const filteredData = petugasData.filter((jenis) => {
    const matchSearch =
      jenis.pendidikan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      jenis.tanggaldibuat.toLowerCase().includes(searchTerm.toLowerCase()) ||
      jenis.tanggaldiedit.toLowerCase().includes(searchTerm.toLowerCase());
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
    alert("Download Excel: Data petugas akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    alert("Download Word: Data petugas akan diunduh dalam format Word");
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Master Jenis Pendidikan
          </h1>
        </div>

        {/* Search dan Actions */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Cari jenis pendidikan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => tambahPendidikan("S1")}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-color"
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
                  Jenis Pendidikan
                </th>
                <th className="text-left p-4 font-semibold text-gray-900">
                  Tanggal Dibuat
                </th>
                <th className="text-left p-4 font-semibold text-gray-900">
                  Tanggal Diedit
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {displayedData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="ptext-left p-4 font-semibold text-gray-900">
                    {item.id}
                  </td>
                  <td className="text-left p-4 font-semibold text-gray-900">
                    {item.pendidikan}
                  </td>
                  <td className="text-left p-4 font-semibold text-gray-900">
                    {formatDate(item.tanggaldibuat)}
                  </td>
                  <td className="text-left p-4 font-semibold text-gray-900">
                    {formatDate(item.tanggaldiedit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Menampilkan {startIndex + 1} sampai{" "}
              {Math.min(startIndex + itemsPerPage, filteredData.length)} dari{" "}
              {filteredData.length} data
            </div>
            <div className="flex gap-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Sebelumnya
              </button>
              <span className="px-3 py-2 text-sm font-medium text-gray-700">
                Halaman {currentPage} dari {totalPages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MasterPendidikan;
