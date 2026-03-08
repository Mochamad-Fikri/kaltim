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

const DataKotak = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    gerai: "",
    jeniskotak: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data donatur

  const [DataKotak] = useState([
    {
      id: 1,
      imagekotak: "https://example.com/kotak1.jpg",
      nokotak: "12345",
      kolektor: "Ahmad Wahyudi",
      pengembang: "Dana Bantuan",
      gerai: "Mojokerto",
      waktuambil: "2023-06-01",
      jeniskotak: "Kotak Kecil",
      namatempat: "Tempat A",
      alamatkotak: "Jl. Malioboro No. 123, Yogyakarta",
      urlkotak: "https://example.com/kotak1.jpg",
      latitude: "123.456",
      longitude: "789.012",
      tlpkotak: "08123456789",
      namapemilik: "Dr. Siti Aminah",
      hppemilik: "08123456789",
      idmasterkecamatan: "1",
      tglpasang: "2023-06-01",
      kecamatankotak: "Mojokerto",
      faxkotak: "08123456789",
      alamatpemilik: "Jl. Malioboro No. 123, Yogyakarta",
      tlppemilik: "08123456789",
      kelurahanpemilik: "Mojokerto",
      kecamatanpemilik: "Mojokerto",
      kotapemilik: "Mojokerto",
      kdpospemilik: "12345",
      emailpemilik: "ahmad@bmh.or.id",
      keterangan: "Kotak aktif",
      gambar: "https://example.com/kotak1.jpg",
      tglberhenti: "2023-06-01",
      ketberhenti: "Kotak tidak aktif",
    },
    {
      id: 2,
      imagekotak: "https://example.com/kotak1.jpg",
      nokotak: "12345",
      kolektor: "Sandi Agung",
      pengembang: "Dana Bantuan",
      gerai: "Surakarta",
      waktuambil: "2023-06-01",
      jeniskotak: "Kencleng",
      namatempat: "Tempat B",
      alamatkotak: "Jl. Malioboro No. 123, Yogyakarta",
      urlkotak: "https://example.com/kotak1.jpg",
      latitude: "123.456",
      longitude: "789.012",
      tlpkotak: "08123456789",
      namapemilik: "Dr. Siti Aminah",
      hppemilik: "08123456789",
      idmasterkecamatan: "1",
      tglpasang: "2023-06-01",
      kecamatankotak: "Mojokerto",
      faxkotak: "08123456789",
      alamatpemilik: "Jl. Malioboro No. 123, Yogyakarta",
      tlppemilik: "08123456789",
      kelurahanpemilik: "Mojokerto",
      kecamatanpemilik: "Mojokerto",
      kotapemilik: "Mojokerto",
      kdpospemilik: "12345",
      emailpemilik: "ahmad@bmh.or.id",
      keterangan: "Kotak aktif",
      gambar: "https://example.com/kotak1.jpg",
      tglberhenti: "2023-06-01",
      ketberhenti: "Kotak tidak aktif",
    },
    {
      id: 3,
      imagekotak: "https://example.com/kotak1.jpg",
      nokotak: "12345",
      kolektor: "Alexander Doe",
      pengembang: "Dana Bantuan",
      gerai: "Purwokerto",
      waktuambil: "2023-06-01",
      jeniskotak: "Kotak Kecil",
      namatempat: "Tempat C",
      alamatkotak: "Jl. Malioboro No. 123, Yogyakarta",
      urlkotak: "https://example.com/kotak1.jpg",
      latitude: "123.456",
      longitude: "789.012",
      tlpkotak: "08123456789",
      namapemilik: "Dr. Siti Aminah",
      hppemilik: "08123456789",
      idmasterkecamatan: "1",
      tglpasang: "2023-06-01",
      kecamatankotak: "Mojokerto",
      faxkotak: "08123456789",
      alamatpemilik: "Jl. Malioboro No. 123, Yogyakarta",
      tlppemilik: "08123456789",
      kelurahanpemilik: "Purwokerto",
      kecamatanpemilik: "Purwokerto",
      kotapemilik: "Purwokerto",
      kdpospemilik: "12345",
      emailpemilik: "ahmad@bmh.or.id",
      keterangan: "Kotak aktif",
      gambar: "https://example.com/kotak1.jpg",
      tglberhenti: "2023-06-01",
      ketberhenti: "Kotak tidak aktif",
    },
  ]);

  // Filter dan search data
  const filteredData = DataKotak.filter((item) => {
    const matchSearch =
      searchTerm === "" ||
      item.nokotak.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kolektor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.pengembang.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.gerai.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.jeniskotak.toLowerCase().includes(searchTerm.toLowerCase());

    const matchFilters =
      (filters.gerai === "" || item.gerai === filters.gerai) &&
      (filters.jeniskotak === "" || item.jeniskotak === filters.jeniskotak);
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
      gerai: "",
      jeniskotak: "",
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
            Master Kotak
          </h1>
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
                    placeholder="Cari data kotak..."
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
                  <ChevronDown size={16} />
                </button>
              </div>

              {/* Right side - Download and Add */}
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus size={20} />
                  Tambah Data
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
                      <option value="Yogyakarta">Yogyakarta</option>
                      <option value="Mojokerto"> Mojokerto</option>
                      <option value="Surakarta"> Surakarta</option>
                      <option value="Kulon Progo"> Kulon Progo</option>
                      <option value="Gunungkidul"> Gunungkidul</option>
                    </select>
                  </div>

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
                      <option value="Kotak Kecil">Kotak Kecil</option>
                      <option value="Kotak Besar">Kotak Besar</option>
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
                    Image Kotak
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    No Kotak
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Kolektor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Pengembang
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Gerai
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Waktu Ambil
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Jenis Kotak
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Nama Tempat
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Alamat Kotak
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Url Kotak
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Latitude
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Longitude
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Tlp Kotak
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Nama Pemilik
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Hp Pemilik
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    ID Master Kecamatan
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Tgl Pasang
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Kecamatan Kotak
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Fax Kotak
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Alamat Pemilik
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Tlp Pemilik
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Kelurahan Pemilik
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Kecamatan Pemilik
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Kota Pemilik
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    KdPos pemilik
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Email Pemilik
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Keterangan
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Gambar
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Tgl Berhenti
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    Ket Berhenti
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="p-3 text-sm text-gray-900">{item.id}</td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.imagekotak}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.nokotak}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.kolektor}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.pengembang}
                    </td>
                    <td className="p-3 text-sm text-gray-900">{item.gerai}</td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.waktuambil}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.jeniskotak}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.namatempat}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.alamatkotak}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.urlkotak}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.latitude}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.longitude}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.tlpkotak}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.namapemilik}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.hppemilik}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.idmasterkecamatan}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.tglpasang}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.kecamatankotak}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.faxkotak}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.alamatpemilik}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.tlppemilik}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.kelurahanpemilik}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.kecamatanpemilik}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.kotapemilik}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.kdpospemilik}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.emailpemilik}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.keterangan}
                    </td>
                    <td className="p-3 text-sm text-gray-900">{item.gambar}</td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.tglberhenti}
                    </td>
                    <td className="p-3 text-sm text-gray-900">
                      {item.ketberhenti}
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

export default DataKotak;
