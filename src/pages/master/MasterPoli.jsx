import React, { useState } from "react";
import { Hospital, Plus, Stethoscope, Banknote, Filter } from "lucide-react";
import Button from "../../components/ui/Button";
import DataTable from "../../components/ui/DataTable"; // Component Reusable
import Modal from "../../components/ui/Modal";
import ModalConfirm from "../../components/ui/ModalConfirm";
import { dataPoli } from "../../data/mockPoli"; // Import Data Mock
import SearchInput from "../../components/ui/SearchInput";
import SelectActive from "../../components/ui/SelectActive";

const MasterPoli = () => {
  // State
  const [searchTerm, setSearchTerm] = useState("");
  const [localData, setLocalData] = useState(dataPoli); // State lokal agar bisa simulasi delete

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // Form State
  const initialForm = {
    id: null,
    kode: "",
    nama: "",
    deskripsi: "",
    status: "Aktif",
  };
  const [formData, setFormData] = useState(initialForm);

  // --- Filtering ---
  const filteredData = localData.filter(
    (item) =>
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kode.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // --- Actions ---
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

  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setIsDeleteOpen(true);
  };

  const confirmDelete = () => {
    // Simulasi hapus data dari state lokal
    setLocalData((prev) => prev.filter((item) => item.id !== itemToDelete.id));
    setIsDeleteOpen(false);
    setItemToDelete(null);
  };

  // --- Columns Definition for DataTable ---
  const columns = [
    {
      header: "Informasi Poli (FR-02)",
      render: (item) => (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-slate-800 text-base">
              {item.nama}
            </span>
            <span className="text-[10px] font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 border border-slate-200">
              {item.kode}
            </span>
          </div>
          <p
            className="text-xs text-slate-500 line-clamp-1 max-w-xs"
            title={item.deskripsi}
          >
            {item.deskripsi}
          </p>
        </div>
      ),
    },
    {
      header: "Statistik Relasi",
      render: (item) => (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
          <div
            className="flex items-center gap-1.5 text-xs font-medium text-slate-600"
            title="Jumlah Dokter"
          >
            <Stethoscope size={14} className="text-blue-500" />
            {item.dokterCount} Dokter
          </div>
          <div
            className="flex items-center gap-1.5 text-xs font-medium text-slate-600"
            title="Jumlah Layanan Tarif"
          >
            <Banknote size={14} className="text-emerald-500" />
            {item.tarifCount} Layanan
          </div>
        </div>
      ),
    },
    {
      header: "Status",
      className: "text-center",
      render: (item) => (
        <span
          className={`px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider inline-block min-w-[80px] text-center
          ${
            item.status === "Aktif"
              ? "bg-emerald-50 text-emerald-600 border-emerald-100"
              : "bg-slate-50 text-slate-400 border-slate-200"
          }`}
        >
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
            <Hospital className="text-primary" /> Master Poli
          </h1>
          <p className="text-slate-500 text-sm">
            Kelola unit layanan dan deskripsi poli.
          </p>
        </div>

        <Button variant="primary" onClick={handleAdd}>
          <Plus size={18} className="mr-2" /> Tambah Poli
        </Button>
      </div>

      {/* IMPLEMENTASI DATA TABLE */}
      <DataTable
        data={filteredData}
        columns={columns}
        itemsPerPage={5} // Coba ubah ini jadi 5 untuk melihat pagination bekerja dengan 12 data mock
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        filter={
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4">
              <div className="w-full md:w-80">
                <SearchInput
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Cari Poli, Kode, atau Layanan..."
                />
              </div>

              <div className="w-full md:w-auto flex items-center gap-2">
                <div className="relative w-full md:w-auto">
                  <Filter
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={16}
                  />
                  <select className="w-full md:w-auto pl-9 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer">
                    <option value="">Semua Status</option>
                    <option value="Aktif">Aktif</option>
                    <option value="Non-Aktif">Non-Aktif</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* Modal Form */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalMode === "add" ? "Tambah Poli Baru" : "Edit Data Poli"}
        maxWidth="max-w-lg"
      >
        <form className="space-y-4">
          <SelectActive
            value={formData.status}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.checked ? "Aktif" : "Non-Aktif",
              })
            }
          />

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Kode Poli
            </label>
            <input
              type="text"
              className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary uppercase font-mono"
              placeholder="Contoh: POL-THT"
              value={formData.kode}
              onChange={(e) =>
                setFormData({ ...formData, kode: e.target.value.toUpperCase() })
              }
              disabled={modalMode === "edit"}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Nama Poli
            </label>
            <input
              type="text"
              className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"
              placeholder="Contoh: Poli THT"
              value={formData.nama}
              onChange={(e) =>
                setFormData({ ...formData, nama: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Deskripsi
            </label>
            <textarea
              className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary h-24 resize-none"
              placeholder="Deskripsi layanan..."
              value={formData.deskripsi}
              onChange={(e) =>
                setFormData({ ...formData, deskripsi: e.target.value })
              }
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button variant="primary">Simpan</Button>
          </div>
        </form>
      </Modal>

      {/* Modal Confirm Delete */}
      <ModalConfirm
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={confirmDelete}
        title="Hapus Poli?"
        message={`Yakin ingin menghapus ${itemToDelete?.nama}?`}
      />
    </div>
  );
};

export default MasterPoli;
