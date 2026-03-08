import React, { useState } from "react";

const SettingPeta = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data setting peta
  const [settingPeta] = useState([
    {
      ampb: "Ya",
      totaljarakkol: 500,
      id: 1,
    },
    {
      ampb: "Tidak",
      totaljarakkol: 300,
      id: 2,
    },
  ]);

  // Pagination logic
  const totalPages = Math.ceil(settingPeta.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = settingPeta.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Setting Peta
          </h1>
        </div>
      </div>
      {/* Content */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-900">
                  Apakah Memakai Peta Berbayar ?
                </th>
                <th className="text-left p-4 font-semibold text-gray-900">
                  Toleransi Jarak Kolektor (Meter)
                </th>
                <th className="text-left p-4 font-semibold text-gray-900">
                  ID
                </th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="text-left p-4 font-semibold text-gray-900">
                    {item.ampb}
                  </td>
                  <td className="text-left p-4 font-semibold text-gray-900">
                    {item.totaljarakkol}
                  </td>
                  <td className="text-left p-4 font-semibold text-gray-900">
                    {item.id}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-3 py-2 text-sm font-medium rounded-md ${
                currentPage === page
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default SettingPeta;
