import React from "react";
import { Search, X } from "lucide-react";

const SearchInput = ({
  value,
  onChange,
  placeholder = "Cari data...",
  className = "",
}) => {
  return (
    <div className={`relative group ${className}`}>
      {/* Icon Search (Kiri) */}
      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors duration-200">
        <Search size={20} />
      </div>

      {/* Input Field */}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700
                   placeholder:text-slate-400 transition-all duration-200
                   focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-sm"
      />

      {/* Tombol Clear (Kanan) - Hanya muncul jika ada text */}
      {value && (
        <button
          onClick={() => onChange({ target: { value: "" } })} // Reset value jadi kosong
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:bg-slate-200 hover:text-red-500 transition-all"
          title="Hapus pencarian"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
