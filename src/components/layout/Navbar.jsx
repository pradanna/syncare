import React, { useState, useRef, useEffect } from "react";
import { Menu, Bell, User, LogOut, Settings, ChevronDown } from "lucide-react";
import SoftButton from "../dashboard/SoftButton"; // Kita reuse tombol soft yang sudah ada

const Navbar = ({ onSidebarToggle }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Tutup dropdown jika klik di luar area
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
      {/* KIRI: Toggle Sidebar */}
      <div className="flex items-center gap-4">
        <button
          onClick={onSidebarToggle}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
        >
          <Menu size={20} />
        </button>
        {/* Opsional: Bisa tambah Breadcrumb disini nanti */}
      </div>

      {/* KANAN: Notifikasi & Profil */}
      <div className="flex items-center gap-4">
        {/* Icon Notifikasi */}
        <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
          <Bell size={20} />
          {/* Red Dot (Indikator ada notif) */}
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>

        {/* Separator */}
        <div className="h-8 w-[1px] bg-slate-200"></div>

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 p-1.5 pr-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
          >
            <img
              src="https://ui-avatars.com/api/?name=Admin+Utama&background=0f172a&color=fff"
              alt="Avatar"
              className="w-8 h-8 rounded-full"
            />
            <div className="hidden md:block text-left">
              <div className="text-sm font-bold text-slate-700">
                Admin Utama
              </div>
              <div className="text-[10px] text-slate-500 font-medium">
                Administrator
              </div>
            </div>
            <ChevronDown
              size={16}
              className={`text-slate-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2 border-b border-slate-50 mb-1">
                <p className="text-xs text-slate-400 font-bold uppercase">
                  Akun Saya
                </p>
              </div>

              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors"
              >
                <User size={16} /> Profil Saya
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors"
              >
                <Settings size={16} /> Pengaturan
              </a>

              <div className="my-1 border-t border-slate-50"></div>

              <button className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left">
                <LogOut size={16} /> Keluar Aplikasi
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
