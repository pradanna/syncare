import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Database,
  Filter,
  Banknote,
  MoreHorizontal,
  Eye,
  Tag,
  Layers,
  Building2,
  Globe,
} from "lucide-react";

// Components & Utils
import Button from "../../components/ui/Button";
import SoftButton from "../../components/dashboard/SoftButton";
import Modal from "../../components/ui/Modal";
import { formatRupiah } from "../../utils/formatters";
import { dataTarif } from "../../data/mockTarif";
import ModalConfirm from "../../components/ui/ModalConfirm";
import DataTable from "../../components/ui/DataTable";
import SearchInput from "../../components/ui/SearchInput";
import SelectInput from "../../components/ui/SelectInput";
import { dataPoli } from "../../data/mockPoli";
import SelectActive from "../../components/ui/SelectActive";

const MasterTarif = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterKategori, setFilterKategori] = useState("");
  const [filterSatuan, setFilterSatuan] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [modalMode, setModalMode] = useState("add"); // "add" atau "edit"
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    id: null,
    kode: "AUTO-GEN",
    nama: "",
    kategori: "Konsultasi",
    satuan: "",
    status: "Aktif",
    harga: { bpjs: 0, reguler: 0, eksekutif: 0 },
  });

  // Fungsi untuk buka modal tambah
  const handleAdd = () => {
    setModalMode("add");
    setFormData({
      id: null,
      kode: "AUTO-GEN",
      nama: "",
      kategori: "Konsultasi",
      satuan: "",
      status: "Aktif",
      harga: { bpjs: 0, reguler: 0, eksekutif: 0 },
    });
    setIsModalOpen(true);
  };

  // Fungsi untuk buka modal edit
  const handleEdit = (tarif) => {
    setModalMode("edit");
    setFormData(tarif); // Isi form dengan data yang dipilih
    setIsModalOpen(true);
  };

  //   MODAL DETAIL
  const [selectedTarif, setSelectedTarif] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const handleShowDetail = (tarif) => {
    setSelectedTarif(tarif);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setSelectedTarif(null);
    setIsDetailOpen(false);
  };

  //   CONFIRM DELETE
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [dataToDelete, setDataToDelete] = useState(null);

  const handleDeleteClick = (tarif) => {
    setDataToDelete(tarif);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    // Logic hapus data (Soft Delete)
    console.log("Menghapus data:", dataToDelete.kode);

    // Simulasi loading
    setTimeout(() => {
      setIsDeleteModalOpen(false);
      setDataToDelete(null);
    }, 1000);
  };

  const getPoliName = (id) => {
    const poli = dataPoli.find((p) => p.id.toString() === id.toString());
    return poli ? poli.nama : "Poli Tidak Diketahui";
  };

  // --- Filtering Logic ---
  const filteredData = dataTarif.filter((item) => {
    const matchSearch =
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchKategori = !filterKategori || item.kategori === filterKategori;
    const matchSatuan = !filterSatuan || item.satuan === filterSatuan;
    const matchStatus = !filterStatus || item.status === filterStatus;

    return matchSearch && matchKategori && matchSatuan && matchStatus;
  });

  const columns = [
    {
      header: "Kode & Nama Layanan",
      render: (item) => (
        <div>
          <div className="font-bold text-slate-800">{item.nama}</div>
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-tighter">
            {item.kode}
          </div>
        </div>
      ),
    },
    {
      header: "Kategori",
      render: (item) => (
        <span
          className={`px-2.5 py-0.5 rounded text-[10px] font-black border uppercase
            ${
              item.kategori === "Konsultasi"
                ? "bg-blue-50 text-blue-700 border-blue-100"
                : item.kategori === "Tindakan"
                  ? "bg-purple-50 text-purple-700 border-purple-100"
                  : "bg-orange-50 text-orange-700 border-orange-100"
            }`}
        >
          {item.kategori}
        </span>
      ),
    },
    {
      header: "Tarif Reguler",
      className: "text-right font-black text-slate-700",
      render: (item) => formatRupiah(item.harga.reguler),
    },
    {
      header: "Satuan",
      className: "text-center text-slate-500 font-medium",
      accessor: "satuan",
    },
    {
      header: "Status",
      className: "text-center",
      render: (item) => (
        <span
          className={`px-2 py-1 rounded-full text-[10px] font-bold border 
            ${item.status === "Aktif" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-slate-100 text-slate-400 border-slate-200"}`}
        >
          {item.status.toUpperCase()}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Header Page */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Banknote className="text-primary" /> Master Tarif & Layanan
          </h1>
          <p className="text-slate-500 text-sm">
            Kelola harga tindakan medis dan konsultasi.
          </p>
        </div>
        <Button variant="primary" onClick={handleAdd}>
          <Plus size={18} className="mr-2" /> Tambah Tarif Baru
        </Button>
      </div>

      {/* 2. Unified Panel (DataTable + Integrated Filters) */}
      <DataTable
        data={filteredData}
        columns={columns}
        itemsPerPage={10}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onDetail={handleShowDetail}
        // Filter Panel terintegrasi sesuai jalan tengah
        filter={
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row gap-3">
              <SearchInput
                className="lg:w-80"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari nama layanan atau kode..."
              />

              <SelectInput
                icon={Tag}
                placeholder="Kategori"
                options={["Konsultasi", "Tindakan", "Obat"]}
                value={filterKategori}
                onChange={(e) => setFilterKategori(e.target.value)}
                className="w-full lg:w-44"
              />
              <SelectInput
                icon={Layers}
                placeholder="Satuan"
                options={["Jasa", "Tindakan", "Test"]}
                value={filterSatuan}
                onChange={(e) => setFilterSatuan(e.target.value)}
                className="w-full lg:w-36"
              />
              <SelectInput
                icon={Filter}
                placeholder="Status"
                options={["Aktif", "Non-Aktif"]}
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full lg:w-36"
              />
            </div>
          </div>
        }
      />

      {/* 4. Modal Form (Input Harga Bertingkat) */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalMode === "add" ? "Tambah Tarif Baru" : "Edit Data Tarif"}
        maxWidth="max-w-4xl"
        footer={
          <div className="flex justify-end gap-3 w-full">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button variant="primary" className="px-10">
              {modalMode === "add" ? "Simpan Tarif Baru" : "Simpan Perubahan"}
            </Button>
          </div>
        }
      >
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* KOLOM KIRI: INFO DASAR */}
            <div className="md:col-span-5 space-y-5">
              <div className="flex flex-col gap-4">
                {/* Status dipindah ke sini agar menyatu dengan form tapi tetap menonjol */}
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
                    * Layanan non-aktif tidak bisa digunakan.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Nama Layanan
                  </label>
                  <input
                    type="text"
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="Contoh: Konsultasi Dokter"
                    value={formData.nama}
                    onChange={(e) =>
                      setFormData({ ...formData, nama: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Kode Tarif
                  </label>
                  <input
                    type="text"
                    className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-100 cursor-not-allowed text-slate-500 font-mono text-sm"
                    value={formData.kode}
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Satuan
                  </label>
                  <select
                    className="w-full p-2.5 border border-slate-300 rounded-lg bg-white text-sm outline-none focus:border-primary"
                    value={formData.satuan}
                    onChange={(e) =>
                      setFormData({ ...formData, satuan: e.target.value })
                    }
                  >
                    <option value="Jasa">Jasa</option>
                    <option value="Tindakan">Tindakan</option>
                    <option value="Test">Test</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Kategori
                </label>
                <div className="flex gap-2">
                  {["Konsultasi", "Tindakan", "Obat"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, kategori: cat })
                      }
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all
                  ${
                    formData.kategori === cat
                      ? "bg-primary border-primary text-white shadow-md"
                      : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                  }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Unit Layanan Terkait
                </label>
                <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  {["Poli Umum", "Poli Gigi", "Poli Anak", "IGD"].map(
                    (poli) => (
                      <label
                        key={poli}
                        className="flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer hover:text-primary"
                      >
                        <input
                          type="checkbox"
                          className="accent-primary w-4 h-4"
                        />
                        {poli}
                      </label>
                    ),
                  )}
                </div>
                <p className="text-[10px] text-slate-400 mt-2 italic">
                  * Centang satu atau lebih poli yang menggunakan layanan ini.
                </p>
              </div>
            </div>

            {/* KOLOM KANAN: SKEMA HARGA */}
            <div className="md:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h4 className="font-black text-xs text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <div className="h-px flex-1 bg-slate-200"></div>
                Skema Harga Per Kategori
                <div className="h-px flex-1 bg-slate-200"></div>
              </h4>

              <div className="space-y-5">
                {/* BPJS */}
                <div
                  className={`transition-all duration-300 ${formData.harga_aktif?.bpjs ? "opacity-100" : "opacity-70"}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span
                      className={`text-sm font-black ${formData.harga_aktif?.bpjs ? "text-emerald-700" : "text-slate-400"}`}
                    >
                      1. BPJS KESEHATAN
                    </span>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-[10px] font-bold ${formData.harga_aktif?.bpjs ? "text-emerald-600" : "text-slate-400"}`}
                      >
                        {formData.harga_aktif?.bpjs
                          ? "TARIF AKTIF"
                          : "NON-AKTIF"}
                      </span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={formData.harga_aktif?.bpjs}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              harga_aktif: {
                                ...formData.harga_aktif,
                                bpjs: e.target.checked,
                              },
                            })
                          }
                        />
                        <div className="w-11 h-6 bg-slate-300 rounded-full peer peer-checked:bg-emerald-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full shadow-inner"></div>
                      </label>
                    </div>
                  </div>
                  <div className="relative group">
                    <span
                      className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold transition-colors ${formData.harga_aktif?.bpjs ? "text-slate-400" : "text-slate-300"}`}
                    >
                      Rp
                    </span>
                    <input
                      type="number"
                      disabled={!formData.harga_aktif?.bpjs}
                      className={`w-full pl-12 pr-4 py-3 rounded-xl font-bold transition-all border-2 outline-none
                  ${
                    formData.harga_aktif?.bpjs
                      ? "bg-white border-emerald-100 text-slate-800 focus:border-emerald-500 shadow-sm"
                      : "bg-slate-200 border-dashed border-slate-300 text-slate-400 cursor-not-allowed"
                  }`}
                      value={formData.harga.bpjs}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          harga: { ...formData.harga, bpjs: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>

                {/* REGULER (UTAMA) */}
                <div className="bg-white p-4 rounded-2xl border-2 border-primary/30 shadow-md relative group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-black text-primary uppercase">
                      2. Pasien Reguler
                    </span>
                    <span className="text-[10px] bg-primary text-white px-2 py-0.5 rounded-full font-black">
                      Wajib Aktif
                    </span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-1 top-1/2 -translate-y-1/2 text-primary/30 text-xl font-black italic">
                      Rp
                    </span>
                    <input
                      type="number"
                      className="w-full pl-10 pr-4 py-2 text-2xl font-black text-slate-800 outline-none bg-transparent"
                      value={formData.harga.reguler}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          harga: { ...formData.harga, reguler: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>

                {/* EKSEKUTIF */}
                <div
                  className={`transition-all duration-300 ${formData.harga_aktif?.eksekutif ? "opacity-100" : "opacity-70"}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span
                      className={`text-sm font-black ${formData.harga_aktif?.eksekutif ? "text-amber-600" : "text-slate-400"}`}
                    >
                      3. EKSEKUTIF / VIP
                    </span>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-[10px] font-bold ${formData.harga_aktif?.eksekutif ? "text-amber-600" : "text-slate-400"}`}
                      >
                        {formData.harga_aktif?.eksekutif
                          ? "TARIF AKTIF"
                          : "NON-AKTIF"}
                      </span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={formData.harga_aktif?.eksekutif}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              harga_aktif: {
                                ...formData.harga_aktif,
                                eksekutif: e.target.checked,
                              },
                            })
                          }
                        />
                        <div className="w-11 h-6 bg-slate-300 rounded-full peer peer-checked:bg-amber-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full shadow-inner"></div>
                      </label>
                    </div>
                  </div>
                  <div className="relative">
                    <span
                      className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold transition-colors ${formData.harga_aktif?.eksekutif ? "text-slate-400" : "text-slate-300"}`}
                    >
                      Rp
                    </span>
                    <input
                      type="number"
                      disabled={!formData.harga_aktif?.eksekutif}
                      className={`w-full pl-12 pr-4 py-3 rounded-xl font-bold transition-all border-2 outline-none
                  ${
                    formData.harga_aktif?.eksekutif
                      ? "bg-white border-amber-100 text-slate-800 focus:border-amber-500 shadow-sm"
                      : "bg-slate-200 border-dashed border-slate-300 text-slate-400 cursor-not-allowed"
                  }`}
                      value={formData.harga.eksekutif}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          harga: {
                            ...formData.harga,
                            eksekutif: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Detail Rincian Tarif"
      >
        {selectedTarif && (
          <div className="space-y-6">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">
                Layanan
              </p>
              <h4 className="text-lg font-bold text-slate-800">
                {selectedTarif.nama}
              </h4>
              <p className="text-sm text-primary font-mono">
                {selectedTarif.kode}
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-sm text-slate-700">
                Harga Berdasarkan Kategori:
              </h5>

              {/* Row BPJS */}
              <div className="flex justify-between items-center p-3 rounded-lg border border-slate-100">
                <span className="font-medium text-slate-600">
                  BPJS Kesehatan
                </span>
                <span className="font-bold text-emerald-600">
                  {selectedTarif.harga.bpjs === 0
                    ? "Covered / Rp 0"
                    : formatRupiah(selectedTarif.harga.bpjs)}
                </span>
              </div>

              {/* Row Reguler */}
              <div className="flex justify-between items-center p-3 rounded-lg border-2 border-primary/20 bg-primary/5">
                <span className="font-bold text-primary">Pasien Reguler</span>
                <span className="font-black text-primary">
                  {formatRupiah(selectedTarif.harga.reguler)}
                </span>
              </div>

              {/* Row Eksekutif */}
              <div className="flex justify-between items-center p-3 rounded-lg border border-slate-100">
                <span className="font-medium text-slate-600">
                  Pasien Eksekutif
                </span>
                <span className="font-bold text-amber-600">
                  {formatRupiah(selectedTarif.harga.eksekutif)}
                </span>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Button variant="primary" onClick={() => setIsDetailOpen(false)}>
                Tutup
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* MODAL DETAIL TARIF */}
      <Modal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Informasi Detail Tarif"
        maxWidth="max-w-md"
      >
        {selectedTarif && (
          <div className="space-y-6 p-1">
            {/* 1. Profil Layanan - Border diperhalus, Shadow dibuang agar tidak bertumpuk */}
            <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-300">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-500 uppercase tracking-widest">
                  {selectedTarif.kode}
                </span>
                <span
                  className={`text-[10px] font-black px-2.5 py-0.5 rounded-full 
            ${selectedTarif.status === "Aktif" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}
                >
                  {selectedTarif.status.toUpperCase()}
                </span>
              </div>
              <h3 className="text-xl font-black text-slate-800 leading-tight">
                {selectedTarif.nama}
              </h3>
              <p className="text-sm text-slate-600 mt-2 flex items-center gap-2 font-medium">
                <span className="text-primary/80 font-bold">
                  {selectedTarif.kategori}
                </span>
                <span className="text-slate-300">•</span>
                <span>{selectedTarif.satuan}</span>
              </p>
            </div>

            {/* 2. Relasi Poli - Border Divider diperhalus */}
            <div>
              <h4 className="text-[10px] font-black text-black uppercase tracking-widest mb-3 flex items-center gap-3">
                Unit Layanan Terkait
                <div className="h-px flex-1 bg-slate-100"></div>
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-white text-slate-700 text-xs font-bold rounded-lg border border-slate-200 flex items-center gap-2 shadow-sm">
                  <Building2 size={14} className="text-primary" />
                  {getPoliName(selectedTarif.poliId)}
                </span>
              </div>
            </div>

            {/* 3. Skema Harga - Border tebal diganti border tipis & subtle background */}
            <div>
              <h4 className="text-[10px] font-black text-black uppercase tracking-widest mb-3">
                Rincian Harga
              </h4>
              <div className="space-y-2.5">
                {/* BPJS - Border Emerald tipis */}
                <div className="flex justify-between items-center p-4 rounded-xl bg-emerald-50/30 border border-emerald-300">
                  <span className="text-xs font-bold text-slate-600">
                    BPJS Kesehatan
                  </span>
                  <span className="font-black text-emerald-700 text-base">
                    {selectedTarif.harga.bpjs === 0
                      ? "GRATIS"
                      : formatRupiah(selectedTarif.harga.bpjs)}
                  </span>
                </div>

                {/* REGULER - Fokus pada teks, bukan border tebal */}
                <div className="flex justify-between items-center p-4 rounded-xl bg-white border border-slate-300 shadow-sm">
                  <span className="text-xs font-bold text-slate-700">
                    Pasien Reguler
                  </span>
                  <span className="font-black text-slate-900 text-lg">
                    {formatRupiah(selectedTarif.harga.reguler)}
                  </span>
                </div>

                {/* EKSEKUTIF - Border Amber tipis */}
                <div className="flex justify-between items-center p-4 rounded-xl bg-amber-50/30 border border-amber-300">
                  <span className="text-xs font-bold text-slate-600">
                    Eksekutif / VIP
                  </span>
                  <span className="font-black text-amber-700 text-base">
                    {formatRupiah(selectedTarif.harga.eksekutif)}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              {/* Tombol dengan border minimalis */}
              <button
                className="w-full py-3 text-slate-500 font-bold text-sm hover:text-slate-800 transition-colors"
                onClick={() => setIsDetailOpen(false)}
              >
                Tutup Detail
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Konfirmasi */}
      <ModalConfirm
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Data Tarif?"
        message={`Apakah Anda yakin ingin menghapus "${dataToDelete?.nama}"? Data yang dihapus tidak dapat dipulihkan.`}
        isLoading={false}
      />
    </div>
  );
};

export default MasterTarif;
