import React, { useState } from "react";
import {
  Pill,
  Syringe,
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  Eye,
} from "lucide-react";
import Button from "../../components/ui/Button";
import SoftButton from "../../components/dashboard/SoftButton";
import Modal from "../../components/ui/Modal";
import ModalConfirm from "../../components/ui/ModalConfirm"; // Asumsi sudah ada
import { dataObat, dataBMHP } from "../../data/mockObat";
import { formatRupiah } from "../../utils/formatters";
import DataTable from "../../components/ui/DataTable";
import SelectActive from "../../components/ui/SelectActive";
import SearchInput from "../../components/ui/SearchInput";

const MasterObat = () => {
  const [activeTab, setActiveTab] = useState("obat"); // 'obat' or 'bmhp'
  const [searchTerm, setSearchTerm] = useState("");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");

  // Delete State
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // Form State
  const initialForm = {
    id: null,
    kode: "AUTO-GEN",
    nama: "",
    jenis: "Obat", // Obat or BMHP
    golongan: "Bebas",
    kategori: "Generik",
    satuan: "Tablet",
    harga: 0,
    status: "Aktif",
  };
  const [formData, setFormData] = useState(initialForm);

  // Logic Data Filtering
  const currentData = activeTab === "obat" ? dataObat : dataBMHP;
  const filteredData = currentData.filter(
    (item) =>
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kode.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Handlers
  const handleAdd = () => {
    setModalMode("add");
    setFormData({
      ...initialForm,
      jenis: activeTab === "obat" ? "Obat" : "BMHP",
    });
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

  // State untuk Detail
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleShowDetail = (item) => {
    setSelectedItem(item);
    setIsDetailOpen(true);
  };

  //   TABLE
  const columns = [
    {
      header: `Informasi ${activeTab === "obat" ? "Obat" : "BMHP"}`,
      // 1. Contoh Render Custom: Nama (tebal) & Kode (kecil) dalam 1 kolom
      render: (item) => (
        <div>
          <div className="font-bold text-slate-800">{item.nama}</div>
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-tighter">
            {item.kode}
          </div>
        </div>
      ),
    },
    // 2. Kolom Kondisional (Hanya muncul jika Tab Obat)
    ...(activeTab === "obat"
      ? [
          {
            header: "Golongan / Kategori",
            // INI SOLUSI PERMINTAANMU: 1 Kolom, 2 Data (Golongan & Kategori)
            render: (item) => (
              <div className="flex flex-col gap-1.5 items-start">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border 
            ${
              item.golongan === "Keras" || item.golongan === "Narkotika"
                ? "bg-red-50 text-red-600 border-red-100"
                : item.golongan === "Bebas Terbatas"
                  ? "bg-blue-50 text-blue-600 border-blue-100"
                  : "bg-emerald-50 text-emerald-600 border-emerald-100"
            }`}
                >
                  {item.golongan}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 uppercase">
                  {item.kategori}
                </span>
              </div>
            ),
          },
        ]
      : []),
    {
      header: "Satuan",
      accessor: "satuan", // Ambil langsung string dari data['satuan']
      className: "text-center",
    },
    {
      header: "Harga Jual",
      className: "text-right font-black",
      render: (item) => formatRupiah(item.harga), // Format Rupiah
    },
    {
      header: "Status",
      className: "text-center",
      render: (item) => (
        <span
          className={`px-2 py-1 rounded-full text-[10px] font-bold border 
          ${item.status === "Aktif" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-slate-100 text-slate-400 border-slate-200"}`}
        >
          {item.status}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Header & Tab Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className={`p-3 rounded-xl transition-colors ${activeTab === "obat" ? "bg-primary/10 text-primary" : "bg-purple-50 text-purple-600"}`}
          >
            {activeTab === "obat" ? <Pill size={28} /> : <Syringe size={28} />}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Master{" "}
              {activeTab === "obat" ? "Obat & Farmasi" : "Bahan Medis (BMHP)"}
            </h1>
            <p className="text-slate-500 text-sm">
              {activeTab === "obat"
                ? "Kelola data obat, golongan, dan harga jual."
                : "Kelola inventori bahan habis pakai."}
            </p>
          </div>
        </div>
        <Button variant="primary" onClick={handleAdd}>
          <Plus size={18} className="mr-2" /> Tambah{" "}
          {activeTab === "obat" ? "Obat" : "BMHP"}
        </Button>
      </div>

      {/* 2. Tab Navigation */}
      <div className="flex border-b border-slate-200 gap-8">
        <button
          onClick={() => setActiveTab("obat")}
          className={`pb-3 font-bold text-sm transition-all border-b-2 flex items-center gap-2 ${activeTab === "obat" ? "border-primary text-primary" : "border-transparent text-slate-400 hover:text-slate-600"}`}
        >
          <Pill size={16} /> DAFTAR OBAT
        </button>
        <button
          onClick={() => setActiveTab("bmhp")}
          className={`pb-3 font-bold text-sm transition-all border-b-2 flex items-center gap-2 ${activeTab === "bmhp" ? "border-purple-500 text-purple-600" : "border-transparent text-slate-400 hover:text-slate-600"}`}
        >
          <Syringe size={16} /> DATA BMHP
        </button>
      </div>

      {/* 3. Data Table & Filter */}
      <DataTable
        data={filteredData}
        columns={columns}
        itemsPerPage={5}
        onDetail={(item) => handleShowDetail(item)}
        onEdit={(item) => handleEdit(item)}
        onDelete={(item) => handleDelete(item)}
        filter={
          <div className="w-full md:w-80">
            <SearchInput
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Cari nama, kode, atau kandungan ${activeTab}...`}
            />
          </div>
        }
      />

      {/* DETAIL MODAL */}
      <Modal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title={`Detail Informasi ${selectedItem?.jenis}`}
        maxWidth="max-w-md"
      >
        {selectedItem && (
          <div className="space-y-6">
            {/* Header Detail: Nama & Kode */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={`p-2 rounded-lg ${selectedItem.jenis === "Obat" ? "bg-primary/10 text-primary" : "bg-purple-100 text-purple-600"}`}
                >
                  {selectedItem.jenis === "Obat" ? (
                    <Pill size={20} />
                  ) : (
                    <Syringe size={20} />
                  )}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Identitas {selectedItem.jenis}
                </span>
              </div>
              <h3 className="text-xl font-black text-slate-800 leading-tight">
                {selectedItem.nama}
              </h3>
              <p className="font-mono text-sm text-primary mt-1">
                {selectedItem.kode}
              </p>
            </div>

            {/* Grid Informasi Utama */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 border border-slate-100 rounded-lg">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                  Satuan
                </p>
                <p className="text-sm font-bold text-slate-700">
                  {selectedItem.satuan}
                </p>
              </div>
              <div className="p-3 border border-slate-100 rounded-lg">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                  Harga Billing
                </p>
                <p className="text-sm font-black text-slate-800">
                  {formatRupiah(selectedItem.harga)}
                </p>
              </div>
            </div>

            {/* Klasifikasi (FR-03) - Hanya muncul jika jenisnya OBAT */}
            {selectedItem.jenis === "Obat" && (
              <div className="space-y-3">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b pb-2">
                  Klasifikasi Obat
                </h4>
                <div className="flex flex-wrap gap-2">
                  <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg">
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">
                      Golongan
                    </p>
                    <p
                      className={`text-xs font-black uppercase ${selectedItem.golongan === "Keras" ? "text-red-600" : "text-emerald-600"}`}
                    >
                      {selectedItem.golongan}
                    </p>
                  </div>
                  <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg">
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">
                      Kategori
                    </p>
                    <p className="text-xs font-black uppercase text-slate-700">
                      {selectedItem.kategori}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Layanan Terkait (FR-03) */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b pb-2">
                Unit Layanan
              </h4>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-200"></div>
                <span className="text-sm font-bold text-slate-700">
                  Tersedia di Rawat Jalan
                </span>
              </div>
              <div className="flex items-center gap-2 opacity-30">
                <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                <span className="text-sm font-medium text-slate-500 italic">
                  Rawat Inap (Not Set)
                </span>
              </div>
            </div>

            <div className="pt-4 flex justify-end border-t border-slate-100">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => setIsDetailOpen(false)}
              >
                Tutup Detail
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* 5. MODAL FORM */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={
          modalMode === "add"
            ? `Tambah ${activeTab === "obat" ? "Obat" : "BMHP"} Baru`
            : "Edit Data"
        }
        maxWidth="max-w-4xl"
        footer={
          <div className="flex justify-end gap-3 w-full">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button variant="primary" className="px-8">
              Simpan Data
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* KOLOM KIRI: Informasi Dasar (FR-02) */}
          <div className="md:col-span-6 space-y-5">
            {/* Status Toggle (Custom Style) */}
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
                * Obat yang non-aktif tidak bisa digunakan.
              </p>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                Nama {activeTab === "obat" ? "Obat" : "BMHP"}
              </label>
              <input
                type="text"
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                placeholder={
                  activeTab === "obat"
                    ? "Contoh: Amoxicillin 500mg"
                    : "Contoh: Spuit 3cc"
                }
                value={formData.nama}
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Kode Item
                </label>
                <input
                  type="text"
                  className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-100 text-slate-500 font-mono text-sm cursor-not-allowed"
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
                  <option value="Tablet">Tablet</option>
                  <option value="Strip">Strip</option>
                  <option value="Botol">Botol</option>
                  <option value="Ampul">Ampul</option>
                  <option value="Pcs">Pcs</option>
                  <option value="Box">Box</option>
                  <option value="Tube">Tube</option>
                </select>
              </div>
            </div>

            {/* Harga Satuan */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                Harga Jual Satuan (Billing)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                  Rp
                </span>
                <input
                  type="number"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-bold text-slate-800"
                  value={formData.harga}
                  onChange={(e) =>
                    setFormData({ ...formData, harga: e.target.value })
                  }
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                * Harga ini yang akan muncul otomatis di modul Kasir.
              </p>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5  tracking-tight">
                Tersedia Untuk Layanan
              </label>
              <div className="grid grid-cols-2 gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
                <label className="flex items-center gap-2 px-3 py-2 bg-white rounded-md border border-slate-200 cursor-pointer hover:bg-teal-50 hover:border-primary transition-all">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-primary"
                    defaultChecked
                  />
                  <span className="text-xs font-bold text-slate-600">
                    Rawat Jalan
                  </span>
                </label>
                <label className="flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-md border border-slate-200 cursor-not-allowed opacity-60">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-slate-400"
                    disabled
                  />
                  <span className="text-xs font-bold text-slate-400">
                    Rawat Inap
                  </span>
                </label>
              </div>
              <p className="text-[10px] text-slate-400 mt-1 italic">
                * Saat ini sistem baru mendukung layanan Rawat Jalan.
              </p>
            </div>
          </div>

          {/* KOLOM KANAN: Detail Spesifik (FR-03) */}
          <div className="md:col-span-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 h-full">
              {/* JIKA TAB OBAT */}
              {activeTab === "obat" && (
                <div className="space-y-6">
                  <h4 className="font-black text-xs text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2">
                    Klasifikasi Obat (FR-03)
                  </h4>

                  {/* Golongan Obat */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Golongan Obat
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {["Bebas", "Bebas Terbatas", "Keras", "Narkotika"].map(
                        (gol) => (
                          <label
                            key={gol}
                            className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all
                            ${
                              formData.golongan === gol
                                ? "bg-white border-primary shadow-md ring-1 ring-primary"
                                : "bg-slate-100 border-transparent hover:bg-white hover:border-slate-200"
                            }`}
                          >
                            <input
                              type="radio"
                              name="golongan"
                              className="sr-only"
                              checked={formData.golongan === gol}
                              onChange={() =>
                                setFormData({ ...formData, golongan: gol })
                              }
                            />
                            <div
                              className={`w-3 h-3 rounded-full mr-3 
                                ${
                                  gol === "Keras" || gol === "Narkotika"
                                    ? "bg-red-500"
                                    : gol === "Bebas Terbatas"
                                      ? "bg-blue-500"
                                      : "bg-emerald-500"
                                }`}
                            ></div>
                            <span className="text-sm font-bold text-slate-700">
                              Obat {gol}
                            </span>
                            {formData.golongan === gol && (
                              <div className="ml-auto text-primary text-xs font-black">
                                ✓
                              </div>
                            )}
                          </label>
                        ),
                      )}
                    </div>
                  </div>

                  {/* Kategori (Generik/Paten) */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Kategori
                    </label>
                    <div className="flex bg-slate-200 p-1 rounded-lg">
                      {["Generik", "Paten"].map((kat) => (
                        <button
                          key={kat}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, kategori: kat })
                          }
                          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all
                                    ${
                                      formData.kategori === kat
                                        ? "bg-white text-slate-800 shadow-sm"
                                        : "text-slate-500 hover:text-slate-700"
                                    }`}
                        >
                          {kat.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* JIKA TAB BMHP */}
              {activeTab === "bmhp" && (
                <div className="space-y-4 flex flex-col items-center justify-center h-full text-center opacity-60">
                  <Syringe size={48} className="text-slate-300 mb-2" />
                  <p className="text-sm text-slate-500 font-medium">
                    BMHP tidak memerlukan klasifikasi golongan obat.
                    <br />
                    Pastikan satuan dan harga sudah sesuai.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Modal>

      {/* 6. Modal Confirm Delete */}
      <ModalConfirm
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={() => {
          console.log("Deleted", itemToDelete);
          setIsDeleteOpen(false);
        }}
        title="Hapus Data Inventori?"
        message={`Anda yakin ingin menghapus "${itemToDelete?.nama}"? Data yang dihapus tidak dapat dipulihkan.`}
      />
    </div>
  );
};

export default MasterObat;
