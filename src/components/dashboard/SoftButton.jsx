import React from "react";

const SoftButton = ({ icon: Icon, onClick, color = "blue", tooltip }) => {
  // Mapping warna tombol aksi
  const colors = {
    blue: "bg-blue-50 text-blue-600 hover:bg-blue-100",
    green: "bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
    red: "bg-red-50 text-red-600 hover:bg-red-100",
    gray: "bg-slate-100 text-slate-600 hover:bg-slate-200",
  };

  return (
    <div className="relative flex items-center justify-center group/btn">
      <button
        onClick={onClick}
        className={`p-2 rounded-lg transition-all duration-200 group relative ${colors[color]} opacity-70 hover:opacity-100`}
        title={tooltip} // Native tooltip sederhana
      >
        <Icon size={16} />
        {/* Custom Tooltip (Opsional, muncul saat hover) */}
        {tooltip && (
          <div className="absolute bottom-full mb-2 hidden group-hover/btn:block z-70">
            <div className="bg-slate-800 text-white text-[10px] py-1 px-2 rounded shadow-lg whitespace-nowrap">
              {tooltip}
              {/* Panah Tooltip */}
              <div className="absolute top-full border-4 border-transparent border-t-slate-800"></div>
            </div>
          </div>
        )}
      </button>
    </div>
  );
};

export default SoftButton;
