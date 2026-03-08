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

const DataDonatur = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    jenisDana: "",
    status: "",
    jenisKelamin: "",
    wilayah: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data donatur
  const [donaturData] = useState([
    {
      id: 1,
      kolektor: "Ahmad Wahyudi",
      pengembang: "Dana Bantuan",
      jenisDana: "Zakat",
      masterkontrol: "Kontrol A",
      keterangan: "Donatur aktif",
      wilayah: "Yogyakarta",
      namaDonatur: "Dr. Siti Aminah",
      alamatrumah: "Jl. Malioboro No. 123, Yogyakarta",
      handphone: "08123456789",
      donasiawal: "500000",
      donasi: "500000",
      jeniskelamin: "Perempuan",
      tanggalmasuk: "2022-01-15",
      tanggalkeluar: "",
      namakantor: "RS Sardjito",
      alamatkantor: "Jl. Kesehatan No. 1, Yogyakarta",
      caraambil: "Transfer Bank",
      ambildi: "2022-03-01",
      tanggalambil: "2022-04-01",
      waktuambil: "08:00",
      email: "siti.aminah@example.com",
      kecamatankantor: "Depok",
      kecamatanrumah: "Jetis",
      kelurahanrumah: "Cokrodiningratan",
      kotarumah: "Yogyakarta",
      kodeposrumah: "55233",
      teleponrumah: "0274-123456",
      pekerjaan: "Dokter",
      kelurahankantor: "Caturtunggal",
      kotakantor: "Sleman",
      teleponkantor: "0274-587333",
      fax: "0274-587334",
      kodeposkantor: "55281",
      donasi3: "500000",
      tanggalrevisi: "2022-05-01",
      kethenti: "",
      pendidikan: "S2",
      status: "Aktif",
      tmtlahir: "Yogyakarta",
      tgllahir: "1985-03-12",
      jabatan: "Dokter Spesialis",
    },
    {
      id: 2,
      kolektor: "Budi Santoso",
      pengembang: "Dana Sosial",
      jenisDana: "Infaq",
      masterkontrol: "Kontrol B",
      keterangan: "Donatur baru",
      wilayah: "Bantul",
      namaDonatur: "Ir. Bambang Wijaya",
      alamatrumah: "Jl. Parangtritis Km. 5, Bantul",
      handphone: "08234567890",
      donasiawal: "300000",
      donasi: "300000",
      jeniskelamin: "Laki-laki",
      tanggalmasuk: "2022-02-20",
      tanggalkeluar: "",
      namakantor: "PT. Konstruksi Jaya",
      alamatkantor: "Jl. Industri No. 45, Bantul",
      caraambil: "Jemput ke Rumah",
      ambildi: "2022-04-15",
      tanggalambil: "2022-05-15",
      waktuambil: "14:00",
      email: "bambang.wijaya@example.com",
      kecamatankantor: "Sewon",
      kecamatanrumah: "Sewon",
      kelurahanrumah: "Panggungharjo",
      kotarumah: "Bantul",
      kodeposrumah: "55188",
      teleponrumah: "0274-367890",
      pekerjaan: "Insinyur",
      kelurahankantor: "Sewon",
      kotakantor: "Bantul",
      teleponkantor: "0274-367891",
      fax: "0274-367892",
      kodeposkantor: "55188",
      donasi3: "300000",
      tanggalrevisi: "2022-06-01",
      kethenti: "",
      pendidikan: "S1",
      status: "Aktif",
      tmtlahir: "Bantul",
      tgllahir: "1978-07-22",
      jabatan: "Site Manager",
    },
    {
      id: 3,
      kolektor: "Maya Sari",
      pengembang: "Dana Pendidikan",
      jenisDana: "Sedekah",
      masterkontrol: "Kontrol C",
      keterangan: "Donatur setia",
      wilayah: "Sleman",
      namaDonatur: "Prof. Ahmad Hidayat",
      alamatrumah: "Jl. Kaliurang Km. 10, Sleman",
      handphone: "08345678901",
      donasiawal: "1000000",
      donasi: "1000000",
      jeniskelamin: "Laki-laki",
      tanggalmasuk: "2021-08-10",
      tanggalkeluar: "",
      namakantor: "Universitas Gadjah Mada",
      alamatkantor: "Bulaksumur, Yogyakarta",
      caraambil: "Transfer Bank",
      ambildi: "2022-01-10",
      tanggalambil: "2022-02-10",
      waktuambil: "10:00",
      email: "ahmad.hidayat@ugm.ac.id",
      kecamatankantor: "Depok",
      kecamatanrumah: "Ngaglik",
      kelurahanrumah: "Sinduharjo",
      kotarumah: "Sleman",
      kodeposrumah: "55284",
      teleponrumah: "0274-896123",
      pekerjaan: "Dosen",
      kelurahankantor: "Caturtunggal",
      kotakantor: "Sleman",
      teleponkantor: "0274-588688",
      fax: "0274-588689",
      kodeposkantor: "55281",
      donasi3: "1000000",
      tanggalrevisi: "2022-07-01",
      kethenti: "",
      pendidikan: "S3",
      status: "Aktif",
      tmtlahir: "Solo",
      tgllahir: "1970-11-05",
      jabatan: "Profesor",
    },
    {
      id: 4,
      kolektor: "Rizki Pratama",
      pengembang: "Dana Kesehatan",
      jenisDana: "Wakaf",
      masterkontrol: "Kontrol D",
      keterangan: "Donatur VIP",
      wilayah: "Kulon Progo",
      namaDonatur: "Hj. Fatimah Zahra",
      alamatrumah: "Jl. Wates Km. 15, Kulon Progo",
      handphone: "08456789012",
      donasiawal: "2000000",
      donasi: "2000000",
      jeniskelamin: "Perempuan",
      tanggalmasuk: "2020-12-25",
      tanggalkeluar: "",
      namakantor: "Yayasan Peduli Sesama",
      alamatkantor: "Jl. Sosial No. 12, Kulon Progo",
      caraambil: "Jemput ke Kantor",
      ambildi: "2022-06-25",
      tanggalambil: "2022-07-25",
      waktuambil: "09:00",
      email: "fatimah.zahra@example.com",
      kecamatankantor: "Wates",
      kecamatanrumah: "Wates",
      kelurahanrumah: "Wates",
      kotarumah: "Kulon Progo",
      kodeposrumah: "55651",
      teleponrumah: "0274-773456",
      pekerjaan: "Pengusaha",
      kelurahankantor: "Wates",
      kotakantor: "Kulon Progo",
      teleponkantor: "0274-773457",
      fax: "0274-773458",
      kodeposkantor: "55651",
      donasi3: "2000000",
      tanggalrevisi: "2022-08-01",
      kethenti: "",
      pendidikan: "S1",
      status: "Aktif",
      tmtlahir: "Kulon Progo",
      tgllahir: "1975-04-18",
      jabatan: "Direktur",
    },
    {
      id: 5,
      kolektor: "Siti Nurhaliza",
      pengembang: "Dana Bencana",
      jenisDana: "Zakat",
      masterkontrol: "Kontrol E",
      keterangan: "Donatur alumni",
      wilayah: "Gunungkidul",
      namaDonatur: "Drs. Wahyu Nugroho",
      alamatrumah: "Jl. Baron Km. 20, Gunungkidul",
      handphone: "08567890123",
      donasiawal: "750000",
      donasi: "750000",
      jeniskelamin: "Laki-laki",
      tanggalmasuk: "2021-06-30",
      tanggalkeluar: "2022-12-31",
      namakantor: "SMAN 1 Wonosari",
      alamatkantor: "Jl. Brigjen Katamso, Wonosari",
      caraambil: "Transfer Bank",
      ambildi: "2022-05-30",
      tanggalambil: "2022-06-30",
      waktuambil: "13:00",
      email: "wahyu.nugroho@example.com",
      kecamatankantor: "Wonosari",
      kecamatanrumah: "Tanjungsari",
      kelurahanrumah: "Kemadang",
      kotarumah: "Gunungkidul",
      kodeposrumah: "55872",
      teleponrumah: "0274-391234",
      pekerjaan: "Guru",
      kelurahankantor: "Wonosari",
      kotakantor: "Gunungkidul",
      teleponkantor: "0274-391235",
      fax: "0274-391236",
      kodeposkantor: "55813",
      donasi3: "750000",
      tanggalrevisi: "2022-09-01",
      kethenti: "Pensiun",
      pendidikan: "S1",
      status: "Tidak Aktif",
      tmtlahir: "Gunungkidul",
      tgllahir: "1965-09-12",
      jabatan: "Kepala Sekolah",
    },
  ]);

  // Filter dan search data
  const filteredData = donaturData.filter((donatur) => {
    const matchSearch =
      donatur.namaDonatur.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donatur.kolektor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donatur.wilayah.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donatur.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donatur.handphone.includes(searchTerm);

    const matchFilter =
      (filters.jenisDana === "" || donatur.jenisDana === filters.jenisDana) &&
      (filters.status === "" || donatur.status === filters.status) &&
      (filters.jenisKelamin === "" ||
        donatur.jeniskelamin === filters.jenisKelamin) &&
      (filters.wilayah === "" || donatur.wilayah.includes(filters.wilayah));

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
    setFilters({ jenisDana: "", status: "", jenisKelamin: "", wilayah: "" });
  };

  const downloadExcel = () => {
    // Mock download Excel
    alert("Download Excel: Data donatur akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    // Mock download Word
    alert("Download Word: Data donatur akan diunduh dalam format Word");
  };

  const formatRupiah = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Data Donatur
          </h1>
          <p className="text-gray-600">Kelola Data Donatur BMH</p>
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
                    placeholder="Cari donatur..."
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
                  Tambah Donatur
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
                      Jenis Dana
                    </label>
                    <select
                      value={filters.jenisDana}
                      onChange={(e) =>
                        handleFilterChange("jenisDana", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Jenis</option>
                      <option value="Zakat">Zakat</option>
                      <option value="Infaq">Infaq</option>
                      <option value="Sedekah">Sedekah</option>
                      <option value="Wakaf">Wakaf</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      value={filters.status}
                      onChange={(e) =>
                        handleFilterChange("status", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Status</option>
                      <option value="Aktif">Aktif</option>
                      <option value="Tidak Aktif">Tidak Aktif</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Jenis Kelamin
                    </label>
                    <select
                      value={filters.jenisKelamin}
                      onChange={(e) =>
                        handleFilterChange("jenisKelamin", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua</option>
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Wilayah
                    </label>
                    <select
                      value={filters.wilayah}
                      onChange={(e) =>
                        handleFilterChange("wilayah", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Semua Wilayah</option>
                      <option value="Yogyakarta">Yogyakarta</option>
                      <option value="Bantul">Bantul</option>
                      <option value="Sleman">Sleman</option>
                      <option value="Kulon Progo">Kulon Progo</option>
                      <option value="Gunungkidul">Gunungkidul</option>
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
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-12">
                    ID
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-32">
                    Kolektor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-32">
                    Pengembang
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Jenis Dana
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Master Kontrol
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-32">
                    Keterangan
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Wilayah
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-40">
                    Nama Donatur
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-48">
                    Alamat Rumah
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-32">
                    Handphone
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Donasi Awal
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Donasi
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Jenis Kelamin
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Tanggal Masuk
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Tanggal Keluar
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-32">
                    Nama Kantor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-48">
                    Alamat Kantor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Cara Ambil
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Ambil Di
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Tanggal Ambil
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-20">
                    Waktu Ambil
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-40">
                    Email
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Kecamatan Kantor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Kecamatan Rumah
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Kelurahan Rumah
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Kota Rumah
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-20">
                    Kode Pos Rumah
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-32">
                    Telepon Rumah
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Pekerjaan
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Kelurahan Kantor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Kota Kantor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-32">
                    Telepon Kantor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-32">
                    Fax
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-20">
                    Kode Pos Kantor
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Donasi 3
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Tanggal Revisi
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Keterangan Henti
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Pendidikan
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-20">
                    Status
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Tempat Lahir
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Tanggal Lahir
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-32">
                    Jabatan
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 min-w-24">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((donatur) => (
                  <tr
                    key={donatur.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="p-3 text-gray-900 text-sm">{donatur.id}</td>
                    <td className="p-3 text-gray-900 text-sm">
                      {donatur.kolektor}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.pengembang}
                    </td>
                    <td className="p-3 text-sm">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          donatur.jenisDana === "Zakat"
                            ? "bg-green-100 text-green-800"
                            : donatur.jenisDana === "Infaq"
                            ? "bg-blue-100 text-blue-800"
                            : donatur.jenisDana === "Sedekah"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {donatur.jenisDana}
                      </span>
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.masterkontrol}
                    </td>
                    <td
                      className="p-3 text-gray-600 text-sm max-w-32 truncate"
                      title={donatur.keterangan}
                    >
                      {donatur.keterangan}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.wilayah}
                    </td>
                    <td className="p-3 text-gray-900 font-medium text-sm">
                      {donatur.namaDonatur}
                    </td>
                    <td
                      className="p-3 text-gray-600 text-sm max-w-48 truncate"
                      title={donatur.alamatrumah}
                    >
                      {donatur.alamatrumah}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.handphone}
                    </td>
                    <td className="p-3 text-gray-900 text-sm font-medium">
                      {formatRupiah(parseInt(donatur.donasiawal))}
                    </td>
                    <td className="p-3 text-gray-900 text-sm font-medium">
                      {formatRupiah(parseInt(donatur.donasi))}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.jeniskelamin}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.tanggalmasuk}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.tanggalkeluar || "-"}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.namakantor}
                    </td>
                    <td
                      className="p-3 text-gray-600 text-sm max-w-48 truncate"
                      title={donatur.alamatkantor}
                    >
                      {donatur.alamatkantor}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.caraambil}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.ambildi}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.tanggalambil}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.waktuambil}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.email}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.kecamatankantor}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.kecamatanrumah}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.kelurahanrumah}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.kotarumah}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.kodeposrumah}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.teleponrumah}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.pekerjaan}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.kelurahankantor}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.kotakantor}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.teleponkantor}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">{donatur.fax}</td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.kodeposkantor}
                    </td>
                    <td className="p-3 text-gray-900 text-sm font-medium">
                      {formatRupiah(parseInt(donatur.donasi3))}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.tanggalrevisi}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.kethenti || "-"}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.pendidikan}
                    </td>
                    <td className="p-3 text-sm">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          donatur.status === "Aktif"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {donatur.status}
                      </span>
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.tmtlahir}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.tgllahir}
                    </td>
                    <td className="p-3 text-gray-600 text-sm">
                      {donatur.jabatan}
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

export default DataDonatur;
