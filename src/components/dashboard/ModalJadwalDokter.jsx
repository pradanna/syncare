import React, { useState } from "react";
import Modal from "../ui/Modal";
import { Search, Clock, User, Calendar, MapPin } from "lucide-react";
import Button from "../ui/Button";

const mockSchedules = [
  {
    id: 1,
    nama: "dr. Aris Setiawan",
    spesialis: "Dokter Umum",
    poli: "Poli Umum",
    jam_mulai: "08:00",
    jam_selesai: "14:00",
    status: "Praktik",
    kuota_max: 40,
    terisi: 12,
    foto: "https://ui-avatars.com/api/?name=Aris+Setiawan&background=0ea5e9&color=fff",
  },
  {
    id: 2,
    nama: "drg. Ratna Sari",
    spesialis: "Dokter Gigi",
    poli: "Poli Gigi",
    jam_mulai: "09:00",
    jam_selesai: "15:00",
    status: "Praktik",
    kuota_max: 20,
    terisi: 5,
    foto: "https://ui-avatars.com/api/?name=Ratna+Sari&background=ec4899&color=fff",
  },
  {
    id: 3,
    nama: "dr. Citra Kirana, Sp.A",
    spesialis: "Spesialis Anak",
    poli: "Poli Anak",
    jam_mulai: "16:00",
    jam_selesai: "20:00",
    status: "Belum Mulai",
    kuota_max: 25,
    terisi: 8,
    foto: "https://ui-avatars.com/api/?name=Citra+Kirana&background=8b5cf6&color=fff",
  },
  {
    id: 4,
    nama: "dr. Budi Santoso",
    spesialis: "Dokter Umum",
    poli: "Poli Umum",
    jam_mulai: "14:00",
    jam_selesai: "20:00",
    status: "Cuti",
    kuota_max: 40,
    terisi: 0,
    foto: "https://ui-avatars.com/api/?name=Budi+Santoso&background=64748b&color=fff",
  },
];

const ModalJadwalDokter = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPoli, setSelectedPoli] = useState("Semua");

  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const filteredSchedules = mockSchedules.filter((item) => {
    const matchesSearch = item.nama
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesPoli = selectedPoli === "Semua" || item.poli === selectedPoli;
    return matchesSearch && matchesPoli;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "Praktik":
        return "bg-emerald-100 text-emerald-700 border-emerald-200 animate-pulse";
      case "Selesai":
        return "bg-slate-100 text-slate-600 border-slate-200";
      case "Belum Mulai":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Cuti":
      case "Tidak Praktik":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Jadwal Praktik Dokter"
      maxWidth="max-w-4xl"
      footer={
        <Button variant="outline" onClick={onClose}>
          Tutup
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Header Info */}
        <div className="flex items-center gap-2 text-slate-500 text-sm font-medium bg-slate-50 p-3 rounded-lg border border-slate-200">
          <Calendar size={18} className="text-primary" />
          <span>Hari ini: {today}</span>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Cari nama dokter..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none bg-white"
            value={selectedPoli}
            onChange={(e) => setSelectedPoli(e.target.value)}
          >
            <option value="Semua">Semua Poli</option>
            <option value="Poli Umum">Poli Umum</option>
            <option value="Poli Gigi">Poli Gigi</option>
            <option value="Poli Anak">Poli Anak</option>
          </select>
        </div>

        {/* Schedule List */}
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-xs">
              <tr>
                <th className="px-6 py-3">Dokter</th>
                <th className="px-6 py-3">Poli</th>
                <th className="px-6 py-3">Jam Praktik</th>
                <th className="px-6 py-3 text-center">Status</th>
                <th className="px-6 py-3 text-center">Kuota</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSchedules.length > 0 ? (
                filteredSchedules.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.foto}
                          alt={item.nama}
                          className="w-10 h-10 rounded-full border border-slate-200"
                        />
                        <div>
                          <div className="font-bold text-slate-800">
                            {item.nama}
                          </div>
                          <div className="text-xs text-slate-500">
                            {item.spesialis}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-700 font-medium">
                        <MapPin size={14} className="text-slate-400" />
                        {item.poli}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-700 font-mono text-xs">
                        <Clock size={14} className="text-slate-400" />
                        {item.jam_mulai} - {item.jam_selesai}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusBadge(
                          item.status,
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center">
                        <span className="font-bold text-slate-800">
                          {item.terisi} / {item.kuota_max}
                        </span>
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{
                              width: `${(item.terisi / item.kuota_max) * 100}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-8 text-center text-slate-400 italic"
                  >
                    Tidak ada jadwal dokter yang ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Modal>
  );
};

export default ModalJadwalDokter;
