import React from "react";

const StatsCard = ({ title, value, icon: Icon, color = "primary", trend }) => {
  // Mapping warna background & text agar "Soft"
  const styles = {
    primary: "bg-teal-50 text-teal-600",
    secondary: "bg-amber-50 text-amber-600",
    info: "bg-blue-50 text-blue-600",
    success: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between transition-all hover:shadow-md">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        {trend && (
          <p className="text-xs text-emerald-600 mt-2 font-medium">{trend}</p>
        )}
      </div>
      <div className={`p-3 rounded-lg ${styles[color]}`}>
        <Icon size={24} strokeWidth={2} />
      </div>
    </div>
  );
};

export default StatsCard;
