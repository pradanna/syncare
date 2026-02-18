import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Stethoscope,
  Pill,
  Banknote,
  UserCog,
  Building2,
  Database,
  LogOut,
  Settings,
  Activity,
} from "lucide-react";

// Struktur Menu
const MENU_GROUPS = [
  {
    label: "Dashboard",
    items: [{ name: "Ringkasan", path: "/", icon: LayoutDashboard }],
  },
  {
    label: "Operasional",
    items: [
      { name: "Pendaftaran", path: "/pendaftaran", icon: ClipboardList },
      { name: "Poliklinik", path: "/poliklinik", icon: Stethoscope },
      { name: "Farmasi / Obat", path: "/farmasi", icon: Pill },
      { name: "Kasir & Billing", path: "/kasir", icon: Banknote },
    ],
  },
  {
    label: "Master Data",
    items: [
      { name: "Poli", path: "/master/poli", icon: Building2 },
      { name: "Dokter & Jadwal", path: "/master/dokter", icon: UserCog },
      { name: "Tarif Layanan", path: "/master/tarif", icon: Database },
      { name: "Data Obat", path: "/master/obat", icon: Pill },
      { name: "Diagnosa", path: "/master/diagnose", icon: Activity },
    ],
  },
  {
    label: "Laporan",
    items: [
      { name: "Data Pasien", path: "/reports/patients", icon: ClipboardList },
      { name: "Laporan Pemasukan", path: "/reports/income", icon: Banknote },
      {
        name: "Pembelian Obat",
        path: "/reports/medicine-purchase",
        icon: Pill,
      },
      {
        name: "Laporan Pendaftaran",
        path: "/reports/registration",
        icon: ClipboardList,
      },
    ],
  },

  {
    label: "Pengaturan",
    items: [{ name: "Akun Pengguna", path: "/settings/users", icon: Settings }],
  },
];

const Sidebar = ({ isOpen }) => {
  return (
    <aside
      className={`
        bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 z-50 h-screen transition-all duration-300 ease-in-out
        ${isOpen ? "w-64" : "w-20"} 
      `}
    >
      {/* 1. Header Logo */}
      <div
        className={`h-16 flex items-center border-b border-slate-800 transition-all ${isOpen ? "px-6" : "justify-center px-0"}`}
      >
        <div className="flex items-center gap-3 text-white font-bold text-xl tracking-tight overflow-hidden whitespace-nowrap">
          <div className="bg-primary p-1.5 rounded-lg shrink-0">
            <Activity size={24} className="text-white" />
          </div>
          {/* Teks SynCare hilang jika ditutup */}
          <span
            className={`transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0 w-0 hidden"}`}
          >
            SynCare
          </span>
        </div>
      </div>

      {/* 2. Scrollable Menu Area */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-hide overflow-x-hidden">
        {MENU_GROUPS.map((group, index) => (
          <div key={index}>
            {/* Label Group (Hanya muncul jika terbuka) */}
            {isOpen && (
              <h3 className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 animate-in fade-in duration-300">
                {group.label}
              </h3>
            )}
            {/* Jika tertutup, ganti label dengan garis pemisah tipis */}
            {!isOpen && index !== 0 && (
              <div className="border-t border-slate-800 my-4 mx-2"></div>
            )}

            {/* List Item */}
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  title={!isOpen ? item.name : ""} // Tooltip native browser saat ditutup
                  className={({ isActive }) =>
                    `flex items-center gap-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative
                    ${isOpen ? "px-3" : "justify-center px-0"}
                    ${
                      isActive
                        ? "bg-primary text-white shadow-md shadow-primary/20"
                        : "hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <item.icon size={20} className="shrink-0" />

                  {/* Teks Menu */}
                  <span
                    className={`whitespace-nowrap transition-all duration-300 ${isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 absolute w-0 overflow-hidden"}`}
                  >
                    {item.name}
                  </span>

                  {/* Tooltip Keren (Opsional: Muncul di samping saat sidebar mini) */}
                  {!isOpen && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap shadow-lg">
                      {item.name}
                    </div>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 3. Footer / User Profile */}
      <div className="p-4 border-t border-slate-800 bg-slate-900">
        <div
          className={`flex items-center gap-3 mb-2 ${isOpen ? "px-2" : "justify-center"}`}
        >
          {/* Avatar */}
          <div className="w-9 h-9 shrink-0 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white ring-2 ring-slate-800">
            AD
          </div>

          {/* Info User (Hilang jika ditutup) */}
          <div
            className={`min-w-0 transition-all duration-300 overflow-hidden ${isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 hidden"}`}
          >
            <p className="text-sm font-medium text-white truncate">
              Admin Utama
            </p>
            <p className="text-[10px] text-slate-500 truncate">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
