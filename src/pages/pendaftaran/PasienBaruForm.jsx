import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserPlus,
  Save,
  ArrowLeft,
  CreditCard,
  Building2,
  Calendar,
  Phone,
  MapPin,
  User,
  FileText,
  ArrowRightLeft,
  Stethoscope,
} from "lucide-react";
import Button from "../../components/ui/Button";
import SelectInput from "../../components/ui/SelectInput";
import Modal from "../../components/ui/Modal";

const PasienBaruForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nik: "",
    nama: "",
    tempatLahir: "",
    tglLahir: "",
    gender: "",
    alamat: "",
    phone: "",
    tipeKunjungan: "",
    poliTujuan: "",
    dokter: "",
    penjamin: "Umum",
    asalRujukan: "",
  });

  // NIK Validation State
  const [isNikModalOpen, setIsNikModalOpen] = useState(false);
  const [existingPatient, setExistingPatient] = useState(null);

  // Mock Data for NIK Check (SRD FR-02)
  const mockExistingPatients = [
    { nik: "1234567890123456", nama: "Budi Santoso" },
    { nik: "9876543210987654", nama: "Siti Aminah" },
  ];

  const handleNikBlur = (e) => {
    const nik = e.target.value;
    if (nik && nik.length === 16) {
      const found = mockExistingPatients.find((p) => p.nik === nik);
      if (found) {
        setExistingPatient(found);
        setIsNikModalOpen(true);
      }
    }
  };

  const handleConfirmExisting = () => {
    setIsNikModalOpen(false);
    navigate("/pendaftaran/lama", { state: { nik: existingPatient.nik } });
  };

  const handleCancelExisting = () => {
    setFormData((prev) => ({ ...prev, nik: "" }));
    setIsNikModalOpen(false);
    setExistingPatient(null);
  };

  // HandleChange KHUSUS untuk Input Biasa (Text, Date, Number)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Helper function untuk update Select (Opsional, atau pakai inline)
  const handleSelectChange = (name, input) => {
    let finalValue;

    // Cek 1: Apakah input ini adalah Event Object? (Punya target.value?)
    if (input && input.target && typeof input.target === "object") {
      finalValue = input.target.value;
    }
    // Cek 2: Jika bukan event, berarti itu value langsung (String)
    else {
      finalValue = input;
    }

    setFormData((prev) => ({ ...prev, [name]: finalValue }));

    // Debugging: Cek di console apa yang sebenarnya masuk
    console.log(`Mengubah ${name} menjadi:`, finalValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting:", formData);
    // Logic simpan ke backend
    alert("Data Pasien Berhasil Disimpan & Antrian Dicetak!");
    navigate("/pendaftaran");
  };

  return (
    <div className="mx-auto space-y-6 pb-10">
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
            <UserPlus className="text-primary" /> Registrasi Pasien Baru
          </h1>
          <p className="text-slate-500 text-sm">
            Lengkapi formulir identitas pasien dan detail kunjungan awal.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        {/* LEFT COLUMN: Data Pribadi (FR-01) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-5 border-b border-slate-100 pb-3">
              <User className="text-slate-400" size={20} />
              <h3 className="text-sm font-black text-slate-700 uppercase tracking-widest">
                Data Pribadi
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* No RM (Auto) */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  No. Rekam Medis
                </label>
                <input
                  type="text"
                  value="[AUTO-GENERATE]"
                  disabled
                  className="w-full p-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 font-mono font-bold text-sm cursor-not-allowed"
                />
              </div>

              {/* NIK with Validation */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  NIK (16 Digit)
                </label>
                <input
                  type="text"
                  name="nik"
                  maxLength={16}
                  placeholder="Masukkan NIK..."
                  className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono font-medium text-slate-800"
                  value={formData.nik}
                  onChange={handleChange}
                  onBlur={handleNikBlur}
                  required
                />
              </div>

              {/* Nama Lengkap */}
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Nama Lengkap (Sesuai KTP)
                </label>
                <input
                  type="text"
                  name="nama"
                  placeholder="Contoh: Budi Santoso"
                  className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium text-slate-800"
                  value={formData.nama}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Tempat & Tgl Lahir */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Tempat Lahir
                </label>
                <input
                  type="text"
                  name="tempatLahir"
                  placeholder="Kota kelahiran..."
                  className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-800"
                  value={formData.tempatLahir}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Tanggal Lahir
                </label>
                <input
                  type="date"
                  name="tglLahir"
                  className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-800"
                  value={formData.tglLahir}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Gender */}
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Jenis Kelamin
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <SelectInput
                    name="gender"
                    value={formData.gender}
                    onChange={(e) =>
                      handleSelectChange("gender", e.target.value)
                    }
                    options={["Laki-laki", "Perempuan"]}
                    placeholder="Pilih Jenis Kelamin"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Kontak & Penjamin */}
        <div className="lg:col-span-5 space-y-6">
          {/* Kontak & Alamat */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-5 border-b border-slate-100 pb-3">
              <MapPin className="text-slate-400" size={20} />
              <h3 className="text-sm font-black text-slate-700 uppercase tracking-widest">
                Kontak & Alamat
              </h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  No. Telepon / WhatsApp
                </label>
                <div className="relative">
                  <Phone
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="0812..."
                    className="w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-800"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Alamat Lengkap
                </label>
                <textarea
                  name="alamat"
                  rows={3}
                  placeholder="Jalan, RT/RW, Kelurahan, Kecamatan..."
                  className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none text-slate-800"
                  value={formData.alamat}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Kunjungan & Penjamin */}
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 mb-5 border-b border-slate-200 pb-3">
              <FileText className="text-slate-400" size={20} />
              <h3 className="text-sm font-black text-slate-700 uppercase tracking-widest">
                Informasi Kunjungan & Pembayaran
              </h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Tipe Kunjungan
                </label>
                <SelectInput
                  icon={ArrowRightLeft}
                  name="tipeKunjungan"
                  value={formData.tipeKunjungan}
                  onChange={(val) => handleSelectChange("tipeKunjungan", val)}
                  options={["Baru", "Kontrol", "Rujukan"]}
                />
              </div>

              {formData.tipeKunjungan === "Rujukan" && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Asal / No. Rujukan
                  </label>
                  <input
                    type="text"
                    name="asalRujukan"
                    placeholder="Contoh: Puskesmas Gamping / No. 12345"
                    className="w-full p-3 border border-amber-200 bg-amber-50 rounded-xl focus:ring-2 focus:ring-amber-200 focus:border-amber-400 outline-none transition-all text-slate-800 placeholder:text-slate-400"
                    value={formData.asalRujukan}
                    onChange={handleChange}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Poli Tujuan
                </label>
                <SelectInput
                  icon={Building2}
                  name="poliTujuan"
                  value={formData.poliTujuan}
                  onChange={(val) => handleSelectChange("poliTujuan", val)}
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
                  value={formData.dokter}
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
                  Penjamin / Cara Bayar
                </label>
                <SelectInput
                  icon={CreditCard}
                  name="penjamin"
                  value={formData.penjamin}
                  onChange={(val) => handleSelectChange("penjamin", val)}
                  options={["Umum", "BPJS Kesehatan", "Asuransi"]}
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="outline"
              className="px-6"
              onClick={() => navigate("/pendaftaran")}
            >
              Batal
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="px-6 shadow-lg shadow-emerald-200"
            >
              <Save size={18} className="mr-2" /> Simpan & Cetak Antrian
            </Button>
          </div>
        </div>
      </form>

      {/* NIK Validation Modal */}
      <Modal
        isOpen={isNikModalOpen}
        onClose={handleCancelExisting}
        title="Pasien Sudah Terdaftar"
        maxWidth="max-w-md"
        footer={
          <div className="flex justify-end gap-3 w-full">
            <Button variant="outline" onClick={handleCancelExisting}>
              Batal / Koreksi
            </Button>
            <Button variant="primary" onClick={handleConfirmExisting}>
              Gunakan Data Lama
            </Button>
          </div>
        }
      >
        <div className="text-slate-600">
          <p>
            NIK <span className="font-bold font-mono">{formData.nik}</span>{" "}
            sudah terdaftar atas nama{" "}
            <span className="font-bold">{existingPatient?.nama}</span>.
          </p>
          <p className="mt-2">
            Apakah Anda ingin beralih ke pendaftaran pasien lama?
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default PasienBaruForm;
