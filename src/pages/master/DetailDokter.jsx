import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  User,
  Calendar,
  History,
  ArrowLeft,
  Clock,
  Save,
  AlertCircle,
  Phone,
  FileText,
  CheckCircle,
  Stethoscope,
  Plus,
  Trash2,
} from "lucide-react";
import Button from "../../components/ui/Button";
import { dataDokter } from "../../data/mockDoctors";

const DetailDokter = () => {
  const { id } = useParams(); // Ambil ID dari URL
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("jadwal"); // Default ke Jadwal biar langsung kerja
  const [jadwal, setJadwal] = useState([
    {
      hari: "Senin",
      poliId: "1",
      jamMulai: "08:00",
      jamSelesai: "12:00",
      kuota: 20,
    },
  ]);

  // Cari data dokter berdasarkan ID dari URL
  const doctor = dataDokter.find((d) => d.id == id) || dataDokter[0];

  const handleAddSesi = () => {
    // Kita push object baru dengan nilai default agar user tidak mengetik dari nol
    const newSesi = {
      hari: "Senin", // Default Hari
      poliId: "", // Default Kosong (Wajib pilih)
      jamMulai: "08:00", // Default Jam Pagi
      jamSelesai: "12:00",
      kuota: 10, // Default Kuota
    };
    setJadwal([...jadwal, newSesi]);
  };

  // 3. HANDLER: UPDATE SESI
  const handleUpdateSesi = (index, field, value) => {
    const newJadwal = [...jadwal]; // Copy array agar state immutability terjaga
    newJadwal[index][field] = value;
    setJadwal(newJadwal);
  };

  // 4. HANDLER: HAPUS SESI
  const handleRemoveSesi = (index) => {
    // Filter array, buang item di index yang dipilih
    const newJadwal = jadwal.filter((_, i) => i !== index);
    setJadwal(newJadwal);
  };

  // 5. HANDLER: SIMPAN (VALIDASI FR-04)
  const handleSave = () => {
    // Validasi 1: Cek kelengkapan data
    const isIncomplete = jadwal.some(
      (item) => !item.poliId || !item.jamMulai || !item.jamSelesai,
    );
    if (isIncomplete) {
      alert("Gagal Simpan: Pastikan semua Poli dan Jam Praktik telah diisi.");
      return;
    }

    // Validasi 2: Cek Bentrok Jadwal (Sederhana)
    // Logika: Cek apakah ada jadwal di HARI yang sama dengan jam yang TUMPANG TINDIH
    let isOverlap = false;
    for (let i = 0; i < jadwal.length; i++) {
      for (let j = i + 1; j < jadwal.length; j++) {
        if (jadwal[i].hari === jadwal[j].hari) {
          // Jika hari sama, cek jam
          if (
            (jadwal[i].jamMulai >= jadwal[j].jamMulai &&
              jadwal[i].jamMulai < jadwal[j].jamSelesai) ||
            (jadwal[j].jamMulai >= jadwal[i].jamMulai &&
              jadwal[j].jamMulai < jadwal[i].jamSelesai)
          ) {
            isOverlap = true;
            break;
          }
        }
      }
    }

    if (isOverlap) {
      alert("Gagal Simpan: Terdeteksi jadwal bentrok di hari yang sama!");
      return;
    }

    console.log("Menyimpan Jadwal Valid:", jadwal);
    alert("Berhasil! Jadwal praktik dokter telah diperbarui.");
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER PROFILE (Ringkasan) */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <User size={120} />
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-start relative z-10">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} className="text-slate-500" />
          </button>

          <img
            src={
              doctor.foto ||
              `https://ui-avatars.com/api/?name=${doctor.nama}&background=0D9488&color=fff`
            }
            alt="Dokter"
            className="w-20 h-20 rounded-full border-4 border-slate-50 shadow-sm"
          />

          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-800">
                {doctor.nama}
              </h1>
              <span
                className={`px-3 py-0.5 rounded-full text-xs font-bold border 
                        ${doctor.status === "Aktif" ? "bg-emerald-100 text-emerald-700 border-emerald-200" : "bg-slate-100 text-slate-500"}`}
              >
                {doctor.status}
              </span>
            </div>
            <p className="text-slate-500 font-medium flex items-center gap-2 mt-1">
              {doctor.spesialisasi}
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span className="font-mono text-xs bg-slate-100 px-1 rounded text-slate-500">
                SIP: {doctor.sip}
              </span>
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline">Edit Profil</Button>
          </div>
        </div>
      </div>

      {/* 2. TAB NAVIGATION */}
      <div className="border-b border-slate-200">
        <div className="flex gap-8">
          {[
            { id: "profil", label: "Profil Lengkap", icon: FileText },
            { id: "jadwal", label: "Jadwal Praktik", icon: Calendar },
            { id: "riwayat", label: "Riwayat Pasien", icon: History },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 text-sm font-bold flex items-center gap-2 transition-all border-b-2 
                    ${
                      activeTab === tab.id
                        ? "border-primary text-primary"
                        : "border-transparent text-slate-400 hover:text-slate-600"
                    }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. TAB CONTENT */}
      <div className="min-h-[400px]">
        {/* TAB 1: PROFIL (Read Only FR-02) */}
        {activeTab === "profil" && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 border-b pb-2 mb-4">
                Informasi Personal
              </h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-slate-500 font-medium">Nama Lengkap</div>
                <div className="col-span-2 font-bold text-slate-800">
                  {doctor.nama}
                </div>

                <div className="text-slate-500 font-medium">Spesialisasi</div>
                <div className="col-span-2 font-bold text-slate-800">
                  {doctor.spesialisasi}
                </div>

                <div className="text-slate-500 font-medium">No. Handphone</div>
                <div className="col-span-2 font-bold text-slate-800 flex items-center gap-2">
                  <Phone size={14} /> {doctor.phone}
                </div>

                <div className="text-slate-500 font-medium">Email</div>
                <div className="col-span-2 font-bold text-slate-800">
                  {doctor.email}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 border-b pb-2 mb-4">
                Legalitas & Sistem
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="text-xs text-slate-500 uppercase font-bold mb-1">
                    Nomor SIP
                  </div>
                  <div className="font-mono font-bold text-slate-700">
                    {doctor.sip}
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="text-xs text-slate-500 uppercase font-bold mb-1">
                    Nomor STR
                  </div>
                  <div className="font-mono font-bold text-slate-700">
                    {doctor.str}
                  </div>
                </div>
                <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                  <div className="text-xs text-emerald-600 uppercase font-bold mb-1 flex items-center gap-1">
                    <CheckCircle size={12} /> ID SatuSehat
                  </div>
                  <div className="font-mono font-bold text-emerald-800">
                    {doctor.satuSehatId}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: JADWAL & RELASI POLI (FR-03 & FR-04) */}
        {activeTab === "jadwal" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div>
                <h3 className="font-bold text-slate-800">
                  Manajemen Sesi Praktik
                </h3>
                <p className="text-xs text-slate-500">
                  Atur jadwal dokter di berbagai poli (Multi-Session Support)
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={handleAddSesi} // Panggil Handler Add
              >
                <Plus size={16} className="mr-1" /> Tambah Sesi
              </Button>
            </div>

            <div className="space-y-3">
              {jadwal.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
                  <Calendar className="mx-auto text-slate-300 mb-2" size={40} />
                  <p className="text-sm text-slate-400 font-bold">
                    Belum ada jadwal aktif
                  </p>
                  <p className="text-xs text-slate-400">
                    Klik "Tambah Sesi" untuk memulai pengaturan
                  </p>
                </div>
              ) : (
                jadwal.map((item, index) => (
                  <div
                    key={index}
                    className="group bg-white p-4 rounded-xl border border-slate-200 hover:border-primary/50 transition-all shadow-sm flex flex-col md:flex-row md:items-center gap-4 relative"
                  >
                    {/* Nomor Urut Kecil */}
                    <div className="absolute top-2 left-2 text-[10px] text-slate-300 font-bold">
                      #{index + 1}
                    </div>

                    {/* Input Hari */}
                    <div className="w-full md:w-32">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-1">
                        Hari
                      </label>
                      <select
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none"
                        value={item.hari}
                        onChange={(e) =>
                          handleUpdateSesi(index, "hari", e.target.value)
                        }
                      >
                        {[
                          "Senin",
                          "Selasa",
                          "Rabu",
                          "Kamis",
                          "Jumat",
                          "Sabtu",
                          "Minggu",
                        ].map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Input Poli (Wajib FR-03) */}
                    <div className="w-full md:flex-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-1">
                        Lokasi Poli
                      </label>
                      <select
                        className={`w-full p-2 border rounded-lg text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20
                                            ${!item.poliId ? "bg-red-50 border-red-200 text-red-600" : "bg-slate-50 border-slate-200"}`}
                        value={item.poliId}
                        onChange={(e) =>
                          handleUpdateSesi(index, "poliId", e.target.value)
                        }
                      >
                        <option value="">-- Pilih Poli --</option>
                        {/* Nanti ini map dari Master Poli */}
                        <option value="1">Poli Umum</option>
                        <option value="2">Poli Anak A</option>
                        <option value="3">Poli Gigi</option>
                      </select>
                    </div>

                    {/* Input Jam */}
                    <div className="w-full md:w-auto flex gap-2 items-end">
                      <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase mb-1">
                          Mulai
                        </label>
                        <input
                          type="time"
                          className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold outline-none focus:border-primary"
                          value={item.jamMulai}
                          onChange={(e) =>
                            handleUpdateSesi(index, "jamMulai", e.target.value)
                          }
                        />
                      </div>
                      <span className="mb-3 text-slate-300 font-bold">-</span>

                      <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase mb-1">
                          Selesai
                        </label>
                        <input
                          type="time"
                          className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold outline-none focus:border-primary"
                          value={item.jamSelesai}
                          onChange={(e) =>
                            handleUpdateSesi(
                              index,
                              "jamSelesai",
                              e.target.value,
                            )
                          }
                        />
                      </div>
                    </div>

                    {/* Input Kuota */}
                    <div className="w-20">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-1">
                        Kuota
                      </label>
                      <input
                        type="number"
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-center outline-none focus:border-primary"
                        value={item.kuota}
                        onChange={(e) =>
                          handleUpdateSesi(index, "kuota", e.target.value)
                        }
                      />
                    </div>

                    {/* Garis Pembatas Vertikal Soft */}
                    <div className="hidden md:block w-px h-10 bg-slate-100 mx-2"></div>

                    {/* Tombol Hapus */}
                    <button
                      onClick={() => handleRemoveSesi(index)}
                      className="p-2 mt-4 md:mt-0 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Hapus Sesi Ini"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {jadwal.length > 0 && (
              <div className="flex justify-end pt-6 border-t border-slate-100">
                <Button variant="primary" className="px-8" onClick={handleSave}>
                  <Save size={18} className="mr-2" /> Simpan Perubahan Jadwal
                </Button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: RIWAYAT PASIEN (Placeholder) */}
        {activeTab === "riwayat" && (
          <div className="bg-white p-12 rounded-xl border border-slate-200 border-dashed flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="bg-slate-50 p-4 rounded-full mb-4">
              <History size={40} className="text-slate-300" />
            </div>
            <h3 className="font-bold text-slate-700 text-lg">
              Belum Ada Riwayat Pelayanan
            </h3>
            <p className="text-slate-500 max-w-md mx-auto mt-2">
              Dokter ini belum menangani pasien. Data kunjungan pasien akan
              muncul otomatis di sini setelah modul Pendaftaran aktif.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailDokter;
