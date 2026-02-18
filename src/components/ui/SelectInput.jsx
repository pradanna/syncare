import React from "react";
import { ChevronDown } from "lucide-react";

const SelectInput = ({
  icon: Icon,
  options = [],
  value,
  onChange,
  placeholder = "Pilih...",
  className = "",
}) => {
  return (
    <div className={`relative group ${className}`}>
      {/* Icon (Kiri) */}
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors duration-200 pointer-events-none">
          <Icon size={18} />
        </div>
      )}

      {/* Select Field */}
      <select
        value={value}
        onChange={onChange}
        className={`w-full ${Icon ? "pl-11" : "pl-4"} pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-600
                   appearance-none cursor-pointer outline-none transition-all duration-200
                   focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-sm`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt, idx) => (
          <option key={idx} value={opt.value || opt}>
            {opt.label || opt}
          </option>
        ))}
      </select>

      {/* Custom Arrow (Kanan) */}
      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none transition-transform group-focus-within:rotate-180">
        <ChevronDown size={16} />
      </div>
    </div>
  );
};

export default SelectInput;
