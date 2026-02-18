import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../../components/ui/DataTable";
import SelectInput from "../../components/ui/SelectInput";
import {
  Receipt,
  Wallet,
  CreditCard,
  Printer,
  CheckCircle,
  Clock,
  Search,
  UserSearch,
} from "lucide-react";
import { mockVisits } from "../../data/mockVisits";
import { formatRupiah } from "../../utils/formatters";
import Button from "../../components/ui/Button";

const KasirDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPenjamin, setFilterPenjamin] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("Belum Bayar");

  // Enhance mock data with billing info
  const [billingData, setBillingData] = useState(() => {
    return mockVisits
      .filter((v) => v.status === "Selesai")
      .map((v, index) => {
        // Calculate mock totals
        const resepTotal = v.resep
          ? v.resep.reduce((acc, item) => acc + item.harga * item.jumlah, 0)
          : 0;
        // Mock action price since it might not be in mockVisits
        const tindakanTotal = v.tindakan ? v.tindakan.length * 50000 : 0;
        const adminFee = 15000;
        const total = resepTotal + tindakanTotal + adminFee;

        // Simulate some paid, some unpaid
        // For demo purposes, let's make the first few unpaid
        const isPaid = index > 2;

        return {
          ...v,
          totalTagihan: total,
          statusBayar: isPaid ? "Lunas" : "Belum Bayar",
          metodeBayar: isPaid ? (index % 2 === 0 ? "Tunai" : "QRIS") : "-",
          penjamin: index % 3 === 0 ? "BPJS" : "Umum", // Mock insurance
        };
      });
  });

  // Filter & Sort Logic
  const filteredData = billingData
    .filter((item) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        item.no_antrian.toLowerCase().includes(term) ||
        item.pasien.no_rm.toLowerCase().includes(term) ||
        item.pasien.nama.toLowerCase().includes(term);

      const matchesPenjamin =
        filterPenjamin === "Semua" || item.penjamin === filterPenjamin;

      const matchesStatus =
        filterStatus === "Semua" || item.statusBayar === filterStatus;

      return matchesSearch && matchesPenjamin && matchesStatus;
    })
    .sort((a, b) => b.id - a.id); // Sort by most recent (ID descending)

  const stats = {
    totalHariIni: billingData
      .filter((i) => i.statusBayar === "Lunas")
      .reduce((acc, curr) => acc + curr.totalTagihan, 0),
    menungguPembayaran: billingData.filter(
      (i) => i.statusBayar === "Belum Bayar",
    ).length,
    metodeTerpopuler: "QRIS", // Static for now or calculate
  };

  const columns = [
    {
      header: "No. Antrian",
      accessor: "no_antrian",
      render: (item) => (
        <span className="font-mono font-bold text-slate-700">
          {item.no_antrian}
        </span>
      ),
    },
    {
      header: "Pasien",
      accessor: "pasien.nama",
      render: (item) => (
        <div>
          <div className="font-bold text-slate-800">{item.pasien.nama}</div>
          <div className="text-xs text-slate-500">RM: {item.pasien.no_rm}</div>
        </div>
      ),
    },
    {
      header: "Penjamin",
      accessor: "penjamin",
      render: (item) => (
        <span
          className={`px-2 py-0.5 rounded text-xs font-bold ${
            item.penjamin === "BPJS"
              ? "bg-green-100 text-green-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {item.penjamin}
        </span>
      ),
    },
    {
      header: "Total Tagihan",
      accessor: "totalTagihan",
      render: (item) => (
        <span className="font-mono font-bold text-slate-800">
          {formatRupiah(item.totalTagihan)}
        </span>
      ),
    },
    {
      header: "Status",
      accessor: "statusBayar",
      render: (item) => {
        const isLunas = item.statusBayar === "Lunas";
        return (
          <span
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide w-fit ${
              isLunas
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {isLunas ? <CheckCircle size={12} /> : <Clock size={12} />}
            {item.statusBayar}
          </span>
        );
      },
    },
    {
      header: "Aksi",
      render: (item) => {
        if (item.statusBayar === "Belum Bayar") {
          return (
            <Button
              variant="primary"
              className="bg-indigo-600 hover:bg-indigo-700 text-xs px-3 py-1.5 h-auto"
              onClick={() => navigate(`/kasir/checkout/${item.id}`)}
            >
              <Receipt size={14} className="mr-1.5" />
              Proses Billing
            </Button>
          );
        }
        return (
          <Button
            variant="outline"
            className="text-xs px-3 py-1.5 h-auto text-slate-600 border-slate-300 hover:bg-slate-50"
            onClick={() => alert("Cetak Kuitansi...")}
          >
            <Printer size={14} className="mr-1.5" />
            Cetak Kuitansi
          </Button>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">
            Kasir & Pembayaran
          </h1>
          <p className="text-slate-600">
            Kelola pembayaran dan tagihan pasien.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 min-w-[180px]">
            <div className="p-2 bg-emerald-100 rounded-full text-emerald-600">
              <Wallet size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">
                Total Hari Ini
              </p>
              <p className="text-lg font-bold text-slate-800">
                {formatRupiah(stats.totalHariIni)}
              </p>
            </div>
          </div>
          <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 min-w-[180px]">
            <div className="p-2 bg-amber-100 rounded-full text-amber-600">
              <Receipt size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">
                Menunggu Bayar
              </p>
              <p className="text-lg font-bold text-slate-800">
                {stats.menungguPembayaran} Pasien
              </p>
            </div>
          </div>
          <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 min-w-[180px]">
            <div className="p-2 bg-blue-100 rounded-full text-blue-600">
              <CreditCard size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">
                Metode Populer
              </p>
              <p className="text-lg font-bold text-slate-800">
                {stats.metodeTerpopuler}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 min-h-[400px]">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
          {/* Status Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-lg">
            {["Belum Bayar", "Lunas", "Semua"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  filterStatus === status
                    ? "bg-white text-slate-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Cari nama, RM, atau antrian..."
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="sm:w-48">
              <SelectInput
                options={[
                  { value: "Semua", label: "Semua Penjamin" },
                  { value: "Umum", label: "Umum" },
                  { value: "BPJS", label: "BPJS" },
                  { value: "Asuransi", label: "Asuransi Swasta" },
                ]}
                value={filterPenjamin}
                onChange={(e) => setFilterPenjamin(e.target.value)}
              />
            </div>
          </div>
        </div>

        {filteredData.length > 0 ? (
          <DataTable columns={columns} data={filteredData} />
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400">
            <UserSearch size={48} className="mb-4 opacity-20" />
            <p className="text-lg font-medium">Data pasien tidak ditemukan.</p>
            <p className="text-sm">
              Coba ubah kata kunci pencarian atau filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KasirDashboard;
