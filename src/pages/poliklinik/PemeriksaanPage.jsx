import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  User,
  Activity,
  FileText,
  Stethoscope,
  Pill,
  Save,
  X,
  Calendar,
  Thermometer,
  Scale,
  Ruler,
  ShieldAlert,
  Plus,
  Trash2,
  Search,
  Clock,
  Receipt,
  Package,
  PackagePlus,
  CheckCircle,
  ClipboardList,
  FileSignature,
  Send,
  MapPin,
  ArrowLeft,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { dataObat, dataBMHP } from "../../data/mockObat";
import { formatRupiah } from "../../utils/formatters";
import ResepDocument from "../../components/documents/ResepDocuments";
import { mockDiagnoses } from "../../data/mockDiagnoses";
import { dataTarif } from "../../data/mockTarif";
import { mockVisits } from "../../data/mockVisits";
import { useReactToPrint } from "react-to-print";
import ResumeMedisDocument from "../../components/documents/ResumeMedisDocument";
import SuratSakitDocument from "../../components/documents/SuratSakitDocument";
import SuratRujukanDocument from "../../components/documents/SuratRujukanDocument";

const PemeriksaanPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [visit, setVisit] = useState(null);
  const [activeTab, setActiveTab] = useState("anamnesis");
  const [examData, setExamData] = useState({
    keluhanUtama: "",
    anamnesisTambahan: "",
    tekananDarah: "",
    nadi: "",
    suhu: "",
    beratBadan: "",
    tinggiBadan: "",
    edukasi: "",
  });
  const [newAllergy, setNewAllergy] = useState("");

  // State for Diagnosa & Tindakan (FR-04 & FR-05)
  const [diagnosa, setDiagnosa] = useState({
    utama: "",
    sekunder: [],
  });
  const [tindakanList, setTindakanList] = useState([]);
  const [inputDiagnosaSekunder, setInputDiagnosaSekunder] = useState("");
  const [inputTindakan, setInputTindakan] = useState("");

  // State for Resep Obat (FR-06)
  const [resepList, setResepList] = useState([]);
  const [resepForm, setResepForm] = useState({
    query: "",
    selected: null,
    jumlah: "",
    aturan: "",
  });

  // State for BMHP (Tab 4)
  const [bmhpList, setBmhpList] = useState([]);
  const [bmhpForm, setBmhpForm] = useState({
    query: "",
    selected: null,
    jumlah: "",
  });

  const [validationStatus, setValidationStatus] = useState({
    anamnesis: false,
    diagnosa: false,
    resep: true, // Resep is optional for navigation
    bmhp: true, // BMHP is optional for navigation
  });
  const [warning, setWarning] = useState("");

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // PRINT SECTION ==================================================================================================

  const resumeRef = useRef(null);
  const componentRef = useRef(null);
  const sickLeaveRef = useRef(null);
  const rujukanRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `Resep_${visit?.pasien?.nama || "Pasien"}`,
    onBeforePrint: () => new Promise((resolve) => setTimeout(resolve, 500)),
  });

  const handlePrintResume = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: `Resume_Medis_${visit?.pasien?.nama}`,
    onBeforePrint: () => new Promise((resolve) => setTimeout(resolve, 500)),
  });

  const handlePrintSuratSakit = useReactToPrint({
    contentRef: sickLeaveRef,
    documentTitle: `surat_sakit_${visit?.pasien?.nama}`,
    onBeforePrint: () => new Promise((resolve) => setTimeout(resolve, 500)),
  });

  const handlePrintRujukan = useReactToPrint({
    contentRef: rujukanRef,
    documentTitle: `rujukan_${visit?.pasien?.nama}`,
    onBeforePrint: () => new Promise((resolve) => setTimeout(resolve, 500)),
  });
  // CLOSE PRINT SECTION ====================================================================================

  useEffect(() => {
    // Simulate data fetching based on URL param
    const foundVisit = mockVisits.find((v) => v.id === id);

    if (foundVisit) {
      setVisit(foundVisit);

      // --- STATE INITIALIZATION (Pre-fill Data) ---

      // 1. Anamnesis
      if (foundVisit.anamnesis) {
        setExamData({
          keluhanUtama: foundVisit.anamnesis.keluhan_utama || "",
          anamnesisTambahan: foundVisit.anamnesis.lama_sakit || "",
          tekananDarah: foundVisit.anamnesis.tensi || "",
          nadi: foundVisit.anamnesis.nadi || "",
          suhu: foundVisit.anamnesis.suhu || "",
          beratBadan: foundVisit.anamnesis.berat_badan || "",
          tinggiBadan: foundVisit.anamnesis.tinggi_badan || "",
          edukasi: foundVisit.edukasi || "",
        });
      } else {
        setExamData({
          keluhanUtama: "",
          anamnesisTambahan: "",
          tekananDarah: "",
          nadi: "",
          suhu: "",
          beratBadan: "",
          tinggiBadan: "",
          edukasi: "",
        });
      }

      // 2. Diagnosa
      if (foundVisit.diagnosa) {
        const dUtama = foundVisit.diagnosa.find((d) => d.type === "Utama");
        const dSekunder = foundVisit.diagnosa.filter(
          (d) => d.type === "Sekunder",
        );

        setDiagnosa({
          utama: dUtama ? `${dUtama.code} - ${dUtama.name}` : "",
          sekunder: dSekunder.map((d) => ({ code: d.code, name: d.name })),
        });
      } else {
        setDiagnosa({ utama: "", sekunder: [] });
      }

      // 3. Tindakan
      if (foundVisit.tindakan) {
        setTindakanList(
          foundVisit.tindakan.map((t, idx) => ({
            id: idx,
            name: t.nama,
            waktu: "09:00", // Mock time
          })),
        );
      } else {
        setTindakanList([]);
      }

      // 4. Resep
      if (foundVisit.resep && foundVisit.resep.length > 0) {
        console.log("Resep List:", foundVisit.resep);
        setResepList(
          foundVisit.resep.map((r) => ({
            ...r,
            subtotal: (r.harga || 0) * (r.jumlah || 0),
          })),
        );

        console.log("Resep List:", resepList);
      } else {
        setResepList([]);
      }

      // Reset BMHP
      setBmhpList([]);
    } else {
      setVisit(null);
    }
  }, [id]);

  useEffect(() => {
    if (!visit) return;

    setValidationStatus((prev) => ({
      ...prev,
      anamnesis: examData.keluhanUtama.trim() !== "",
      diagnosa: diagnosa.utama.trim() !== "",
    }));
  }, [examData.keluhanUtama, diagnosa.utama, visit]);

  if (!visit) {
    // Simple check to prevent flash of error content during initial render if data exists
    const isInvalidId = !mockVisits.find((v) => v.id === id);

    if (isInvalidId) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <ShieldAlert size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              Data Tidak Ditemukan
            </h2>
            <p className="text-slate-500">
              Data pemeriksaan untuk ID{" "}
              <span className="font-mono font-bold">{id}</span> tidak tersedia.
            </p>
            <Button variant="primary" onClick={() => navigate("/poliklinik")}>
              Kembali ke Dashboard
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="p-8 text-center text-slate-500">
        Memuat data pasien...
      </div>
    );
  }

  const calculateAge = (dateString) => {
    const today = new Date();
    const birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setExamData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddAllergy = () => {
    if (newAllergy.trim()) {
      setVisit((prev) => ({
        ...prev,
        pasien: {
          ...prev.pasien,
          alergi: [...prev.pasien.alergi, newAllergy.trim()],
        },
      }));
      setNewAllergy("");
    }
  };

  // Handlers for Diagnosa (FR-04)
  const handleAddDiagnosaSekunder = () => {
    if (!inputDiagnosaSekunder.trim()) return;

    // Check if it's a known code or free text
    const knownICD = mockDiagnoses.find(
      (item) => `${item.code} - ${item.name_id}` === inputDiagnosaSekunder,
    );

    const newDiag = knownICD
      ? { code: knownICD.code, name: knownICD.name_id }
      : { code: "N/A", name: inputDiagnosaSekunder };

    // Prevent duplicates
    if (!diagnosa.sekunder.some((d) => d.name === newDiag.name)) {
      setDiagnosa((prev) => ({
        ...prev,
        sekunder: [...prev.sekunder, newDiag],
      }));
    }
    setInputDiagnosaSekunder("");
  };

  const removeDiagnosaSekunder = (index) => {
    setDiagnosa((prev) => ({
      ...prev,
      sekunder: prev.sekunder.filter((_, i) => i !== index),
    }));
  };

  // Handlers for Tindakan (FR-05)
  const handleAddTindakan = () => {
    if (!inputTindakan.trim()) return;

    const newAction = {
      id: Date.now(), // Temporary ID
      name: inputTindakan,
      waktu: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setTindakanList((prev) => [...prev, newAction]);
    setInputTindakan("");
  };

  const removeTindakan = (id) => {
    setTindakanList((prev) => prev.filter((t) => t.id !== id));
  };

  // Handlers for Resep Obat (FR-06)
  const handleObatChange = (e) => {
    const val = e.target.value;
    const found = dataObat.find(
      (item) =>
        item.nama === val && item.jenis === "Obat" && item.status === "Aktif",
    );
    setResepForm((prev) => ({
      ...prev,
      query: val,
      selected: found || null,
    }));
  };

  const handleAddResep = () => {
    if (!resepForm.selected || !resepForm.jumlah || !resepForm.aturan) return;

    const newItem = {
      ...resepForm.selected,
      jumlah: parseInt(resepForm.jumlah),
      aturan: resepForm.aturan,
      subtotal: resepForm.selected.harga * parseInt(resepForm.jumlah),
    };

    setResepList((prev) => [...prev, newItem]);
    setResepForm({ query: "", selected: null, jumlah: "", aturan: "" });
  };

  const handleRemoveResep = (index) => {
    setResepList((prev) => prev.filter((_, i) => i !== index));
  };

  // Handlers for BMHP (Tab 4)
  const handleBMHPChange = (e) => {
    const val = e.target.value;
    const found = dataBMHP.find(
      (item) =>
        item.nama === val && item.jenis === "BMHP" && item.status === "Aktif",
    );
    setBmhpForm((prev) => ({
      ...prev,
      query: val,
      selected: found || null,
    }));
  };

  const handleAddBMHP = () => {
    if (!bmhpForm.selected || !bmhpForm.jumlah) return;

    const newItem = {
      ...bmhpForm.selected,
      jumlah: parseInt(bmhpForm.jumlah),
      subtotal: bmhpForm.selected.harga * parseInt(bmhpForm.jumlah),
    };

    setBmhpList((prev) => [...prev, newItem]);
    setBmhpForm({ query: "", selected: null, jumlah: "" });
  };

  const handleRemoveBMHP = (index) => {
    setBmhpList((prev) => prev.filter((_, i) => i !== index));
  };

  const tabs = [
    { id: "anamnesis", label: "Anamnesis & Fisik", icon: FileText },
    { id: "diagnosa", label: "Diagnosa & Tindakan", icon: Stethoscope },
    { id: "resep", label: "Resep Obat", icon: Pill },
    { id: "bmhp", label: "Pemakaian Bahan", icon: Package },
  ];

  const currentIndex = tabs.findIndex((t) => t.id === activeTab);
  const nextTab = tabs[currentIndex + 1];
  const isLastTab = currentIndex === tabs.length - 1;

  const handleNext = () => {
    // 1. Validate current tab
    const isCurrentTabValid = validationStatus[activeTab];
    if (!isCurrentTabValid) {
      let message = "";
      if (activeTab === "anamnesis") {
        message = "Keluhan Utama wajib diisi.";
      } else if (activeTab === "diagnosa") {
        message = "Diagnosa Utama wajib diisi.";
      }
      setWarning(message);
      return;
    }

    // 2. Clear warning and simulate save
    setWarning("");
    console.log(`Draft for tab '${activeTab}' saved.`);

    // 3. Find next tab and switch
    if (currentIndex < tabs.length - 1) {
      setActiveTab(tabs[currentIndex + 1].id);
    }
  };

  const handleSave = () => {
    // Final check on all required fields
    if (!validationStatus.anamnesis || !validationStatus.diagnosa) {
      setWarning(
        "Harap lengkapi Keluhan Utama dan Diagnosa Utama sebelum menyimpan.",
      );
      if (!validationStatus.anamnesis) {
        setActiveTab("anamnesis");
      } else if (!validationStatus.diagnosa) {
        setActiveTab("diagnosa");
      }
      return;
    }
    setWarning("");
    // Simulate API Save
    setIsSuccessModalOpen(true);
  };

  return (
    <>
      <div className="flex flex-col min-h-screen bg-slate-50 print:hidden">
        {/* Sticky Patient Header (Light Theme) */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm p-6">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              {/* Left: Patient Info */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigate("/poliklinik")}
                  className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
                >
                  <ArrowLeft size={24} />
                </button>
                <div className="p-3 bg-slate-100 rounded-full text-slate-500">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-xl font-bold text-slate-900">{`Pemeriksaan: ${visit.pasien.nama}`}</h1>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 font-mono text-xs font-bold text-slate-600 tracking-wider">
                      {visit.pasien.no_rm}
                    </span>
                  </div>
                  <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-1 text-slate-500 text-sm font-medium">
                    <span className="flex items-center gap-1.5">
                      <Stethoscope className="w-3.5 h-3.5" />
                      Dokter: {visit.dokter.nama}
                    </span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="flex items-center gap-1">
                      {visit.pasien.gender}
                    </span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {calculateAge(visit.pasien.tgl_lahir)} Tahun
                    </span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {visit.pasien.alamat}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Vital Alerts */}
              <div className="flex flex-wrap gap-2">
                {visit.pasien.alergi.map((alergi, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 px-3 py-1 bg-red-100 border border-red-200 text-red-700 rounded-full text-xs font-bold"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Alergi: {alergi}</span>
                  </div>
                ))}
                {visit.pasien.riwayat.map((riwayat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 px-3 py-1 bg-amber-100 border border-amber-200 text-amber-700 rounded-full text-xs font-bold"
                  >
                    <Activity className="w-3.5 h-3.5" />
                    <span>{riwayat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mt-6 flex gap-6 border-b border-slate-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const isTabValid = validationStatus[tab.id];
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 pb-3 text-sm font-medium transition-all border-b-2
                    ${
                      isActive
                        ? "border-primary text-primary font-bold"
                        : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-200"
                    }
                  `}
                >
                  <Icon
                    className={`w-4 h-4 ${isActive ? "text-primary" : "text-slate-400"}`}
                  />
                  {tab.label}
                  {!isActive &&
                    (isTabValid ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500 ml-1" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-400 ml-1" />
                    ))}
                </button>
              );
            })}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 min-h-100 p-6 md:p-8">
            {activeTab === "anamnesis" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {/* Anamnesis Section */}
                <section>
                  <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-2">
                    <FileText className="text-slate-400" size={18} />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                      Anamnesis Pasien
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">
                        Keluhan Utama <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="keluhanUtama"
                        rows={3}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none font-medium text-slate-700"
                        placeholder="Jelaskan keluhan utama pasien..."
                        value={examData.keluhanUtama}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">
                        Riwayat Alergi (FR-07)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium text-slate-700"
                          placeholder="Ketik alergi baru..."
                          value={newAllergy}
                          onChange={(e) => setNewAllergy(e.target.value)}
                          onKeyDown={(e) =>
                            e.key === "Enter" && handleAddAllergy()
                          }
                        />
                        <button
                          onClick={handleAddAllergy}
                          className="flex items-center gap-2 px-4 py-2 bg-slate-100 border border-slate-200 text-slate-700 rounded-lg font-bold hover:bg-slate-200 transition-colors"
                        >
                          <Plus size={16} />
                          Tambahkan
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">
                        Anamnesis Tambahan / Riwayat Penyakit
                      </label>
                      <textarea
                        name="anamnesisTambahan"
                        rows={3}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none font-medium text-slate-700"
                        placeholder="Informasi tambahan..."
                        value={examData.anamnesisTambahan}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </section>

                {/* Vital Signs Section */}
                <section>
                  <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-2">
                    <Activity className="text-slate-400" size={18} />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                      Tanda Vital (Fisik)
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      {
                        label: "Tekanan Darah",
                        name: "tekananDarah",
                        unit: "mmHg",
                        icon: Activity,
                        placeholder: "120/80",
                      },
                      {
                        label: "Nadi",
                        name: "nadi",
                        unit: "bpm",
                        icon: Activity,
                        placeholder: "80",
                      },
                      {
                        label: "Suhu Tubuh",
                        name: "suhu",
                        unit: "°C",
                        icon: Thermometer,
                        placeholder: "36.5",
                      },
                      {
                        label: "Berat Badan",
                        name: "beratBadan",
                        unit: "kg",
                        icon: Scale,
                        placeholder: "60",
                      },
                      {
                        label: "Tinggi Badan",
                        name: "tinggiBadan",
                        unit: "cm",
                        icon: Ruler,
                        placeholder: "170",
                      },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                          {field.icon && (
                            <field.icon size={14} className="text-slate-400" />
                          )}
                          {field.label}
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            name={field.name}
                            className="w-full p-2.5 pr-12 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-bold text-slate-700"
                            placeholder={field.placeholder}
                            value={examData[field.name]}
                            onChange={handleInputChange}
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">
                            {field.unit}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activeTab === "diagnosa" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {/* LEFT COLUMN: DIAGNOSA (FR-04) */}
                <section className="space-y-6">
                  <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
                    <Stethoscope className="text-slate-400" size={18} />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                      Diagnosa Medis (ICD-10)
                    </h3>
                  </div>

                  {/* Primary Diagnosis */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">
                      Diagnosa Utama <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size={16}
                      />
                      <input
                        list="icd10-options"
                        type="text"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-medium text-slate-800"
                        placeholder="Cari kode atau nama penyakit..."
                        value={diagnosa.utama}
                        onChange={(e) =>
                          setDiagnosa({ ...diagnosa, utama: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  {/* Secondary Diagnosis */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">
                      Diagnosa Sekunder / Komplikasi
                    </label>
                    <div className="flex gap-2 mb-3">
                      <input
                        list="icd10-options"
                        type="text"
                        className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"
                        placeholder="Tambah diagnosa penyerta..."
                        value={inputDiagnosaSekunder}
                        onChange={(e) =>
                          setInputDiagnosaSekunder(e.target.value)
                        }
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleAddDiagnosaSekunder()
                        }
                      />
                      <button
                        onClick={handleAddDiagnosaSekunder}
                        className="px-4 py-2 bg-slate-100 text-slate-600 font-bold rounded-lg hover:bg-slate-200 transition-colors text-sm"
                      >
                        <Plus size={18} />
                      </button>
                    </div>

                    {/* List of Secondary Diagnoses */}
                    <div className="space-y-2">
                      {diagnosa.sekunder.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between items-center p-3 bg-white border border-slate-200 rounded-lg shadow-sm"
                        >
                          <div className="flex items-center gap-3">
                            <span className="px-2 py-1 bg-slate-100 border border-slate-200 rounded text-xs font-mono font-bold text-slate-600">
                              {item.code}
                            </span>
                            <span className="text-sm font-medium text-slate-700">
                              {item.name}
                            </span>
                          </div>
                          <button
                            onClick={() => removeDiagnosaSekunder(idx)}
                            className="text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                      {diagnosa.sekunder.length === 0 && (
                        <p className="text-xs text-slate-400 italic text-center py-2">
                          Belum ada diagnosa sekunder.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Datalist for ICD-10 */}
                  <datalist id="icd10-options">
                    {mockDiagnoses.map((item) => (
                      <option
                        key={item.code}
                        value={`${item.code} - ${item.name_id}`}
                      />
                    ))}
                  </datalist>
                </section>

                {/* RIGHT COLUMN: TINDAKAN (FR-05) */}
                <section className="space-y-6">
                  <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
                    <Activity className="text-slate-400" size={18} />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                      Tindakan & Prosedur (FR-05)
                    </h3>
                  </div>

                  {/* Action Search */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size={16}
                      />
                      <input
                        list="tindakan-options"
                        type="text"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-medium text-slate-800"
                        placeholder="Cari tindakan medis..."
                        value={inputTindakan}
                        onChange={(e) => setInputTindakan(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleAddTindakan()
                        }
                      />
                    </div>
                    <button
                      onClick={handleAddTindakan}
                      className="px-6 py-2.5 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors shadow-sm shadow-primary/30"
                    >
                      Tambah
                    </button>
                  </div>

                  {/* Action Table */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
                        <tr>
                          <th className="px-4 py-3 w-12 text-center">No</th>
                          <th className="px-4 py-3">Nama Tindakan</th>
                          <th className="px-4 py-3 w-24">Waktu</th>
                          <th className="px-4 py-3 w-16 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {tindakanList.length > 0 ? (
                          tindakanList.map((item, idx) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                              <td className="px-4 py-3 text-center text-slate-500">
                                {idx + 1}
                              </td>
                              <td className="px-4 py-3 font-medium text-slate-800">
                                {item.name}
                              </td>
                              <td className="px-4 py-3 text-slate-500 flex items-center gap-1.5">
                                <Clock size={14} /> {item.waktu}
                              </td>
                              <td className="px-4 py-3 text-center">
                                <button
                                  onClick={() => removeTindakan(item.id)}
                                  className="text-slate-400 hover:text-red-500 transition-colors"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td
                              colSpan="4"
                              className="px-4 py-8 text-center text-slate-400 italic"
                            >
                              Belum ada tindakan yang ditambahkan.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Datalist for Tindakan */}
                  <datalist id="tindakan-options">
                    {dataTarif.map((item) => (
                      <option key={item.id} value={item.nama} />
                    ))}
                  </datalist>

                  {/* Edukasi & Rencana Tindak Lanjut */}
                  <div className="pt-6 border-t border-slate-100">
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">
                      Edukasi & Rencana Tindak Lanjut
                    </label>
                    <textarea
                      name="edukasi"
                      rows={4}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none font-medium text-slate-700"
                      placeholder="Berikan instruksi, edukasi, atau rencana kontrol selanjutnya untuk pasien..."
                      value={examData.edukasi}
                      onChange={handleInputChange}
                    />
                  </div>
                </section>
              </div>
            )}

            {activeTab === "resep" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {/* LEFT: FORM INPUT RESEP */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
                    <Pill className="text-slate-400" size={18} />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                      Input Resep
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {/* Medicine Selector */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">
                        Nama Obat <span className="text-red-500">*</span>
                      </label>
                      <input
                        list="obat-options"
                        type="text"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-medium text-slate-800"
                        placeholder="Cari nama atau kode obat..."
                        value={resepForm.query}
                        onChange={handleObatChange}
                      />
                      <datalist id="obat-options">
                        {dataObat
                          .filter(
                            (item) =>
                              item.jenis === "Obat" && item.status === "Aktif",
                          )
                          .map((item) => (
                            <option
                              key={item.id}
                              value={item.nama}
                            >{`${item.kode} - ${item.satuan} - ${formatRupiah(item.harga)}`}</option>
                          ))}
                      </datalist>
                      {resepForm.selected && (
                        <p className="text-xs text-slate-500 mt-1">
                          Stok:{" "}
                          <span className="font-bold text-emerald-600">
                            Tersedia
                          </span>{" "}
                          • Harga:{" "}
                          <span className="font-bold text-slate-700">
                            {formatRupiah(resepForm.selected.harga)}
                          </span>{" "}
                          / {resepForm.selected.satuan}
                        </p>
                      )}
                    </div>

                    {/* Jumlah & Aturan Pakai */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">
                          Jumlah
                        </label>
                        <input
                          type="number"
                          min="1"
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-bold text-slate-800 text-center"
                          value={resepForm.jumlah}
                          onChange={(e) =>
                            setResepForm({
                              ...resepForm,
                              jumlah: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">
                          Estimasi Total
                        </label>
                        <div className="w-full p-2.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 font-mono text-sm text-right">
                          {resepForm.selected && resepForm.jumlah
                            ? formatRupiah(
                                resepForm.selected.harga * resepForm.jumlah,
                              )
                            : "Rp 0"}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">
                        Aturan Pakai (Signa){" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        list="signa-options"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-medium text-slate-800"
                        placeholder="Contoh: 3x1 Sesudah Makan"
                        value={resepForm.aturan}
                        onChange={(e) =>
                          setResepForm({ ...resepForm, aturan: e.target.value })
                        }
                        onKeyDown={(e) => e.key === "Enter" && handleAddResep()}
                      />
                      <datalist id="signa-options">
                        <option value="3x1 Sesudah Makan" />
                        <option value="2x1 Sesudah Makan" />
                        <option value="1x1 Sesudah Makan" />
                        <option value="3x1 Sebelum Makan" />
                        <option value="Pemakaian Luar (Oles)" />
                      </datalist>
                    </div>

                    <button
                      onClick={handleAddResep}
                      disabled={
                        !resepForm.selected ||
                        !resepForm.jumlah ||
                        !resepForm.aturan
                      }
                      className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-sm shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                    >
                      <Plus size={18} /> Tambahkan ke Resep
                    </button>
                  </div>
                </div>

                {/* RIGHT: TABEL RESEP */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-2">
                    <div className="flex items-center gap-2">
                      <Receipt className="text-slate-400" size={18} />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                        Daftar Resep
                      </h3>
                    </div>
                    {resepList.length > 0 && (
                      <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                        {resepList.length} Item
                      </span>
                    )}
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
                        <tr>
                          <th className="px-4 py-3 w-10 text-center">No</th>
                          <th className="px-4 py-3">Nama Obat</th>
                          <th className="px-4 py-3 w-20 text-center">Jml</th>
                          <th className="px-4 py-3 w-24">Satuan</th>
                          <th className="px-4 py-3">Aturan Pakai</th>
                          <th className="px-4 py-3 text-right">Subtotal</th>
                          <th className="px-4 py-3 w-12 text-center"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {resepList.length > 0 ? (
                          resepList.map((item, idx) => (
                            <tr
                              key={idx}
                              className="hover:bg-slate-50 transition-colors"
                            >
                              <td className="px-4 py-3 text-center text-slate-500">
                                {idx + 1}
                              </td>
                              <td className="px-4 py-3 font-bold text-slate-800">
                                {item.nama}
                                <div className="text-[10px] font-mono text-slate-400 font-normal">
                                  {item.kode}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-center font-bold text-slate-700">
                                {item.jumlah}
                              </td>
                              <td className="px-4 py-3 text-slate-500 text-xs">
                                {item.satuan}
                              </td>
                              <td className="px-4 py-3">
                                <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-bold border border-blue-100">
                                  {item.aturan}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right font-medium text-slate-500">
                                {formatRupiah(item.subtotal)}
                              </td>
                              <td className="px-4 py-3 text-center">
                                <button
                                  onClick={() => handleRemoveResep(idx)}
                                  className="text-slate-300 hover:text-red-500 transition-colors"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td
                              colSpan="7"
                              className="px-4 py-12 text-center text-slate-400 italic bg-slate-50/50"
                            >
                              Belum ada obat yang ditambahkan.
                            </td>
                          </tr>
                        )}
                      </tbody>
                      {resepList.length > 0 && (
                        <tfoot className="bg-slate-50 border-t border-slate-200">
                          <tr>
                            <td
                              colSpan="5"
                              className="px-4 py-3 text-right font-bold text-slate-600 uppercase text-xs tracking-wider"
                            >
                              Grand Total Estimasi
                            </td>
                            <td className="px-4 py-3 text-right font-black text-slate-800 text-base">
                              {formatRupiah(
                                resepList.reduce(
                                  (acc, item) => acc + item.subtotal,
                                  0,
                                ),
                              )}
                            </td>
                            <td></td>
                          </tr>
                        </tfoot>
                      )}
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "bmhp" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {/* LEFT: FORM INPUT BMHP */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
                    <Package className="text-slate-400" size={18} />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                      Input Bahan Habis Pakai
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {/* Consumable Selector */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">
                        Nama Bahan / Alat{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        list="bmhp-options"
                        type="text"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-medium text-slate-800"
                        placeholder="Cari spuit, kasa, handscoon..."
                        value={bmhpForm.query}
                        onChange={handleBMHPChange}
                      />
                      <datalist id="bmhp-options">
                        {dataBMHP
                          .filter(
                            (item) =>
                              item.jenis === "BMHP" && item.status === "Aktif",
                          )
                          .map((item) => (
                            <option
                              key={item.id}
                              value={item.nama}
                            >{`${item.nama} (${item.satuan}) - Stok Tersedia`}</option>
                          ))}
                      </datalist>
                      {bmhpForm.selected && (
                        <p className="text-xs text-slate-500 mt-1">
                          Kode:{" "}
                          <span className="font-mono font-bold">
                            {bmhpForm.selected.kode}
                          </span>{" "}
                          • Harga:{" "}
                          <span className="font-bold text-slate-700">
                            {formatRupiah(bmhpForm.selected.harga)}
                          </span>{" "}
                          / {bmhpForm.selected.satuan}
                        </p>
                      )}
                    </div>

                    {/* Quantity Input */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">
                        Jumlah Pemakaian <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="1"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-bold text-slate-800"
                        placeholder="0"
                        value={bmhpForm.jumlah}
                        onChange={(e) =>
                          setBmhpForm({ ...bmhpForm, jumlah: e.target.value })
                        }
                        onKeyDown={(e) => e.key === "Enter" && handleAddBMHP()}
                      />
                    </div>

                    <button
                      onClick={handleAddBMHP}
                      disabled={!bmhpForm.selected || !bmhpForm.jumlah}
                      className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-sm shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                    >
                      <PackagePlus size={18} /> Tambah Bahan
                    </button>
                  </div>
                </div>

                {/* RIGHT: TABEL PEMAKAIAN */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-2">
                    <div className="flex items-center gap-2">
                      <Receipt className="text-slate-400" size={18} />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                        Daftar Pemakaian Bahan
                      </h3>
                    </div>
                    {bmhpList.length > 0 && (
                      <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                        {bmhpList.length} Item
                      </span>
                    )}
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
                        <tr>
                          <th className="px-4 py-3 w-10 text-center">No</th>
                          <th className="px-4 py-3">Nama Bahan</th>
                          <th className="px-4 py-3 w-20 text-center">Jml</th>
                          <th className="px-4 py-3 w-24">Satuan</th>
                          <th className="px-4 py-3 text-right">Harga</th>
                          <th className="px-4 py-3 text-right">Subtotal</th>
                          <th className="px-4 py-3 w-12 text-center"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {bmhpList.length > 0 ? (
                          bmhpList.map((item, idx) => (
                            <tr
                              key={idx}
                              className="hover:bg-slate-50 transition-colors"
                            >
                              <td className="px-4 py-3 text-center text-slate-500">
                                {idx + 1}
                              </td>
                              <td className="px-4 py-3 font-bold text-slate-800">
                                {item.nama}
                                <div className="text-[10px] font-mono text-slate-400 font-normal">
                                  {item.kode}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-center font-bold text-slate-700">
                                {item.jumlah}
                              </td>
                              <td className="px-4 py-3 text-slate-500 text-xs">
                                {item.satuan}
                              </td>
                              <td className="px-4 py-3 text-right text-slate-500">
                                {formatRupiah(item.harga)}
                              </td>
                              <td className="px-4 py-3 text-right font-medium text-slate-700">
                                {formatRupiah(item.subtotal)}
                              </td>
                              <td className="px-4 py-3 text-center">
                                <button
                                  onClick={() => handleRemoveBMHP(idx)}
                                  className="text-slate-300 hover:text-red-500 transition-colors"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td
                              colSpan="7"
                              className="px-4 py-12 text-center text-slate-400 italic bg-slate-50/50"
                            >
                              Belum ada bahan yang ditambahkan.
                            </td>
                          </tr>
                        )}
                      </tbody>
                      {bmhpList.length > 0 && (
                        <tfoot className="bg-slate-50 border-t border-slate-200">
                          <tr>
                            <td
                              colSpan="5"
                              className="px-4 py-3 text-right font-bold text-slate-600 uppercase text-xs tracking-wider"
                            >
                              Total Biaya Bahan
                            </td>
                            <td className="px-4 py-3 text-right font-black text-slate-800 text-base">
                              {formatRupiah(
                                bmhpList.reduce(
                                  (acc, item) => acc + item.subtotal,
                                  0,
                                ),
                              )}
                            </td>
                            <td></td>
                          </tr>
                        </tfoot>
                      )}
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab !== "anamnesis" &&
              activeTab !== "diagnosa" &&
              activeTab !== "resep" &&
              activeTab !== "bmhp" && (
                <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                  <p className="text-lg font-medium">
                    Content for {tabs.find((t) => t.id === activeTab)?.label}
                  </p>
                  <p className="text-sm mt-2">
                    Module implementation pending...
                  </p>
                </div>
              )}

            {/* Action Buttons Footer */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex justify-between items-center">
              <Button variant="outline" onClick={() => navigate(-1)}>
                <X className="w-4 h-4 mr-2" />
                Batal
              </Button>

              <div className="flex flex-col items-end">
                {warning && (
                  <p className="text-sm text-red-600 mb-2 flex items-center animate-in fade-in">
                    <AlertCircle className="inline w-4 h-4 mr-1.5" />
                    {warning}
                  </p>
                )}
                <Button
                  variant="primary"
                  onClick={isLastTab ? handleSave : handleNext}
                >
                  {isLastTab ? (
                    <>
                      <Save size={16} className="mr-2" /> Selesaikan Pemeriksaan
                    </>
                  ) : (
                    <>
                      Lanjutkan ke {nextTab?.label || ""}
                      <ArrowRight className="ml-2" size={16} />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </main>

        {/* Success & Action Modal (FR-Save) */}
        <Modal
          isOpen={isSuccessModalOpen}
          onClose={() => setIsSuccessModalOpen(false)}
          title="Pemeriksaan Selesai"
          maxWidth="max-w-3xl"
          footer={
            <div className="flex justify-between w-full gap-4">
              <Button
                variant="outline"
                onClick={() => navigate("/poliklinik")}
                className="border-slate-300 text-slate-600"
              >
                Kembali ke Dashboard
              </Button>
              <Button
                variant="primary"
                onClick={() => navigate("/poliklinik")} // Mock next patient
              >
                Pasien Selanjutnya
              </Button>
            </div>
          }
        >
          <div className="flex flex-col items-center text-center mb-8 pt-4">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-sm animate-in zoom-in duration-300">
              <CheckCircle size={40} strokeWidth={3} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Pemeriksaan Selesai
            </h2>
            <p className="text-slate-500 max-w-md">
              Data rekam medis atas nama{" "}
              <span className="font-bold text-slate-800">
                {visit.pasien.nama}
              </span>{" "}
              berhasil disimpan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {[
              {
                label: "Cetak Resep",
                icon: FileText,
                color: "text-blue-600",
                bg: "bg-blue-50",
                action: "resep",
              },
              {
                label: "Resume Medis",
                icon: ClipboardList,
                color: "text-emerald-600",
                bg: "bg-emerald-50",
                action: "resume",
              },
              {
                label: "Surat Sakit",
                icon: FileSignature,
                color: "text-amber-600",
                bg: "bg-amber-50",
                action: "surat-sakit",
              },
              {
                label: "Cetak Rujukan",
                icon: Send,
                color: "text-purple-600",
                bg: "bg-purple-50",
                action: "rujukan",
              },
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (item.action === "resep") {
                    handlePrint();
                  } else if (item.action === "resume") {
                    handlePrintResume();
                  } else if (item.action === "surat-sakit") {
                    handlePrintSuratSakit();
                  } else if (item.action === "rujukan") {
                    handlePrintRujukan();
                  } else {
                    alert(
                      `Fungsi untuk "${item.label}" belum diimplementasikan.`,
                    );
                  }
                }}
                className="flex flex-col items-center justify-center p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all group"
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
      </div>

      {/* Hidden Print Component */}
      <div className="print-only">
        <div ref={componentRef}>
          <ResepDocument
            visit={visit}
            resepList={resepList}
            doctorName={visit?.dokter?.nama}
            doctorSip={visit?.dokter?.sip}
          />
        </div>
      </div>

      <div className="print-only">
        <div ref={resumeRef}>
          <ResumeMedisDocument visit={visit} />
        </div>
      </div>

      <div style={{ display: "none" }}>
        <div ref={sickLeaveRef}>
          <SuratSakitDocument />
        </div>
      </div>

      <div style={{ display: "none" }}>
        <div ref={rujukanRef}>
          <SuratRujukanDocument />
        </div>
      </div>
    </>
  );
};

export default PemeriksaanPage;
