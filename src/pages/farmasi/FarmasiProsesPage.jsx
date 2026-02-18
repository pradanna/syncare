import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Pill,
  CheckCircle,
  User,
  Stethoscope,
  AlertTriangle,
  ArrowLeft,
  PackageCheck,
} from "lucide-react";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { mockVisits } from "../../data/mockVisits";
import { dataObat } from "../../data/mockObat";
import { formatRupiah } from "../../utils/formatters";
import { useReactToPrint } from "react-to-print";
import EtiketDocument from "../../components/documents/EtiketDocument";

const FarmasiProsesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [visit, setVisit] = useState(null);
  const [preparedItems, setPreparedItems] = useState({});
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Printing State
  const etiketRef = useRef(null);

  const handlePrintAllEtiket = useReactToPrint({
    contentRef: etiketRef,
    onAfterPrint: () => setIsSuccessModalOpen(true),
  });

  useEffect(() => {
    const foundVisit = mockVisits.find(
      (v) => v.id === id || v.id === parseInt(id),
    );
    if (foundVisit) {
      setVisit(foundVisit);
    }
  }, [id]);

  if (!visit)
    return (
      <div className="p-8 text-center text-slate-500">Memuat data resep...</div>
    );

  const handleToggleItem = (idx) => {
    setPreparedItems((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const checkInventory = (medicineName) => {
    return dataObat.some((obat) => obat.nama === medicineName);
  };

  const allPrepared = visit.resep.every((_, idx) => preparedItems[idx]);
  const totalPrice = visit.resep.reduce(
    (acc, item) => acc + item.harga * item.jumlah,
    0,
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/farmasi")}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Pill className="text-emerald-600" /> Proses Resep
            </h1>
            <p className="text-sm text-slate-500">
              No. Antrian:{" "}
              <span className="font-mono font-bold text-slate-700">
                {visit.no_antrian}
              </span>
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Patient & Doctor Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-3 text-slate-400 uppercase text-xs font-bold tracking-wider">
              <User size={14} /> Informasi Pasien
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-800">
                {visit.pasien.nama}
              </h3>
              <p className="text-sm text-slate-500">
                No. RM: {visit.pasien.no_rm}
              </p>
              {visit.pasien.alergi && visit.pasien.alergi.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {visit.pasien.alergi.map((a, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full flex items-center gap-1"
                    >
                      <AlertTriangle size={10} /> {a}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-emerald-600 mt-1 flex items-center gap-1">
                  <CheckCircle size={12} /> Tidak ada alergi
                </p>
              )}
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-3 text-slate-400 uppercase text-xs font-bold tracking-wider">
              <Stethoscope size={14} /> Asal Resep
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-800">
                {visit.dokter.nama}
              </h3>
              <p className="text-sm text-slate-500">Poli Umum</p>
            </div>
          </div>
        </div>

        {/* Prescription Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Daftar Obat</h3>
            <span className="text-sm text-slate-500">
              {visit.resep.length} Item
            </span>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
              <tr>
                <th className="px-6 py-3 w-10">Check</th>
                <th className="px-6 py-3">Nama Obat</th>
                <th className="px-6 py-3">Jumlah</th>
                <th className="px-6 py-3">Aturan Pakai</th>
                <th className="px-6 py-3 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visit.resep.map((item, idx) => {
                const inStock = checkInventory(item.nama);
                return (
                  <tr
                    key={idx}
                    className={`hover:bg-slate-50 transition-colors ${preparedItems[idx] ? "bg-emerald-50/30" : ""}`}
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={!!preparedItems[idx]}
                        onChange={() => handleToggleItem(idx)}
                        className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500 border-gray-300 cursor-pointer"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">
                        {item.nama}
                      </div>
                      {!inStock && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded mt-1 border border-red-100">
                          <AlertTriangle size={10} /> Stok Habis / Tidak
                          Ditemukan
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium">
                      {item.jumlah} {item.satuan}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-bold border border-blue-100">
                        {item.aturan}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-slate-600">
                      {formatRupiah(item.harga * item.jumlah)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-slate-50 border-t border-slate-200">
              <tr>
                <td
                  colSpan="4"
                  className="px-6 py-4 text-right font-bold text-slate-600 uppercase text-xs tracking-wider"
                >
                  Total Biaya
                </td>
                <td className="px-6 py-4 text-right font-black text-slate-800 text-lg">
                  {formatRupiah(totalPrice)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Action Bar */}
        <div className="flex justify-end pt-4">
          <Button
            variant="primary"
            disabled={!allPrepared}
            onClick={handlePrintAllEtiket}
            className="px-8 py-3 shadow-lg shadow-emerald-200 disabled:opacity-50 disabled:shadow-none"
          >
            <PackageCheck size={20} className="mr-2" />
            Konfirmasi & Serahkan Obat
          </Button>
        </div>
      </main>

      {/* Hidden Print Component */}
      <div style={{ display: "none" }}>
        <EtiketDocument ref={etiketRef} visit={visit} />
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => {}}
        title="Obat Diserahkan"
        maxWidth="max-w-sm"
        footer={
          <Button
            variant="primary"
            onClick={() => navigate("/farmasi")}
            className="w-full justify-center"
          >
            Kembali ke Dashboard
          </Button>
        }
      >
        <div className="text-center py-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-in zoom-in duration-300">
            <CheckCircle size={32} />
          </div>
          <p className="text-slate-600">
            Resep untuk{" "}
            <span className="font-bold text-slate-800">
              {visit.pasien.nama}
            </span>{" "}
            telah berhasil di proses dan diserahkan.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default FarmasiProsesPage;
