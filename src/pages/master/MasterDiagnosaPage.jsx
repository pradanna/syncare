import React, { useState, useMemo } from "react";
import { Stethoscope, Activity, Database, Edit, Plus } from "lucide-react";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import DataTable from "../../components/ui/DataTable";
import SearchInput from "../../components/ui/SearchInput";
import SelectActive from "../../components/ui/SelectActive";
import { mockDiagnoses } from "../../data/mockDiagnoses";

const MasterDiagnosaPage = () => {
  const [diagnoses, setDiagnoses] = useState(mockDiagnoses);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalMode, setModalMode] = useState("edit"); // 'add' or 'edit'

  // Stats Calculation
  const stats = useMemo(() => {
    return {
      total: diagnoses.length,
      active: diagnoses.filter((d) => d.isActive).length,
    };
  }, [diagnoses]);

  // Filter Logic
  const filteredData = useMemo(() => {
    return diagnoses.filter(
      (item) =>
        item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.name_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.name_id.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [diagnoses, searchTerm]);

  // Handlers
  const handleAdd = () => {
    setModalMode("add");
    setSelectedItem({
      code: "",
      name_en: "",
      name_id: "",
      isActive: true,
      is_custom: true, // Internal logic for manual entries
    });
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setModalMode("edit");
    setSelectedItem({ ...item });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (modalMode === "add") {
      if (!selectedItem.code || !selectedItem.name_id) {
        alert("Kode dan Nama Alias wajib diisi!");
        return;
      }
      if (diagnoses.some((d) => d.code === selectedItem.code)) {
        alert("Kode diagnosa sudah ada. Harap gunakan kode lain.");
        return;
      }
      setDiagnoses((prev) => [selectedItem, ...prev]);
    } else {
      setDiagnoses((prev) =>
        prev.map((item) =>
          item.code === selectedItem.code ? selectedItem : item,
        ),
      );
    }
    setIsModalOpen(false);
  };

  const handleToggleStatus = (code) => {
    setDiagnoses((prev) =>
      prev.map((item) =>
        item.code === code ? { ...item, isActive: !item.isActive } : item,
      ),
    );
  };

  // Table Columns
  const columns = [
    {
      header: "Kode ICD-10",
      accessor: "code",
      render: (item) => (
        <span className="px-2 py-1 rounded-md bg-slate-100 border border-slate-200 font-mono text-xs font-bold text-slate-700">
          {item.code}
        </span>
      ),
    },
    {
      header: "Nama Medis (WHO)",
      accessor: "name_en",
      className: "font-medium text-slate-700",
    },
    {
      header: "Nama Alias (Indonesia)",
      accessor: "name_id",
      render: (item) => (
        <span
          className={item.name_id ? "text-slate-800" : "text-slate-400 italic"}
        >
          {item.name_id || "- Belum ada alias -"}
        </span>
      ),
    },
    {
      header: "Status",
      accessor: "isActive",
      className: "text-center",
      render: (item) => (
        <div className="flex justify-center">
          <button
            onClick={() => handleToggleStatus(item.code)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              item.isActive ? "bg-emerald-500" : "bg-slate-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                item.isActive ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Header & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1 flex flex-col justify-center gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Stethoscope size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">
                Master Diagnosa
              </h1>
              <p className="text-slate-500 text-sm">
                Manajemen kode ICD-10 & Alias
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Database size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Total Kode
              </p>
              <p className="text-xl font-black text-slate-800">{stats.total}</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <Activity size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Kode Aktif
              </p>
              <p className="text-xl font-black text-slate-800">
                {stats.active}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Data Table & Filter */}
      <DataTable
        data={filteredData}
        columns={columns}
        itemsPerPage={10}
        onEdit={handleEdit}
        filter={
          <div className="w-full  flex justify-between items-center gap-4">
            <SearchInput
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari Kode (A00) atau Nama Penyakit..."
            />
            <Button
              variant="primary"
              onClick={handleAdd}
              className="w-full md:w-auto"
            >
              <Plus size={18} className="mr-2" /> Tambah Diagnosa Baru
            </Button>
          </div>
        }
      />

      {/* 3. Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={
          modalMode === "add" ? "Tambah Diagnosa Baru" : "Edit Data Diagnosa"
        }
        maxWidth="max-w-lg"
        footer={
          <div className="flex justify-end gap-3 w-full">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Simpan Perubahan
            </Button>
          </div>
        }
      >
        {selectedItem && (
          <div className="space-y-5">
            {modalMode === "add" ? (
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Kode Diagnosa <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-mono font-bold uppercase"
                  placeholder="Contoh: X-CUSTOM-01"
                  value={selectedItem.code}
                  onChange={(e) =>
                    setSelectedItem({
                      ...selectedItem,
                      code: e.target.value.toUpperCase(),
                    })
                  }
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  * Kode harus unik dan belum terdaftar di sistem.
                </p>
              </div>
            ) : (
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="flex justify-between items-start mb-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Kode ICD-10
                  </label>
                  <span className="px-2 py-0.5 bg-slate-200 text-slate-600 rounded text-xs font-mono font-bold">
                    Read-Only
                  </span>
                </div>
                <p className="text-lg font-black text-slate-800 font-mono">
                  {selectedItem.code}
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                Nama Medis (WHO Standard){" "}
                {modalMode === "add" && (
                  <span className="text-slate-400 font-normal text-xs">
                    (Opsional)
                  </span>
                )}
              </label>
              <input
                type="text"
                className={`w-full p-2.5 border border-slate-200 rounded-lg ${modalMode === "edit" ? "bg-slate-100 text-slate-500 cursor-not-allowed" : "focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"}`}
                value={selectedItem.name_en}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, name_en: e.target.value })
                }
                disabled={modalMode === "edit"}
                placeholder={
                  modalMode === "add" ? "Nama medis internasional..." : ""
                }
              />
              {modalMode === "edit" && (
                <p className="text-[10px] text-slate-400 mt-1">
                  * Nama standar internasional tidak dapat diubah.
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                Nama Alias / Indonesia <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-medium"
                placeholder="Contoh: Flu / Pilek"
                value={selectedItem.name_id}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, name_id: e.target.value })
                }
              />
              <p className="text-[10px] text-slate-400 mt-1">
                * Gunakan istilah lokal untuk memudahkan pencarian dokter.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <SelectActive
                label="Status Aktif"
                value={selectedItem.isActive ? "Aktif" : "Non-Aktif"}
                onChange={(e) =>
                  setSelectedItem({
                    ...selectedItem,
                    isActive: e.target.checked,
                  })
                }
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MasterDiagnosaPage;
