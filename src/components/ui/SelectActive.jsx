import React from "react";

const SelectActive = ({
  label = "Status Aktif",
  value,
  onChange,
  className = "",
}) => {
  // Support value berupa boolean atau string "Aktif"/"Non-Aktif"
  const isChecked = value === true || value === "Aktif";

  return (
    <div
      className={`flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 ${className}`}
    >
      <span className="text-sm font-bold text-slate-700">{label}</span>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={isChecked}
          onChange={onChange}
        />
        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary shadow-inner"></div>
      </label>
    </div>
  );
};

export default SelectActive;
