import React from "react";

const DonaturBaru = () => {
  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Donatur Baru
          </h1>
          <p className="text-gray-600">Input Data Donatur</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Column 1 */}
              <div className="flex flex-col gap-4">
                {/* ID */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    ID
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Kolektor */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kolektor
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Pengembang */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Pengembang
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Jenis Dana */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Jenis Dana
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Master Kontrol */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Master Kontrol
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Keterangan */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Keterangan
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Gerai */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Gerai
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Nama Donatur */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Nama Donatur
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Alamat Rumah */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Alamat Rumah
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Handphone */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Handphone
                  </label>
                  <input
                    type="text  "
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Donasi Awal */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Donasi Awal
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Donasi */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Donasi
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Jenis Kelamin */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Jenis Kelamin
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                {/* Tanggal Masuk */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tanggal Masuk
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Tanggal Keluar */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tanggal Keluar
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Nama Kantor */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Nama Kantor
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Alamat Kantor */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Alamat Kantor
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Cara Ambil */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Cara Ambil
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Ambil Di */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Ambil Di
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Tanggal Ambil */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tanggal Ambil
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Waktu Ambil */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Waktu Ambil
                  </label>
                  <input
                    type="time"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-4">
                {/* Email */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Email
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Kecamatan Kantor */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kecamatan Kantor
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Kecamatan Rumah */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kecamatan Rumah
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Kelurahan Rumah */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kelurahan Rumah
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Kota Rumah */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kota Rumah
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Kode Pos Rumah */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kode Pos Rumah
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Telepon Rumah */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Telepon Rumah
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Pekerjaan */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Pekerjaan
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Kelurahan Kantor */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kelurahan Kantor
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Kota Kantor */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kota Kantor
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Telepon Kantor */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Telepon Kantor
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Fax */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Fax
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Kode Pos Kantor */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Kode Pos Kantor
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Donasi 3 */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Donasi 3
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Tanggal Revisi */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tanggal Revisi
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Keterengan Henti */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Keterangan Henti
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Pendidikan */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Pendidikan
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Status
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="Laki-laki">Aktif</option>
                    <option value="Perempuan">Tidak Aktif</option>
                  </select>
                </div>

                {/* Tempat Lahir */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tempat Lahir
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Tanggal Lahir */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Jabatan */}
                <div>
                  <label className="text-base font-medium text-gray-700 block mb-1">
                    Jabatan
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                Simpan
              </button>
              <button className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors">
                Batal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonaturBaru;
