import React from "react";
import { Users, Package, CreditCard, FileText } from "lucide-react";

const Dashboard = () => {
  const stats = [
    { title: "Total Donatur", value: "1,234", icon: Users, color: "blue" },
    { title: "Total Kotak", value: "567", icon: Package, color: "green" },
    {
      title: "Dana Terkumpul",
      value: "Rp 123.456.789",
      icon: CreditCard,
      color: "yellow",
    },
    {
      title: "Laporan Bulan Ini",
      value: "45",
      icon: FileText,
      color: "purple",
    },
  ];

  const activities = [
    "Donatur baru Ahmad Rahman berhasil didaftarkan",
    "Kotak #KTK001 telah diambil dari Masjid Al-Ikhlas",
    "Laporan bulanan Oktober telah dibuat",
    "Data master gerai telah diperbarui",
  ];

  return (
    <div className="p-8">
      <div className="max-w-full mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Selamat datang di Dashboard Sistem Informasi Manajemen BMH KALTIM
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${stat.color}-100`}
                >
                  <stat.icon className={`text-${stat.color}-600`} size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Aktivitas Terbaru
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg"
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">{activity}</span>
                  <span className="text-xs text-gray-500 ml-auto">
                    {index + 1}h yang lalu
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
