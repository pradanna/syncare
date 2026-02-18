import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Search,
  User,
  Calendar,
  MapPin,
  CreditCard,
  Building2,
  Stethoscope,
  ArrowLeft,
  Save,
  Phone,
  ArrowRightLeft,
  CheckCircle,
  ChevronDown,
} from "lucide-react";
import Button from "../../components/ui/Button";
import SelectInput from "../../components/ui/SelectInput";
import { mockPatients } from "../../data/mockPasien";

// Mock Data Pasien

const PasienLamaForm = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("nama");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [visitData, setVisitData] = useState({
    poli: "",
    dokter: "",
    tipeKunjungan: "Kontrol",
    penjamin: "Umum",
    asalRujukan: "",
  });

  // Auto-fill logic from navigation state (e.g. from PasienBaruForm conflict)
  useEffect(() => {
    if (location.state?.nik) {
      const nikFromState = location.state.nik;
      setSearchType("nik");
      setSearchTerm(nikFromState);

      // Auto-select if exact match found
      const found = mockPatients.find((p) => p.nik === nikFromState);
      if (found) setSelectedPatient(found);
    }
  }, [location.state]);

  // Derived state for autocomplete results
  const filteredResults = searchTerm
    ? mockPatients.filter((p) => {
        const value = p[searchType] ? p[searchType].toLowerCase() : "";
        return value.includes(searchTerm.toLowerCase());
      })
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (filteredResults.length > 0) {
      handleSelectPatient(filteredResults[0]);
    }
  };

  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient);
    setSearchTerm(patient.nama);
    setShowDropdown(false);
  };

  // Handle Select Change (Robust Logic)
  const handleSelectChange = (name, input) => {
    let finalValue;
    // Cek apakah input adalah Event Object
    if (input && input.target && typeof input.target === "object") {
      finalValue = input.target.value;
    } else {
      finalValue = input;
    }
    setVisitData((prev) => ({ ...prev, [name]: finalValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedPatient) return;

    console.log("Mendaftarkan Pasien Lama:", {
      patient: selectedPatient,
      visit: visitData,
    });
    alert("Pendaftaran Berhasil! Antrian telah dicetak.");
    navigate("/pendaftaran");
  };

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const difference = Date.now() - birthDate.getTime();
    const ageDate = new Date(difference);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <User className="text-primary" /> Pendaftaran Pasien Lama
          </h1>
          <p className="text-slate-500 text-sm">
            Cari data pasien dan daftarkan kunjungan baru.
          </p>
        </div>
      </div>

      {/* Section 1: Smart Search Group */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <label className="block text-sm font-bold text-slate-700 mb-2">
          Cari Pasien
        </label>

        <div className="flex relative z-20">
          {/* Left: Criteria Select */}
          <div className="relative">
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="h-12 pl-4 pr-10 bg-slate-50 border border-slate-300 text-slate-700 text-sm font-bold rounded-l-xl border-r-0 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <option value="nama">Nama Pasien</option>
              <option value="norm">No. RM</option>
              <option value="nik">NIK</option>
            </select>
            <ChevronDown
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              size={16}
            />
          </div>

          {/* Middle: Input & Dropdown */}
          <div className="relative flex-1">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Search size={20} />
            </div>
            <input
              type="text"
              placeholder={`Cari data ${searchType === "nama" ? "pasien" : searchType === "norm" ? "No. RM" : "NIK"}...`}
              className="w-full h-12 pl-12 pr-4 border border-slate-300 rounded-none focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-base font-medium text-slate-700"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowDropdown(true);
                if (!e.target.value) setSelectedPatient(null);
              }}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              autoFocus
            />

            {/* Autocomplete Dropdown */}
            {showDropdown && searchTerm && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {filteredResults.length > 0 ? (
                  <ul className="max-h-60 overflow-y-auto">
                    {filteredResults.map((patient) => (
                      <li
                        key={patient.id}
                        onMouseDown={() => handleSelectPatient(patient)}
                        className="px-4 py-3 hover:bg-slate-50 cursor-pointer border-b border-slate-50 last:border-0 transition-colors group"
                      >
                        <div className="font-bold text-slate-800 group-hover:text-primary transition-colors">
                          {patient.nama}
                        </div>
                        <div className="text-xs text-slate-500 flex gap-3 mt-0.5">
                          <span className="font-mono font-medium bg-slate-100 px-1.5 rounded text-slate-600">
                            {patient.norm}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span>{patient.nik}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-6 text-center text-slate-400 text-sm italic">
                    Data tidak ditemukan
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Button */}
          <Button
            onClick={handleSearchSubmit}
            variant="primary"
            className="h-12 px-8 rounded-r-xl rounded-l-none shadow-none border-l-0"
          >
            Cari
          </Button>
        </div>
      </div>

      {/* Conditional Rendering based on Selection */}
      {selectedPatient && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Section 2: Patient Identity Card */}
          <div className="lg:col-span-4">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 h-full shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <User size={120} className="text-blue-600" />
              </div>

              <div className="relative z-10 space-y-6">
                <div>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">
                    Identitas Pasien
                  </p>
                  <h2 className="text-2xl font-black text-slate-900">
                    {selectedPatient.nama}
                  </h2>
                  <p className="text-3xl font-mono font-bold text-blue-700 mt-2">
                    {selectedPatient.norm}
                  </p>
                </div>

                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-center gap-3">
                    <Calendar size={16} className="text-blue-500" />
                    <span>
                      {selectedPatient.tglLahir} (
                      {calculateAge(selectedPatient.tglLahir)} Th)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <User size={16} className="text-blue-500" />
                    <span>{selectedPatient.gender}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={16} className="text-blue-500" />
                    <span>{selectedPatient.phone}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-blue-500 mt-0.5" />
                    <span>{selectedPatient.alamat}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-blue-200">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm bg-emerald-100/50 p-2 rounded-lg">
                    <CheckCircle size={16} /> Status Aktif
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Visit Registration Form */}
          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6"
            >
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4">
                Detail Kunjungan Baru
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Poli Tujuan
                  </label>
                  <SelectInput
                    icon={Building2}
                    name="poli"
                    value={visitData.poli}
                    onChange={(val) => handleSelectChange("poli", val)}
                    options={[
                      "Poli Umum",
                      "Poli Gigi",
                      "Poli Anak",
                      "Poli Kandungan",
                    ]}
                    placeholder="Pilih Poli..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Dokter Pemeriksa
                  </label>
                  <SelectInput
                    icon={Stethoscope}
                    name="dokter"
                    value={visitData.dokter}
                    onChange={(val) => handleSelectChange("dokter", val)}
                    options={[
                      "dr. Aris Setiawan",
                      "drg. Ratna Sari",
                      "dr. Citra Kirana, Sp.A",
                    ]}
                    placeholder="Pilih Dokter..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Tipe Kunjungan
                  </label>
                  <SelectInput
                    icon={ArrowRightLeft}
                    name="tipeKunjungan"
                    value={visitData.tipeKunjungan}
                    onChange={(val) => handleSelectChange("tipeKunjungan", val)}
                    options={["Kontrol", "Rujukan", "Darurat"]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Penjamin
                  </label>
                  <SelectInput
                    icon={CreditCard}
                    name="penjamin"
                    value={visitData.penjamin}
                    onChange={(val) => handleSelectChange("penjamin", val)}
                    options={["Umum", "BPJS Kesehatan", "Asuransi"]}
                  />
                </div>

                {visitData.tipeKunjungan === "Rujukan" && (
                  <div className="md:col-span-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">
                      Detail / Asal Rujukan
                    </label>
                    <input
                      type="text"
                      name="asalRujukan"
                      placeholder="Contoh: Puskesmas Gamping / Dr. Santoso..."
                      className="w-full p-3 border border-amber-200 bg-amber-50 rounded-xl focus:ring-2 focus:ring-amber-200 focus:border-amber-400 outline-none transition-all text-slate-800 placeholder:text-slate-400"
                      value={visitData.asalRujukan}
                      onChange={(e) => handleSelectChange("asalRujukan", e)}
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-6 border-t border-slate-100">
                <Button
                  type="submit"
                  variant="primary"
                  className="px-8 py-3 text-base shadow-lg shadow-emerald-200"
                >
                  <Save size={18} className="mr-2" /> Daftarkan Antrian
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PasienLamaForm;
