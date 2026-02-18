import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Jika halaman cuma 1, sembunyikan pagination biar bersih
  if (totalPages <= 1) return null;

  // Generate nomor halaman yang akan ditampilkan
  // Logic: Selalu tampilkan halaman pertama, terakhir, dan sekitar halaman aktif
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      // Jika total halaman sedikit, tampilkan semua
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      // Jika halaman banyak, tampilkan dengan cerdas (misal: 1 ... 4 5 6 ... 20)
      if (currentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, "...", totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(
          1,
          "...",
          totalPages - 4,
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages,
        );
      }
    }
    return pages;
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500">
      {/* Info Data */}
      <span className="text-center md:text-left">
        Menampilkan{" "}
        <span className="font-bold text-slate-700">
          {startItem}-{endItem}
        </span>{" "}
        dari <span className="font-bold text-slate-700">{totalItems}</span> Data
      </span>

      {/* Navigasi Tombol */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-slate-200 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all bg-white"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="hidden md:flex gap-1">
          {getPageNumbers().map((page, index) =>
            page === "..." ? (
              <span key={index} className="px-2 py-2 text-slate-400">
                ...
              </span>
            ) : (
              <button
                key={index}
                onClick={() => onPageChange(page)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg border transition-all
                  ${
                    currentPage === page
                      ? "bg-primary border-primary text-white shadow-md font-bold"
                      : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600"
                  }`}
              >
                {page}
              </button>
            ),
          )}
        </div>

        {/* Tampilan Mobile: Dropdown Simple */}
        <div className="md:hidden flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2 py-1">
          <span>Hal.</span>
          <select
            value={currentPage}
            onChange={(e) => onPageChange(Number(e.target.value))}
            className="font-bold bg-transparent outline-none"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          <span>/ {totalPages}</span>
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-slate-200 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all bg-white"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
