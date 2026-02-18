import React, { forwardRef } from "react";
import { formatRupiah } from "../../utils/formatters";
import { Cross } from "lucide-react";

const KuitansiDocument = forwardRef(({ data }, ref) => {
  if (!data) return null;
  const { visit, payment } = data;

  const today = new Date().toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div
      ref={ref}
      className="w-[210mm] h-[148mm] p-[15mm] mx-auto bg-white text-slate-900 font-sans relative border border-slate-200"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-4 border-b-2 border-slate-800 pb-4">
        <div className="w-12 h-12 flex items-center justify-center rounded-full border border-emerald-600 text-emerald-600">
          <Cross size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold uppercase tracking-wider text-slate-900">
            Klinik Pratama Sehat Selalu
          </h1>
          <p className="text-xs text-slate-600">
            Jl. Kesehatan No. 123, Surakarta | Telp: (0271) 123456
          </p>
        </div>
        <div className="ml-auto text-right">
          <h2 className="text-lg font-bold text-slate-400 uppercase">
            Kuitansi Pembayaran
          </h2>
          <p className="text-sm font-mono text-slate-600">
            #{visit.no_antrian}-{Date.now().toString().slice(-6)}
          </p>
        </div>
      </div>

      {/* Patient Info */}
      <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
        <div>
          <table className="w-full">
            <tbody>
              <tr>
                <td className="w-24 text-slate-500">Sudah Terima Dari</td>
                <td className="font-bold">: {visit.pasien.nama}</td>
              </tr>
              <tr>
                <td className="text-slate-500">No. RM</td>
                <td>: {visit.pasien.no_rm}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div>
          <table className="w-full">
            <tbody>
              <tr>
                <td className="w-24 text-slate-500">Tanggal</td>
                <td>: {today}</td>
              </tr>
              <tr>
                <td className="text-slate-500">Metode Bayar</td>
                <td className="font-bold uppercase">: {payment.method}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Items */}
      <div className="mb-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-300">
              <th className="text-left py-2 font-bold text-slate-700">
                Keterangan
              </th>
              <th className="text-right py-2 font-bold text-slate-700">
                Jumlah
              </th>
            </tr>
          </thead>
          <tbody className="text-slate-600">
            {payment.items.map((item, idx) => (
              <tr key={idx} className="border-b border-slate-100">
                <td className="py-2">{item.label}</td>
                <td className="py-2 text-right font-mono">
                  {formatRupiah(item.value)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="pt-4 text-right font-bold text-lg">Total Bayar</td>
              <td className="pt-4 text-right font-bold text-lg text-slate-900">
                {formatRupiah(payment.total)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Footer */}
      <div className="mt-12 flex justify-end">
        <div className="text-center w-48">
          <p className="text-sm text-slate-500 mb-16">Kasir,</p>
          <p className="font-bold border-b border-slate-300 pb-1">
            Admin Klinik
          </p>
        </div>
      </div>
    </div>
  );
});

export default KuitansiDocument;
