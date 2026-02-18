import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  User,
  CreditCard,
  Printer,
  ArrowLeft,
  CheckCircle,
  Banknote,
  QrCode,
  Building2,
} from "lucide-react";
import Button from "../../components/ui/Button";
import { mockVisits } from "../../data/mockVisits";
import { formatRupiah } from "../../utils/formatters";
import { useReactToPrint } from "react-to-print";
import KuitansiDocument from "../../components/documents/KuitansiDocument";

const KasirCheckoutPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [visit, setVisit] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("Tunai");
  const [cashAmount, setCashAmount] = useState("");
  const [isPaid, setIsPaid] = useState(false);

  // Print Ref
  const printRef = useRef(null);
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    onAfterPrint: () => navigate("/kasir"),
  });

  useEffect(() => {
    const found = mockVisits.find((v) => v.id === id || v.id === parseInt(id));
    if (found) setVisit(found);
  }, [id]);

  if (!visit) return <div className="p-8 text-center">Memuat data...</div>;

  // Calculate Costs
  const adminFee = 15000;
  const tindakanItems = visit.tindakan
    ? visit.tindakan.map((t) => ({ ...t, harga: 150000 })) // Mock price per action
    : [];
  const totalTindakan = tindakanItems.reduce((acc, t) => acc + t.harga, 0);

  const resepItems = visit.resep
    ? visit.resep.map((r) => ({ ...r, subtotal: r.harga * r.jumlah }))
    : [];
  const totalResep = resepItems.reduce((acc, r) => acc + r.subtotal, 0);

  const grandTotal = adminFee + totalTindakan + totalResep;
  const change =
    paymentMethod === "Tunai" && cashAmount
      ? parseInt(cashAmount) - grandTotal
      : 0;

  const handleProcess = () => {
    if (paymentMethod === "Tunai" && parseInt(cashAmount) < grandTotal) {
      alert("Uang pembayaran kurang!");
      return;
    }
    setIsPaid(true);
    // In a real app, we would update the backend status here
    setTimeout(() => {
      handlePrint();
    }, 500);
  };

  const paymentData = {
    visit,
    payment: {
      method: paymentMethod,
      total: grandTotal,
      items: [
        { label: "Biaya Administrasi", value: adminFee },
        ...tindakanItems.map((t) => ({ label: t.nama, value: t.harga })),
        ...resepItems.map((r) => ({
          label: `${r.nama} (${r.jumlah} ${r.satuan})`,
          value: r.subtotal,
        })),
      ],
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/kasir")}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              Checkout Pembayaran
            </h1>
            <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
              <span className="flex items-center gap-1">
                <User size={14} /> {visit.pasien.nama}
              </span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className="font-mono">{visit.pasien.no_rm}</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-bold">
                Umum
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Billing Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-bold text-slate-700">Rincian Tagihan</h3>
            </div>
            <div className="p-6 space-y-6">
              {/* Administrasi */}
              <div>
                <h4 className="text-sm font-bold text-slate-500 uppercase mb-3">
                  Administrasi
                </h4>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-700">
                    Biaya Pendaftaran & Admin
                  </span>
                  <span className="font-medium text-slate-900">
                    {formatRupiah(adminFee)}
                  </span>
                </div>
              </div>

              {/* Tindakan */}
              <div>
                <h4 className="text-sm font-bold text-slate-500 uppercase mb-3">
                  Tindakan Medis
                </h4>
                {tindakanItems.length > 0 ? (
                  tindakanItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0"
                    >
                      <span className="text-slate-700">{item.nama}</span>
                      <span className="font-medium text-slate-900">
                        {formatRupiah(item.harga)}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400 italic">
                    Tidak ada tindakan.
                  </p>
                )}
              </div>

              {/* Farmasi */}
              <div>
                <h4 className="text-sm font-bold text-slate-500 uppercase mb-3">
                  Obat & Farmasi
                </h4>
                {resepItems.length > 0 ? (
                  resepItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0"
                    >
                      <div>
                        <div className="text-slate-700">{item.nama}</div>
                        <div className="text-xs text-slate-500">
                          {item.jumlah} {item.satuan} x{" "}
                          {formatRupiah(item.harga)}
                        </div>
                      </div>
                      <span className="font-medium text-slate-900">
                        {formatRupiah(item.subtotal)}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400 italic">
                    Tidak ada resep obat.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Payment Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-24">
            <div className="mb-6">
              <p className="text-sm text-slate-500 mb-1">Total Tagihan</p>
              <p className="text-3xl font-black text-slate-800">
                {formatRupiah(grandTotal)}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Metode Pembayaran
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {["Tunai", "QRIS", "Transfer", "Asuransi"].map((m) => (
                    <button
                      key={m}
                      onClick={() => setPaymentMethod(m)}
                      className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold border transition-all ${
                        paymentMethod === m
                          ? "bg-indigo-50 border-indigo-600 text-indigo-700"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {m === "Tunai" && <Banknote size={16} />}
                      {m === "QRIS" && <QrCode size={16} />}
                      {m === "Transfer" && <Building2 size={16} />}
                      {m === "Asuransi" && <CreditCard size={16} />}
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {paymentMethod === "Tunai" && (
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 animate-in fade-in slide-in-from-top-2">
                  <label className="block text-xs font-bold text-slate-500 mb-1">
                    Uang Diterima
                  </label>
                  <input
                    type="number"
                    className="w-full p-2 border border-slate-300 rounded-md font-mono text-lg font-bold mb-2"
                    placeholder="0"
                    value={cashAmount}
                    onChange={(e) => setCashAmount(e.target.value)}
                  />
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Kembalian:</span>
                    <span
                      className={`font-bold ${change < 0 ? "text-red-600" : "text-emerald-600"}`}
                    >
                      {formatRupiah(Math.max(0, change))}
                    </span>
                  </div>
                </div>
              )}

              <Button
                variant="primary"
                className="w-full py-3 justify-center bg-indigo-600 hover:bg-indigo-700"
                onClick={handleProcess}
                disabled={isPaid}
              >
                {isPaid ? (
                  <CheckCircle className="mr-2" />
                ) : (
                  <Printer className="mr-2" />
                )}
                {isPaid ? "Lunas" : "Bayar & Cetak Kuitansi"}
              </Button>
            </div>
          </div>
        </div>
      </main>

      <div style={{ display: "none" }}>
        <KuitansiDocument ref={printRef} data={paymentData} />
      </div>
    </div>
  );
};

export default KasirCheckoutPage;
