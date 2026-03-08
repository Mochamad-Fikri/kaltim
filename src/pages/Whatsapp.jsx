"use client";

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
import { Plus } from "lucide-react";

const Whatsapp = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    gerai: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data cetak label
  const [Whatsapp] = useState([
    {
      id: 1,
      tanggal: "2023-06-01",
      kodekolektor: "12345",
      nomor: "12345",
      apakahdipending: "Tidak",
      gerai: "Mojokerto",
    },
    {
      id: 2,
      tanggal: "2023-04-07",
      kodekolektor: "12345",
      nomor: "12345",
      apakahdipending: "Tidak",
      gerai: "Yogyakarta",
    },
    {
      id: 3,
      tanggal: "2023-02-05",
      kodekolektor: "12345",
      nomor: "12345",
      apakahdipending: "Iya",
      gerai: "Purwokerto",
    },
    {
      id: 4,
      tanggal: "2023-06-01",
      kodekolektor: "12345",
      nomor: "12345",
      apakahdipending: "Tidak",
      gerai: "Mojokerto",
    },
  ]);

  // Filter dan search data
  const filteredData = Whatsapp.filter((item) => {
    const matchSearch =
      searchTerm === "" ||
      item.gerai.toLowerCase().includes(searchTerm.toLowerCase());

    const matchFilter = filters.gerai === "" || item.gerai === filters.gerai;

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
    setFilters({
      gerai: "",
    });
  };

  const downloadExcel = () => {
    alert("Download Excel: Data kotak akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    alert("Download Word: Data kotak akan diunduh dalam format Word");
  };

  return (
    <div className="p-3">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Whatsapp</h1>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Left side - Search */}
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari Gerai..."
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
                className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <DocumentChartBarIcon className="w-5 h-5" /> Excel
              </button>
              <button
                onClick={downloadWord}
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <DocumentTextIcon className="w-5 h-5" /> Word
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
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Semua Gerai</option>
                    <option value="Purwokerto">Purwokerto</option>
                    <option value="Mojokerto">Mojokerto</option>
                    <option value="Surabaya">Surabaya</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  <XMarkIcon className="w-5 h-5" /> Clear Filters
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
                  Tanggal
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Kode Kolektor
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Nomor
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Apakah Di Pending?
                </th>
                <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                  Gerai
                </th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((item) => (
                <tr key={item.id}>
                  <td className="p-3 text-sm text-gray-900">{item.id}</td>
                  <td className="p-3 text-sm text-gray-900">{item.tanggal}</td>
                  <td className="p-3 text-sm text-gray-900">
                    {item.kodekolektor}
                  </td>
                  <td className="p-3 text-sm text-gray-900">{item.nomor}</td>
                  <td className="p-3 text-sm text-gray-900">
                    {item.apakahdipending}
                  </td>
                  <td className="p-3 text-sm text-gray-900">{item.gerai}</td>

                  <td className="p-3">
                    <div className="flex gap-1">
                      <button
                        className="p-1.5 text-blue-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Lihat"
                      >
                        <EyeIcon className="w-5 h-5" />
                      </button>

                      <button
                        className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <PencilSquareIcon className="w-5 h-5" />
                      </button>
                      <button
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <TrashIcon className="w-5 h-5" />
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
  );
};

export default Whatsapp;
