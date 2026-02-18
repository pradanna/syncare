import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../../components/ui/DataTable";
import {
  Pill,
  ClipboardList,
  PackageSearch,
  AlertTriangle,
  Clock,
  Printer,
  CheckCircle,
} from "lucide-react";
import { mockVisits } from "../../data/mockVisits";
import { dataObat } from "../../data/mockObat";
import { useReactToPrint } from "react-to-print";
import EtiketDocument from "../../components/documents/EtiketDocument";
import Button from "../../components/ui/Button";

const FarmasiDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Semua");
  const [selectedVisitForPrint, setSelectedVisitForPrint] = useState(null);
  const printRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    onAfterPrint: () => setSelectedVisitForPrint(null),
  });

  // Trigger print when a visit is selected
  useEffect(() => {
    if (selectedVisitForPrint) {
      handlePrint();
    }
  }, [selectedVisitForPrint, handlePrint]);

  // Filter visits to get only those with prescriptions
  // We also simulate status_obat distribution here if it doesn't exist in mock data
  const prescriptionQueue = mockVisits
    .filter((visit) => visit.resep && visit.resep.length > 0)
    .map((visit, index) => ({
      ...visit,
      // Fallback simulation for demonstration if status_obat is missing in mockVisits
      status_obat:
        visit.status_obat ||
        (index % 4 === 0
          ? "Menunggu"
          : index % 4 === 1
            ? "Diproses"
            : index % 4 === 2
              ? "Siap Diambil"
              : "Sudah Diambil"),
    }));

  const filteredQueue = prescriptionQueue.filter((item) => {
    if (activeTab === "Semua") return true;
    if (activeTab === "Menunggu") return item.status_obat === "Menunggu";
    if (activeTab === "Proses")
      return ["Diproses", "Siap Diambil"].includes(item.status_obat);
    if (activeTab === "Selesai") return item.status_obat === "Sudah Diambil";
    return true;
  });

  // Calculate header stats
  const stats = {
    antrianResep: prescriptionQueue.filter((v) => v.status_obat === "Menunggu")
      .length,
    // Simulate stock property for dataObat
    obatStokRendah: dataObat.filter((obat) => (obat.stock || 50) < 20).length,
    obatAktif: dataObat.filter((obat) => obat.status === "Aktif").length,
  };

  // Helper to extract Poli name from queue number prefix
  const getPoliFromAntrian = (no_antrian) => {
    const prefix = no_antrian.charAt(0);
    switch (prefix) {
      case "A":
        return "Poli Umum";
      case "B":
        return "Poli Gigi";
      case "G":
        return "Poli Anak";
      default:
        return "N/A";
    }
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
      header: "Nama Pasien",
      accessor: "pasien.nama",
      render: (item) => (
        <div>
          <div className="font-bold text-slate-800">{item.pasien.nama}</div>
          <div className="text-xs text-slate-500">{item.pasien.no_rm}</div>
        </div>
      ),
    },
    {
      header: "Dokter & Poli",
      accessor: "dokter.nama",
      render: (item) => (
        <div>
          <div className="font-medium text-slate-800">{item.dokter.nama}</div>
          <div className="text-xs text-slate-500">
            {getPoliFromAntrian(item.no_antrian)}
          </div>
        </div>
      ),
    },
    {
      header: "Item Obat",
      accessor: "resep.length",
      render: (item) => (
        <span className="font-bold">{item.resep.length} Item</span>
      ),
    },
    {
      header: "Status",
      accessor: "status_obat",
      render: (item) => {
        let badgeClass = "bg-slate-100 text-slate-700";
        if (item.status_obat === "Menunggu")
          badgeClass = "bg-amber-100 text-amber-700";
        if (
          item.status_obat === "Diproses" ||
          item.status_obat === "Siap Diambil"
        )
          badgeClass = "bg-blue-100 text-blue-700";
        if (item.status_obat === "Sudah Diambil")
          badgeClass = "bg-emerald-100 text-emerald-700";

        return (
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${badgeClass}`}
          >
            {item.status_obat}
          </span>
        );
      },
    },
    {
      header: "Aksi",
      render: (item) => {
        if (item.status_obat === "Menunggu") {
          return (
            <button
              disabled
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-400 rounded-md cursor-not-allowed text-sm font-medium border border-slate-200"
            >
              <Clock size={16} />
              Menunggu
            </button>
          );
        }

        if (
          item.status_obat === "Diproses" ||
          item.status_obat === "Siap Diambil"
        ) {
          return (
            <button
              onClick={() => navigate(`/farmasi/proses/${item.id}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors text-sm font-medium shadow-sm"
            >
              <Pill size={16} />
              Proses Obat
            </button>
          );
        }

        if (item.status_obat === "Sudah Diambil") {
          return (
            <button
              onClick={() => setSelectedVisitForPrint(item)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors text-sm font-medium shadow-sm"
            >
              <Printer size={16} />
              Cetak Etiket
            </button>
          );
        }

        return null;
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">
            Dashboard Farmasi
          </h1>
          <p className="text-slate-600">
            Kelola antrian resep dan persediaan obat.
          </p>
        </div>
        <div className="flex gap-4">
          {[
            {
              label: "Antrian Resep",
              value: stats.antrianResep,
              icon: ClipboardList,
              color: "blue",
            },
            {
              label: "Stok Rendah",
              value: stats.obatStokRendah,
              icon: AlertTriangle,
              color: "amber",
            },
            {
              label: "Obat Aktif",
              value: stats.obatAktif,
              icon: PackageSearch,
              color: "emerald",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 min-w-[180px]"
              >
                <div
                  className={`p-2 bg-${stat.color}-100 rounded-full text-${stat.color}-600`}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase">
                    {stat.label}
                  </p>
                  <p className="text-xl font-bold text-slate-800">
                    {stat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-end">
          <Button
            variant="primary"
            onClick={() => navigate("/farmasi/inventori")}
            className="bg-slate-800 hover:bg-slate-900 shadow-md"
          >
            <PackageSearch size={18} className="mr-2" />
            Manajemen Inventori
          </Button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-700 mb-4">
          Antrian Resep Pasien
        </h2>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 border-b border-slate-200">
          {["Semua", "Menunggu", "Proses", "Selesai"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-emerald-600 text-emerald-700"
                  : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <DataTable columns={columns} data={filteredQueue} />
      </div>

      {/* Hidden Print Component */}
      <div style={{ display: "none" }}>
        <EtiketDocument ref={printRef} visit={selectedVisitForPrint} />
      </div>
    </div>
  );
};

export default FarmasiDashboard;
