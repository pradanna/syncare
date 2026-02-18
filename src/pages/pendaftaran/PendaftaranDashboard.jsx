import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Clock,
  CheckCircle,
  Plus,
  UserPlus,
  ClipboardList,
  Volume2,
  RotateCcw,
  UserCheck,
  UserX,
  Filter,
  Building2,
  Edit3,
} from "lucide-react";
import Button from "../../components/ui/Button";
import DataTable from "../../components/ui/DataTable";
import SearchInput from "../../components/ui/SearchInput";
import SelectInput from "../../components/ui/SelectInput";
import SoftButton from "../../components/dashboard/SoftButton";
import Modal from "../../components/ui/Modal";
import { dataAntrian } from "../../data/mockPendaftaran";

const PendaftaranDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPoli, setFilterPoli] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState(null);

  // Logic Flow Handlers
  const handleCall = (item) => {
    console.log(`Memanggil antrian ${item.no_antrian}: ${item.nama}`);
  };

  const handleStatusChange = (item, newStatus) => {
    console.log(`Update status ${item.nama} -> ${newStatus}`);
  };

  const handleSkip = (item) => {
    if (
      window.confirm(`Apakah Anda yakin ingin melewati antrian ${item.nama}?`)
    ) {
      console.log(`Skip antrian ${item.no_antrian}`);
    }
  };

  const handleEditRegistration = (item) => {
    setEditFormData({
      ...item,
      // Mock data enrichment since these fields might be missing in the table view
      penjamin: "Umum",
      tipeKunjungan: "Lama",
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    console.log("Pendaftaran berhasil diperbarui", editFormData);
    setIsEditModalOpen(false);
  };

  const filteredData = dataAntrian.filter((item) => {
    const matchSearch =
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.no_rm.toLowerCase().includes(searchTerm.toLowerCase());
    const matchPoli = filterPoli ? item.poli === filterPoli : true;
    const matchStatus = filterStatus ? item.status === filterStatus : true;

    return matchSearch && matchPoli && matchStatus;
  });

  const columns = [
    {
      header: "No. Antrian",
      className: "text-center",
      render: (item) => (
        <span className="font-black text-lg text-slate-800">
          {item.no_antrian}
        </span>
      ),
    },
    {
      header: "Pasien",
      render: (item) => (
        <div>
          <div className="font-bold text-slate-900">{item.nama}</div>
          <div className="text-xs font-mono text-slate-500">
            RM: {item.no_rm}
          </div>
        </div>
      ),
    },
    {
      header: "Tujuan",
      render: (item) => (
        <div>
          <div className="font-bold text-slate-700">{item.poli}</div>
          <div className="text-xs text-slate-500">{item.dokter}</div>
        </div>
      ),
    },
    {
      header: "Jam Daftar",
      accessor: "jam",
      className: "text-center font-mono text-slate-600",
    },
    {
      header: "Status",
      className: "text-center",
      render: (item) => {
        let badgeClass = "bg-slate-100 text-slate-700 border-slate-200";
        if (item.status === "Dipanggil")
          badgeClass = "bg-blue-50 text-blue-700 border-blue-200 animate-pulse";
        if (item.status === "Selesai")
          badgeClass = "bg-emerald-50 text-emerald-700 border-emerald-200";
        if (item.status === "Dilewati")
          badgeClass = "bg-red-50 text-red-700 border-red-200";

        return (
          <span
            className={`px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider ${badgeClass}`}
          >
            {item.status}
          </span>
        );
      },
    },
    {
      header: "Aksi",
      className: "text-center",
      render: (item) => (
        <div className="flex justify-center items-center gap-2">
          {item.status === "Menunggu" && (
            <Button
              variant="ghost"
              size="sm"
              className="bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 shadow-sm"
              onClick={() => handleCall(item)}
            >
              <Volume2 size={16} className="mr-2" /> Panggil
            </Button>
          )}

          {item.status === "Dipanggil" && (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 shadow-sm"
                onClick={() => handleStatusChange(item, "Selesai")}
              >
                <UserCheck size={16} className="mr-2" /> Proses Daftar
              </Button>
              <SoftButton
                icon={RotateCcw}
                color="amber"
                tooltip="Panggil Ulang"
                onClick={() => handleCall(item)}
              />
            </>
          )}

          {item.status === "Selesai" && (
            <>
              <span className="text-slate-500 text-xs font-medium italic">
                Selesai
              </span>
              <SoftButton
                icon={Edit3}
                color="slate"
                tooltip="Edit Pendaftaran"
                variant="outline"
                onClick={() => handleEditRegistration(item)}
              />
            </>
          )}
        </div>
      ),
    },
    {
      header: "Opsi",
      className: "text-center",
      render: (item) =>
        item.status === "Dipanggil" ? (
          <div className="flex justify-center">
            <SoftButton
              icon={UserX}
              color="red"
              tooltip="Lewati (Skip)"
              onClick={() => handleSkip(item)}
            />
          </div>
        ) : null,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Total Antrian - Blue Contrast */}
        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 flex items-center gap-4 shadow-sm">
          <div className="p-3 bg-blue-600 rounded-xl text-white shadow-md shadow-blue-200">
            <Users size={24} />
          </div>
          <div>
            {/* Warna teks label diubah ke Blue-700 agar sangat kontras dengan BG Light Blue */}
            <p className="text-[10px] font-black text-blue-700 uppercase tracking-widest mb-1">
              Total Antrian
            </p>
            <h3 className="text-3xl font-black text-slate-900">24</h3>
          </div>
        </div>

        {/* 2. Menunggu - Amber Contrast */}
        <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100 flex items-center gap-4 shadow-sm">
          <div className="p-3 bg-amber-500 rounded-xl text-white shadow-md shadow-amber-200">
            <Clock size={24} />
          </div>
          <div>
            {/* Warna teks label diubah ke Amber-800 */}
            <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-1">
              Menunggu
            </p>
            <h3 className="text-3xl font-black text-slate-900">12</h3>
          </div>
        </div>

        {/* 3. Selesai - Emerald Contrast */}
        <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100 flex items-center gap-4 shadow-sm">
          <div className="p-3 bg-emerald-600 rounded-xl text-white shadow-md shadow-emerald-200">
            <CheckCircle size={24} />
          </div>
          <div>
            {/* Warna teks label diubah ke Emerald-800 */}
            <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-1">
              Selesai
            </p>
            <h3 className="text-3xl font-black text-slate-900">8</h3>
          </div>
        </div>
      </div>

      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <ClipboardList className="text-primary" /> Pendaftaran & Antrian
          </h1>
          <p className="text-slate-500 text-sm">
            Kelola antrian pasien dan registrasi kunjungan baru.
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate("/pendaftaran/lama")}
          >
            <UserPlus size={18} className="mr-2" /> Registrasi Pasien Lama
          </Button>
          <Button
            variant="primary"
            onClick={() => navigate("/pendaftaran/baru")}
          >
            <Plus size={18} className="mr-2" /> Pasien Baru
          </Button>
        </div>
      </div>

      {/* Queue Table */}
      <DataTable
        data={filteredData}
        columns={columns}
        itemsPerPage={10}
        filter={
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between w-full">
            <div className="flex flex-wrap gap-4 w-full">
              <SearchInput
                className="w-full md:w-72"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari Nama Pasien atau No. RM..."
              />
              <SelectInput
                icon={Building2}
                placeholder="Semua Poli"
                options={["Poli Umum", "Poli Gigi", "Poli Anak"]}
                value={filterPoli}
                onChange={(e) => setFilterPoli(e.target.value)}
                className="w-full md:w-48"
              />
              <SelectInput
                icon={Filter}
                placeholder="Semua Status"
                options={["Menunggu", "Dipanggil", "Selesai", "Dilewati"]}
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full md:w-48"
              />
            </div>
          </div>
        }
      />

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={`Edit Pendaftaran: ${editFormData?.nama || ""}`}
        maxWidth="max-w-xl"
        footer={
          <div className="flex justify-end gap-3 w-full">
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Batal
            </Button>
            <Button
              variant="primary"
              className="bg-emerald-600 hover:bg-emerald-700 border-emerald-600"
              onClick={handleSaveEdit}
            >
              Simpan Perubahan
            </Button>
          </div>
        }
      >
        {editFormData && (
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Poli Tujuan
              </label>
              <SelectInput
                value={editFormData.poli}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, poli: e.target.value })
                }
                options={["Poli Umum", "Poli Gigi", "Poli Anak"]}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Dokter Pemeriksa
              </label>
              <SelectInput
                value={editFormData.dokter}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, dokter: e.target.value })
                }
                options={[
                  "dr. Aris Setiawan",
                  "drg. Ratna Sari",
                  "dr. Citra Kirana, Sp.A",
                ]}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Penjamin
                </label>
                <SelectInput
                  value={editFormData.penjamin}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      penjamin: e.target.value,
                    })
                  }
                  options={["Umum", "BPJS", "Asuransi"]}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Tipe Kunjungan
                </label>
                <SelectInput
                  value={editFormData.tipeKunjungan}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      tipeKunjungan: e.target.value,
                    })
                  }
                  options={["Baru", "Lama", "Rujukan"]}
                />
              </div>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default PendaftaranDashboard;
