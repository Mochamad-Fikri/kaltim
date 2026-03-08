import React, { useState } from "react";
import {
  Home,
  Car,
  ChartNoAxesGantt,
  Map,
  ArrowLeftRight,
  Monitor,
  ClipboardCopy,
  Users,
  ReceiptText,
  Database,
  ChartLine,
  UserCheck,
  UserPlus,
  UserMinus,
  Tags,
  Mail,
  Building,
  Landmark,
  GraduationCap,
  FileUp,
  ClipboardList,
  FileText,
  Handshake,
  CreditCard,
  Plus,
  Smartphone,
  Package,
  PackageCheck,
  PackageOpen,
  Search,
  SquareChartGantt,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  User,
  UserStar,
  LogOut,
  Shield,
  MapPin,
  SquareStack,
  Banknote,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useRouter } from "../contexts/RouterContext";

const Sidebar = ({
  isCollapsed,
  setIsCollapsed,
  activeItem,
  setActiveItem,
}) => {
  const [expandedMenus, setExpandedMenus] = useState({});
  const { user, logout } = useAuth();
  const { navigate } = useRouter();

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home, badge: null },
    {
      id: "master",
      label: "Master",
      icon: Database,
      badge: null,
      subItems: [
        { id: "mastergerai", label: "Master Gerai", icon: Database },
        { id: "petugasgerai", label: "Petugas Gerai", icon: UserCheck },
        { id: "jenisdana", label: "Jenis Dana", icon: Tags },
        { id: "masterpekerjaan", label: "Master Pekerjaan", icon: Building },
        {
          id: "masterpendidikan",
          label: "Master Pendidikan",
          icon: GraduationCap,
        },
        { id: "masterbank", label: "Master Bank", icon: Landmark },
        { id: "jeniskotak", label: "Jenis Kotak", icon: Package },
        {
          id: "importdata",
          label: "Import Data",
          icon: FileUp,
          subItems: [
            { id: "haksupervisor", label: "Hak Supervisor", icon: Shield },
            {
              id: "wilayah",
              label: "Wilayah",
              icon: MapPin,
              subItems: [
                { id: "provinsi", label: "Provinsi", icon: MapPin },
                { id: "kota", label: "Kota", icon: MapPin },
                { id: "kecamatan", label: "Kecamatan", icon: MapPin },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "masterdonatur",
      label: "Master Donatur",
      icon: Users,
      badge: null,
      subItems: [
        { id: "datadonatur", label: "Data Donatur", icon: UserCheck },
        { id: "donaturbaru", label: "Donatur Baru", icon: Plus },
        { id: "donaturkeluar", label: "Donatur Keluar", icon: UserCheck },
        {
          id: "perubahandonasi",
          label: "Perubahan Donasi",
          icon: ClipboardCopy,
        },
        { id: "transaksi", label: "Transaksi", icon: Handshake },
        { id: "trandon", label: "Trandon", icon: FileText },
        { id: "notagrup", label: "Nota Grup", icon: FileText },
        {
          id: "laporanpenarikanperkolektor",
          label: "Laporan Penarikan Perkolektor",
          icon: ClipboardList,
        },
        {
          id: "donaturblmtertarik",
          label: "Donatur Belum Tertarik Perkolektor",
          icon: ClipboardList,
        },
        { id: "kwitansidonatur", label: "Kwitansi Donatur", icon: ReceiptText },
        {
          id: "cetakkartudonatur",
          label: "Cetak Kartu Donatur",
          icon: CreditCard,
        },
        { id: "laporantabqurban", label: "Laporan Tab Qurban", icon: Building },
      ],
    },
    {
      id: "masterkotak",
      label: "Master Kotak",
      icon: Package,
      badge: null,
      subItems: [
        { id: "datakotak", label: "Data Kotak", icon: UserCheck },
        {
          id: "kotakbaru",
          label: "Kotak Baru / Sudah Mobile ",
          icon: UserPlus,
        },
        { id: "kotakkeluar", label: "Kotak Keluar", icon: UserMinus },
        { id: "transaksikotak", label: "Transaksi Kotak", icon: Handshake },
        { id: "notagrupkotak", label: "Nota Grup Kotak", icon: Handshake },
        { id: "evaluasikotak", label: "Evaluasi Kotak", icon: ChartLine },
        {
          id: "kotakblmtertarik",
          label: "Kotak Blm Tertarik",
          icon: PackageOpen,
        },
        {
          id: "penerimaankotak",
          label: "Penerimaan Kotak",
          icon: PackageCheck,
        },
        {
          id: "cetakkwitansikotak",
          label: "Cetak Kwitansi Kotak",
          icon: FileText,
        },
        { id: "cetakkartukotak", label: "Cetak Kartu Kotak", icon: CreditCard },
      ],
    },
    {
      id: "etrack",
      label: "E Track",
      icon: Car,
      badge: null,
      subItems: [
        { id: "harilibur", label: "Hari Libur", icon: UserCheck },
        { id: "entritarget", label: "Entri Target", icon: Plus },
        { id: "datatargetkotak", label: "Data Target Kotak", icon: FileText },
        {
          id: "datapelacakan",
          label: "Data Pelacakan",
          icon: ChartNoAxesGantt,
        },
        { id: "laporantarget", label: "Laporan Target", icon: FileText },
        { id: "settingpeta", label: "Setting Peta", icon: Map },
        { id: "monitoring", label: "Monitoring", icon: Monitor },
      ],
    },
    {
      id: "insidental",
      label: "Insidental",
      icon: ArrowLeftRight,
      badge: null,
      subItems: [
        {
          id: "transaksiinsidental",
          label: "Transaksi Insidental",
          icon: Handshake,
        },
        {
          id: "laporaninsidental",
          label: "Laporan Insidental",
          icon: FileText,
        },
        {
          id: "laporannotainsidental",
          label: "Laporan Nota Insidental",
          icon: FileText,
        },
      ],
    },
    {
      id: "laporankegiatan",
      label: "Laporan Kegiatan",
      icon: SquareChartGantt,
      badge: null,
      subItems: [
        { id: "whatsapp", label: "Whatsapp", icon: Smartphone },
        { id: "perjenisdana", label: "Per Jenis Dana", icon: FileText },
        { id: "cetaklabel", label: "Cetak Label", icon: Tags },
        { id: "cetaksurat", label: "Cetak Surat", icon: Mail },
      ],
    },
    {
      id: "keuanganbaru",
      label: "Keuangan Baru",
      icon: Banknote,
      badge: null,
      subItems: [
        { id: "divisianggaran", label: "Divisi Anggaran", icon: UserCheck },
        {
          id: "kategorianggaran",
          label: "Kategori Anggaran",
          icon: SquareStack,
        },
        { id: "hakpengajuandana", label: "Hak Pengajuan Dana", icon: FileText },
        {
          id: "datapengajuandana",
          label: "Data Pengajuan Dana",
          icon: FileText,
        },
      ],
    },
    {
      id: "laporanadmin",
      label: "Laporan Admin",
      icon: UserStar,
      badge: null,
      subItems: [
        { id: "laporanwhatsapp", label: "Laporan WhatsApp", icon: Smartphone },
      ],
    },
  ];

  const handleItemClick = (itemId) => {
    setActiveItem(itemId);
    navigate(`#/${itemId}`);
  };

  const toggleDropdown = (menuId) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuId]: !prev[menuId],
    }));
  };

  const handleLogout = () => {
    logout();
    navigate("#/login");
  };

  // Render sub menu items recursively for nested menus
  const renderSubItems = (items, level = 1) => {
    return (
      <ul
        className={`mt-1 space-y-1 border-l-2 border-gray-100 ${
          level === 1 ? "ml-6 pl-4" : level === 2 ? "ml-4 pl-3" : "ml-2 pl-2"
        }`}
      >
        {items.map((subItem) => {
          const SubIcon = subItem.icon;
          const isSubActive = activeItem === subItem.id;
          const hasNestedSubItems =
            subItem.subItems && subItem.subItems.length > 0;
          const isNestedExpanded = expandedMenus[subItem.id];

          return (
            <li key={subItem.id}>
              <button
                onClick={() => {
                  if (hasNestedSubItems) {
                    toggleDropdown(subItem.id);
                  } else {
                    handleItemClick(subItem.id);
                  }
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 text-sm group ${
                  isSubActive
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                }`}
              >
                <SubIcon
                  size={level === 1 ? 16 : level === 2 ? 14 : 12}
                  className={`flex-shrink-0 ${
                    isSubActive
                      ? "text-blue-600"
                      : "text-gray-400 group-hover:text-gray-600"
                  }`}
                />
                <span className="whitespace-normal break-words text-left flex-1">
                  {subItem.label}
                </span>
                {hasNestedSubItems && (
                  <div className="transition-transform duration-200">
                    {isNestedExpanded ? (
                      <ChevronUp size={14} />
                    ) : (
                      <ChevronDown size={14} />
                    )}
                  </div>
                )}
              </button>

              {/* Nested sub menu items */}
              {hasNestedSubItems && (
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isNestedExpanded
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  {renderSubItems(subItem.subItems, level + 1)}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <div
      className={`${
        isCollapsed ? "w-16" : "w-80"
      } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col shadow-sm`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">EA</span>
              </div>
              <span className="font-semibold text-gray-900">E Amal</span>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight size={16} />
            ) : (
              <ChevronLeft size={16} />
            )}
          </button>
        </div>
      </div>

      {/* Search */}
      {!isCollapsed && (
        <div className="p-4">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isExpanded = expandedMenus[item.id];

            return (
              <li key={item.id}>
                <button
                  onClick={() => {
                    if (hasSubItems) {
                      toggleDropdown(item.id);
                    } else {
                      handleItemClick(item.id);
                    }
                  }}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <Icon
                    size={18}
                    className={`flex-shrink-0 ${
                      isActive
                        ? "text-blue-600"
                        : "text-gray-400 group-hover:text-gray-600"
                    }`}
                  />
                  {!isCollapsed && (
                    <>
                      <span className="font-medium truncate flex-1 text-left">
                        {item.label}
                      </span>
                      <div className="flex items-center space-x-2">
                        {hasSubItems && (
                          <div className="transition-transform duration-200">
                            {isExpanded ? (
                              <ChevronUp size={16} />
                            ) : (
                              <ChevronDown size={16} />
                            )}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </button>

                {/* Sub Menu Items */}
                {hasSubItems && !isCollapsed && (
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isExpanded
                        ? "max-h-screen opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    {renderSubItems(item.subItems)}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div
          className={`flex items-center ${
            isCollapsed ? "justify-center" : "space-x-3"
          }`}
        >
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User size={16} className="text-gray-600" />
          </div>
          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
