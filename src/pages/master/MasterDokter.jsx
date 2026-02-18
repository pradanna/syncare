import React, { useState } from "react";
import { UserCog, Plus, Stethoscope, Filter, Building2 } from "lucide-react";
import Button from "../../components/ui/Button";
import DataTable from "../../components/ui/DataTable"; // Pakai DataTable
import Modal from "../../components/ui/Modal";
import ModalConfirm from "../../components/ui/ModalConfirm"; // Pakai Modal Confirm
import { dataDokter } from "../../data/mockDoctors"; // Asumsi data dummy sudah ada
import { useNavigate } from "react-router-dom";
import SearchInput from "../../components/ui/SearchInput";
import SelectInput from "../../components/ui/SelectInput";
import SelectActive from "../../components/ui/SelectActive";

const MasterDokter = () => {
  const navigate = useNavigate();

  // State
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSpec, setFilterSpec] = useState("Umum");
  const [filterStatus, setFilterStatus] = useState("Aktif");
  const [filterPoli, setFilterPoli] = useState("");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // add | edit

  // Delete State
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // Form State
  const initialForm = {
    id: null,
    nama: "",
    spesialisasi: "Umum",
    sip: "",
    str: "", // Tambahan sesuai standar
    satuSehatId: "",
    phone: "",
    status: "Aktif",
  };
  const [formData, setFormData] = useState(initialForm);

  // Filtering
  const filteredData = dataDokter.filter(
    (doc) =>
      doc.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.sip.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // --- Handlers ---
  const handleAdd = () => {
    setModalMode("add");
    setFormData(initialForm);
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setModalMode("edit");
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setItemToDelete(item);
    setIsDeleteOpen(true);
  };

  const handleDetail = (item) => {
    navigate(`/master/dokter/${item.id}`);
  };

  // --- Definisi Kolom DataTable ---
  const columns = [
    {
      header: "Dokter",
      render: (item) => (
        <div className="flex items-center gap-3">
          <img
            src={item.foto || "https://ui-avatars.com/api/?name=" + item.nama}
            alt={item.nama}
            className="w-10 h-10 rounded-full border border-slate-200 object-cover"
          />
          <div>
            <div className="font-bold text-slate-800">{item.nama}</div>
            <div className="text-xs text-slate-500">{item.email}</div>
          </div>
        </div>
      ),
    },
    {
      header: "Spesialisasi",
      render: (item) => (
        <div className="flex items-center gap-2 text-slate-700 font-medium">
          <Stethoscope size={14} className="text-primary" />
          {item.spesialisasi}
        </div>
      ),
    },
    {
      header: "Legalitas (SIP / SSH)",
      render: (item) => (
        <div>
          <div className="text-slate-600 font-mono text-xs font-bold">
            {item.sip}
          </div>
          <div className="text-[10px] text-emerald-600 font-medium mt-0.5">
            SSH: {item.satuSehatId}
          </div>
        </div>
      ),
    },
    {
      header: "Status",
      className: "text-center",
      render: (item) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1
          ${
            item.status === "Aktif"
              ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
              : "bg-slate-100 text-slate-500 border border-slate-200"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${item.status === "Aktif" ? "bg-emerald-500" : "bg-slate-400"}`}
          ></span>
          {item.status}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <UserCog className="text-primary" /> Master Dokter
          </h1>
          <p className="text-slate-500 text-sm">
            Kelola data tenaga medis dan legalitas praktik.
          </p>
        </div>
        <Button variant="primary" onClick={handleAdd}>
          <Plus size={18} className="mr-2" /> Tambah Dokter
        </Button>
      </div>

      {/* Implementasi DataTable (Jauh lebih bersih!) */}
      <DataTable
        data={filteredData}
        columns={columns}
        itemsPerPage={5}
        onDetail={handleDetail}
        onEdit={handleEdit}
        onDelete={handleDelete}
        filter={
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4">
              <SearchInput
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari Nama Dokter, Nomor SIP atau ID SatuSehat..."
              />

              <SelectInput
                icon={Stethoscope}
                placeholder="Semua Spesialisasi"
                options={[
                  "Umum",
                  "Gigi",
                  "Anak",
                  "Penyakit Dalam",
                  "Jantung",
                  "Mata",
                ]}
                value={filterSpec}
                onChange={(e) => setFilterSpec(e.target.value)}
                className="w-full md:w-56"
              />

              <SelectInput
                icon={Building2} // Ikon gedung medis yang clean
                placeholder="Semua Poli / Unit"
                // Data options sebaiknya diambil dari dataPoli yang kita buat di mockPoli.js
                options={[
                  { label: "Poli Umum", value: "1" },
                  { label: "Poli Gigi & Mulut", value: "2" },
                  { label: "Poli KIA / KB", value: "3" },
                  { label: "Poli Spesialis Anak", value: "4" },
                  { label: "Laboratorium", value: "7" },
                ]}
                value={filterPoli} // State filter poli di parent
                onChange={(e) => setFilterPoli(e.target.value)}
                className="w-full md:w-60" // Sedikit lebih lebar karena nama poli bisa panjang
              />

              {/* Filter Status */}
              <SelectInput
                icon={Filter}
                placeholder="Semua Status"
                options={["Aktif", "Non-Aktif"]}
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full md:w-44"
              />
            </div>
          </div>
        }
      />

      {/* Modal Form */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={
          modalMode === "add" ? "Registrasi Dokter Baru" : "Update Data Dokter"
        }
        maxWidth="max-w-4xl" // Modal lebar untuk layout 2 kolom
        footer={
          <div className="flex justify-end gap-3 w-full">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button variant="primary" className="px-10">
              {modalMode === "add" ? "Simpan Data Dokter" : "Simpan Perubahan"}
            </Button>
          </div>
        }
      >
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* KOLOM KIRI: Identitas & Kontak */}
            <div className="md:col-span-6 space-y-5">
              <div className="pt-2  border-slate-200">
                <SelectActive
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.checked ? "Aktif" : "Non-Aktif",
                    })
                  }
                />
                <p className="text-[10px] text-slate-400 mt-2 italic">
                  * Dokter non-aktif tidak akan muncul pada pilihan pendaftaran
                  poli.
                </p>
              </div>

              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b pb-2">
                Identitas & Kontak
              </h4>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Nama Dokter (Lengkap dengan Gelar)
                </label>
                <input
                  type="text"
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  placeholder="Contoh: dr. Aris Setiawan, Sp.A"
                  value={formData.nama}
                  onChange={(e) =>
                    setFormData({ ...formData, nama: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Spesialisasi / Poli Utama
                </label>
                <select
                  className="w-full p-2.5 border border-slate-300 rounded-lg bg-white outline-none focus:border-primary"
                  value={formData.spesialisasi}
                  onChange={(e) =>
                    setFormData({ ...formData, spesialisasi: e.target.value })
                  }
                >
                  <option value="">-- Pilih Poli --</option>
                  <option value="Umum">Dokter Umum</option>
                  <option value="Gigi">Dokter Gigi</option>
                  <option value="Anak">Spesialis Anak</option>
                  <option value="Dalam">Spesialis Penyakit Dalam</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Kontak Dokter (WhatsApp/HP)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">
                    +62
                  </span>
                  <input
                    type="text"
                    className="w-full pl-12 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    placeholder="8123456..."
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* KOLOM KANAN: Legalitas & Status */}
            <div className="md:col-span-6">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 h-full space-y-5">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2">
                  Legalitas & Integrasi
                </h4>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Nomor SIP (Izin Praktik)
                  </label>
                  <input
                    type="text"
                    className="w-full p-2.5 border border-slate-300 rounded-lg bg-white focus:border-primary outline-none shadow-sm"
                    placeholder="Contoh: 445/001/SIP-DS/VIII/2023"
                    value={formData.sip}
                    onChange={(e) =>
                      setFormData({ ...formData, sip: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5 flex justify-between">
                    ID Practitioner SatuSehat
                    <span className="text-[10px] text-emerald-600 font-black tracking-tighter bg-emerald-50 px-1.5 rounded border border-emerald-100 italic">
                      TERINTEGRASI
                    </span>
                  </label>
                  <input
                    type="text"
                    className="w-full p-2.5 border border-slate-300 rounded-lg bg-white font-mono text-sm focus:border-primary outline-none"
                    placeholder="Contoh: P00012345678"
                    value={formData.satuSehatId}
                    onChange={(e) =>
                      setFormData({ ...formData, satuSehatId: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      </Modal>

      {/* Modal Confirm Delete */}
      <ModalConfirm
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={() => setIsDeleteOpen(false)}
        title="Hapus Dokter?"
        message={`Apakah Anda yakin ingin menghapus data ${itemToDelete?.nama}?`}
      />
    </div>
  );
};

export default MasterDokter;
