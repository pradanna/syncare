import React, { useState, useEffect } from "react";
import { Eye, Edit, Trash2 } from "lucide-react";
import SoftButton from "../dashboard/SoftButton";
import Pagination from "./Pagination"; // IMPORT PAGINATION KITA

const DataTable = ({
  data = [],
  columns = [],
  pagination = true,
  itemsPerPage = 5,
  // Props Fungsi Aksi (Opsional)
  onDetail,
  onEdit,
  onDelete,
  filter,
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset ke halaman 1 jika data berubah (misal filtering)
  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  // Logic Slicing Data
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Jika pagination true, potong data. Jika false, tampilkan semua.
  const displayedData = pagination ? data.slice(startIndex, endIndex) : data;

  // Cek apakah ada tombol aksi yang dikirim
  const hasActions = onDetail || onEdit || onDelete;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      {filter && (
        <div className="p-4 border-b border-slate-100 bg-white">{filter}</div>
      )}

      {/* 1. BAGIAN TABEL */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          {/* HEADER */}
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase text-[10px] tracking-widest">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className={`px-6 py-4 ${col.className || ""}`}>
                  {col.header}
                </th>
              ))}
              {hasActions && <th className="px-6 py-4 text-center">Aksi</th>}
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="divide-y divide-slate-100">
            {displayedData.length > 0 ? (
              displayedData.map((item, rowIndex) => (
                <tr
                  key={item.id || rowIndex}
                  className="hover:bg-slate-50 transition-colors"
                >
                  {columns.map((col, colIndex) => (
                    <td
                      key={colIndex}
                      className={`px-6 py-4 ${col.className || ""}`}
                    >
                      {/* Render Cell: Custom Function atau Text Biasa */}
                      {col.render ? col.render(item) : item[col.accessor]}
                    </td>
                  ))}

                  {/* Render Tombol Aksi */}
                  {hasActions && (
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        {onDetail && (
                          <SoftButton
                            icon={Eye}
                            color="blue"
                            tooltip="Detail"
                            onClick={() => onDetail(item)}
                          />
                        )}
                        {onEdit && (
                          <SoftButton
                            icon={Edit}
                            color="gray"
                            tooltip="Edit"
                            onClick={() => onEdit(item)}
                          />
                        )}
                        {onDelete && (
                          <SoftButton
                            icon={Trash2}
                            color="red"
                            tooltip="Hapus"
                            onClick={() => onDelete(item)}
                          />
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (hasActions ? 1 : 0)}
                  className="p-8 text-center text-slate-400"
                >
                  Data tidak ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 2. BAGIAN FOOTER (PAGINATION COMPONENT) */}
      {pagination && data.length > itemsPerPage && (
        <Pagination
          totalItems={data.length}
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
          onPageChange={setCurrentPage} // Oper fungsi set state ke anak
        />
      )}
    </div>
  );
};

export default DataTable;
