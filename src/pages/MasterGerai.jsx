import React from "react";
import {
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

const MasterGerai = () => {
  // Mock data
  const geraiData = [
    {
      id: 1,
      namaGerai: "Bangkalan",
      apakahaktif: "Aktif",
      whatsapp: "08123456789",
      lat: "12.345678",
      long: "98.765432",
    },
    {
      id: 2,
      namaGerai: "Blitar",
      apakahaktif: "Aktif",
      whatsapp: "08123456789",
      lat: "23.456789",
      long: "87.654321",
    },
    {
      id: 3,
      namaGerai: "Bojonegoro",
      apakahaktif: "Aktif",
      whatsapp: "08123456789",
      lat: "23.456789",
      long: "87.654321",
    },
    {
      id: 4,
      namaGerai: "Lamongan",
      apakahaktif: "Aktif",
      whatsapp: "08123456789",
      lat: "-7.13",
      long: "87.654321",
    },
    {
      id: 5,
      namaGerai: "Lumajang",
      apakahaktif: "Aktif",
      whatsapp: "08123456789",
      lat: "0.00",
      long: "87.654321",
    },
  ];

  const downloadExcel = () => {
    alert("Download Excel: Data petugas akan diunduh dalam format Excel");
  };

  const downloadWord = () => {
    alert("Download Word: Data petugas akan diunduh dalam format Word");
  };

  return (
    <>
      <div className="p-8">
        <div className="max-w-full mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Master Gerai
            </h1>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
            <div className="p-6">
              <div className="flex gap-2">
                <button
                  onClick={downloadExcel}
                  className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <FileSpreadsheet size={20} />
                  Excel
                </button>
                <button
                  className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={downloadWord}
                >
                  <FileText size={20} />
                  Word
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabel Data Gerai */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    ID
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Nama Gerai
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Aktif
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Whatsapp
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Latitude
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-900">
                    Longlitude
                  </th>
                </tr>
              </thead>
              <tbody>
                {geraiData.map((gerai, index) => (
                  <tr key={gerai.id}>
                    <td className="text-left p-4 font-semibold text-gray-900">
                      {index + 1}
                    </td>
                    <td className="text-left p-4 font-semibold text-gray-900">
                      {gerai.namaGerai}
                    </td>
                    <td className="text-left p-4 font-semibold text-gray-900">
                      {gerai.apakahaktif}
                    </td>
                    <td className="text-left p-4 font-semibold text-gray-900">
                      {gerai.whatsapp}
                    </td>
                    <td className="text-left p-4 font-semibold text-gray-900">
                      {gerai.lat}
                    </td>
                    <td className="text-left p-4 font-semibold text-gray-900">
                      {gerai.long}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default MasterGerai;
