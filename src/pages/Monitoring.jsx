import React, { useState } from "react";
import { MapPin, Calendar, User, Clock } from "lucide-react";

const CollectorLocationApp = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedCollector, setSelectedCollector] = useState("");
  const [selectedCollectorLocation, setSelectedCollectorLocation] =
    useState(null);

  // Data kolektor dengan lokasi mereka
  const collectors = [
    {
      id: 1,
      name: "Ahmad Surya",
      area: "Jakarta Utara",
      lat: -6.1754,
      lng: 106.8272,
      phone: "081234567890",
      status: "Aktif",
    },
    {
      id: 2,
      name: "Budi Santoso",
      area: "Jakarta Selatan",
      lat: -6.2615,
      lng: 106.781,
      phone: "081234567891",
      status: "Aktif",
    },
    {
      id: 3,
      name: "Citra Dewi",
      area: "Jakarta Barat",
      lat: -6.1666,
      lng: 106.7333,
      phone: "081234567892",
      status: "Aktif",
    },
    {
      id: 4,
      name: "Doni Pratama",
      area: "Jakarta Timur",
      lat: -6.2146,
      lng: 106.8451,
      phone: "081234567893",
      status: "Tidak Aktif",
    },
    {
      id: 5,
      name: "Eka Saputri",
      area: "Jakarta Pusat",
      lat: -6.1805,
      lng: 106.8284,
      phone: "081234567894",
      status: "Aktif",
    },
  ];

  // Handler ketika kolektor dipilih
  const handleCollectorSelect = (collectorId) => {
    const collector = collectors.find((c) => c.id === parseInt(collectorId));
    setSelectedCollector(collectorId);
    setSelectedCollectorLocation(collector);
  };

  // Komponen Map sederhana (simulasi)
  const MapComponent = ({ title, location, showAllCollectors = false }) => {
    return (
      <div className="bg-gray-100 rounded-lg p-4 h-64 border-2 border-gray-300 relative">
        <h3 className="text-lg font-semibold mb-2 text-gray-700">{title}</h3>
        <div className="bg-green-50 h-full rounded flex items-center justify-center relative overflow-hidden">
          {/* Grid pattern untuk simulasi map */}
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-8 grid-rows-6 h-full">
              {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="border border-gray-300"></div>
              ))}
            </div>
          </div>

          {showAllCollectors ? (
            <div className="relative z-10 space-y-2">
              <MapPin className="w-6 h-6 text-blue-500 mx-auto" />
              <p className="text-sm font-medium text-gray-600">
                Semua Lokasi Kolektor
              </p>
              <div className="flex flex-wrap gap-1 justify-center">
                {collectors
                  .filter((c) => c.status === "Aktif")
                  .map((collector) => (
                    <div
                      key={collector.id}
                      className="flex items-center bg-white px-2 py-1 rounded shadow-sm"
                    >
                      <MapPin className="w-3 h-3 text-red-500 mr-1" />
                      <span className="text-xs">{collector.area}</span>
                    </div>
                  ))}
              </div>
            </div>
          ) : location ? (
            <div className="relative z-10 text-center">
              <MapPin className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">
                {location.name}
              </p>
              <p className="text-xs text-gray-500">{location.area}</p>
              <p className="text-xs text-gray-400 mt-1">
                Lat: {location.lat}, Lng: {location.lng}
              </p>
            </div>
          ) : (
            <div className="relative z-10 text-center text-gray-500">
              <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Pilih kolektor untuk melihat lokasi</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-full mx-auto p-6 bg-white">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Monitoring</h1>

      {/* Map Pertama - Overview */}
      <div className="mb-8">
        <MapComponent
          title="Peta Overview Semua Kolektor"
          showAllCollectors={true}
        />
      </div>

      {/* Form Section */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-700 flex items-center">
          <User className="w-5 h-5 mr-2" />
          Detail Lokasi Kolektor
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Input Tanggal */}
          <div>
            <label
              htmlFor="date"
              className="text-sm font-medium text-gray-700 mb-2 flex items-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Pilih Tanggal
            </label>
            <input
              type="date"
              id="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          {/* Pilih Kolektor */}
          <div>
            <label
              htmlFor="collector"
              className="text-sm font-medium text-gray-700 mb-2 flex items-center"
            >
              <User className="w-4 h-4 mr-2" />
              Pilih Kolektor
            </label>
            <select
              id="collector"
              value={selectedCollector}
              onChange={(e) => handleCollectorSelect(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">-- Pilih Kolektor --</option>
              {collectors.map((collector) => (
                <option
                  key={collector.id}
                  value={collector.id}
                  disabled={collector.status !== "Aktif"}
                >
                  {collector.name} - {collector.area}
                  {collector.status !== "Aktif" && " (Tidak Aktif)"}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Detail Kolektor yang dipilih */}
        {selectedCollectorLocation && (
          <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-700 mb-3">
              Detail Kolektor Terpilih:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-600">Nama:</span>
                <p className="text-gray-800">
                  {selectedCollectorLocation.name}
                </p>
              </div>
              <div>
                <span className="font-medium text-gray-600">Area:</span>
                <p className="text-gray-800">
                  {selectedCollectorLocation.area}
                </p>
              </div>
              <div>
                <span className="font-medium text-gray-600">Telepon:</span>
                <p className="text-gray-800">
                  {selectedCollectorLocation.phone}
                </p>
              </div>
            </div>
            {selectedDate && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <span className="font-medium text-gray-600">
                  Tanggal Terpilih:
                </span>
                <p className="text-gray-800 flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {new Date(selectedDate).toLocaleDateString("id-ID", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Map Kedua - Detail Lokasi Kolektor */}
      <div className="mb-6">
        <MapComponent
          title="Peta Detail Lokasi Kolektor Terpilih"
          location={selectedCollectorLocation}
        />
      </div>

      {/* Action Buttons */}
      {selectedDate && selectedCollector && (
        <div className="flex justify-center space-x-4">
          <button
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200 flex items-center"
            onClick={() => {
              alert(
                `Jadwal dikonfirmasi!\nKolektor: ${selectedCollectorLocation.name}\nTanggal: ${selectedDate}\nArea: ${selectedCollectorLocation.area}`
              );
            }}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Konfirmasi Jadwal
          </button>
          <button
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition duration-200"
            onClick={() => {
              setSelectedDate("");
              setSelectedCollector("");
              setSelectedCollectorLocation(null);
            }}
          >
            Reset Form
          </button>
        </div>
      )}
    </div>
  );
};

export default CollectorLocationApp;
