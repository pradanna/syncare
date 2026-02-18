import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../../components/ui/DataTable";
import SelectInput from "../../components/ui/SelectInput";
import {
  Stethoscope,
  Edit,
  FileText,
  Users,
  CheckCircle,
  ClipboardList,
  FileSignature,
  Send,
} from "lucide-react";
import { mockVisits } from "../../data/mockVisits";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import { useReactToPrint } from "react-to-print";
import ResepDocument from "../../components/documents/ResepDocuments";
import SuratSakitDocument from "../../components/documents/SuratSakitDocument";
import SuratRujukanDocument from "../../components/documents/SuratRujukanDocument";
import ResumeMedisDocument from "../../components/documents/ResumeMedisDocument";

const PoliDashboard = () => {
  const navigate = useNavigate();
  const [selectedPoli, setSelectedPoli] = useState("Poli Umum");
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState(null);

  // Mapping Poli ke Kode Antrian (Simulasi karena data mock tidak ada field poli)
  const poliCode = {
    "Poli Umum": "A",
    "Poli Gigi": "B",
    "Poli Anak": "G",
  };

  const filteredVisits = mockVisits.filter((v) =>
    v.no_antrian.startsWith(poliCode[selectedPoli] || "A"),
  );

  // Print refs and handlers
  const resumeRef = useRef(null);
  const resepRef = useRef(null);
  const sickLeaveRef = useRef(null);
  const rujukanRef = useRef(null);

  const handlePrintResep = useReactToPrint({
    contentRef: resepRef,
    documentTitle: `Resep_${selectedVisit?.pasien?.nama || "Pasien"}`,
    onBeforePrint: () => new Promise((resolve) => setTimeout(resolve, 500)),
  });

  const handlePrintResume = useReactToPrint({
    contentRef: resumeRef,
  });
  const handlePrintSuratSakit = useReactToPrint({
    contentRef: sickLeaveRef,
  });
  const handlePrintRujukan = useReactToPrint({
    contentRef: rujukanRef,
  });

  const stats = {
    waiting: filteredVisits.filter((v) => v.status === "Menunggu").length,
    finished: filteredVisits.filter((v) => v.status === "Selesai").length,
  };

  const columns = [
    { header: "No. Antrian", accessor: "no_antrian" },
    {
      header: "No. RM",
      accessor: "pasien.no_rm",
      render: (item) => item.pasien.no_rm,
    },
    {
      header: "Nama Pasien",
      accessor: "pasien.nama",
      render: (item) => (
        <div>
          <div className="font-bold text-slate-800">{item.pasien.nama}</div>
          <div className="text-xs text-slate-500">{item.pasien.gender}</div>
        </div>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      render: (item) => {
        let badgeClass = "bg-slate-100 text-slate-700";
        if (item.status === "Sedang Dilayani")
          badgeClass = "bg-blue-100 text-blue-700";
        if (item.status === "Selesai")
          badgeClass = "bg-emerald-100 text-emerald-700";

        return (
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${badgeClass}`}
          >
            {item.status}
          </span>
        );
      },
    },
    {
      header: "Aksi",
      render: (item) => {
        if (item.status === "Menunggu") {
          return (
            <button
              onClick={() => navigate(`/poliklinik/pemeriksaan/${item.id}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
            >
              <Stethoscope size={16} />
              Periksa
            </button>
          );
        }
        if (item.status === "Sedang Dilayani") {
          return (
            <button
              onClick={() => navigate(`/poliklinik/pemeriksaan/${item.id}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors text-sm font-medium shadow-sm"
            >
              <Edit size={16} />
              Lanjutkan
            </button>
          );
        }
        if (item.status === "Selesai") {
          return (
            <button
              onClick={() => {
                setSelectedVisit(item);
                setIsPrintModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors text-sm font-medium shadow-sm"
            >
              <ClipboardList size={16} />
              Lihat Laporan
            </button>
          );
        }
        return null;
      },
    },
  ];

  return (
    <div>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 mb-1">
              Antrian Poliklinik
            </h1>
            <p className="text-slate-600">
              Kelola antrian dan pemeriksaan pasien hari ini.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-full text-slate-600">
                <Users size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">
                  Menunggu
                </p>
                <p className="text-xl font-bold text-slate-800">
                  {stats.waiting}
                </p>
              </div>
            </div>
            <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-full text-emerald-600">
                <CheckCircle size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">
                  Selesai
                </p>
                <p className="text-xl font-bold text-slate-800">
                  {stats.finished}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
          <div className="mb-4 w-full md:w-64">
            <SelectInput
              label="Filter Poli"
              value={selectedPoli}
              onChange={(e) => setSelectedPoli(e.target.value)}
              options={[
                { value: "Poli Umum", label: "Poli Umum" },
                { value: "Poli Gigi", label: "Poli Gigi" },
                { value: "Poli Anak", label: "Poli Anak" },
              ]}
            />
          </div>
          <DataTable columns={columns} data={filteredVisits} />
        </div>
      </div>

      {/* Print Selection Modal */}
      {selectedVisit && (
        <Modal
          isOpen={isPrintModalOpen}
          onClose={() => setIsPrintModalOpen(false)}
          title={`Dokumen Pasien: ${selectedVisit.pasien.nama}`}
          maxWidth="max-w-2xl"
          footer={
            <Button
              variant="outline"
              onClick={() => setIsPrintModalOpen(false)}
            >
              Tutup
            </Button>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
            {[
              {
                label: "Resume Medis",
                icon: ClipboardList,
                action: handlePrintResume,
                color: "text-emerald-600",
                bg: "bg-emerald-50",
                show: true,
              },
              {
                label: "Resep Obat",
                icon: FileText,
                action: handlePrintResep,
                color: "text-blue-600",
                bg: "bg-blue-50",
                show: selectedVisit.resep && selectedVisit.resep.length > 0,
              },
              {
                label: "Surat Sakit",
                icon: FileSignature,
                action: handlePrintSuratSakit,
                color: "text-amber-600",
                bg: "bg-amber-50",
                show: true,
              },
              {
                label: "Surat Rujukan",
                icon: Send,
                action: handlePrintRujukan,
                color: "text-purple-600",
                bg: "bg-purple-50",
                show: true,
              },
            ]
              .filter((item) => item.show)
              .map((item, idx) => (
                <button
                  key={idx}
                  onClick={item.action}
                  className="flex flex-col items-center justify-center p-6 border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all group"
                >
                  <div
                    className={`p-3 rounded-full ${item.bg} ${item.color} mb-3 group-hover:scale-110 transition-transform`}
                  >
                    <item.icon size={24} />
                  </div>
                  <span className="font-bold text-sm text-slate-700">
                    {item.label}
                  </span>
                </button>
              ))}
          </div>
        </Modal>
      )}

      {/* Hidden print components */}
      <div style={{ display: "none" }}>
        <div ref={resepRef}>
          {selectedVisit && (
            <ResepDocument
              visit={selectedVisit}
              resepList={selectedVisit.resep}
              doctorName={selectedVisit?.dokter?.nama}
              doctorSip={selectedVisit?.dokter?.sip}
            />
          )}
        </div>
      </div>

      <div style={{ display: "none" }}>
        <div ref={resumeRef}>
          {selectedVisit && (
            <ResumeMedisDocument
              visit={selectedVisit}
              resepList={selectedVisit.resep}
              doctorName={selectedVisit?.dokter?.nama}
              doctorSip={selectedVisit?.dokter?.sip}
            />
          )}
        </div>
      </div>

      <div style={{ display: "none" }}>
        <div ref={sickLeaveRef}>
          {selectedVisit && (
            <SuratSakitDocument
              visit={selectedVisit}
              resepList={selectedVisit.resep}
              doctorName={selectedVisit?.dokter?.nama}
              doctorSip={selectedVisit?.dokter?.sip}
            />
          )}
        </div>
      </div>

      <div style={{ display: "none" }}>
        <div ref={rujukanRef}>
          {selectedVisit && (
            <SuratRujukanDocument
              visit={selectedVisit}
              resepList={selectedVisit.resep}
              doctorName={selectedVisit?.dokter?.nama}
              doctorSip={selectedVisit?.dokter?.sip}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PoliDashboard;
