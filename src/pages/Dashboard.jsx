import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserPlus,
  Activity,
  CheckCircle,
  Calendar,
  Printer,
  Eye,
  Edit,
  Stethoscope,
  ChevronRight,
  ClipboardList, // Icon baru
} from "lucide-react";

// Import Components & Data
import StatsCard from "../components/dashboard/StatsCard";
import SoftButton from "../components/dashboard/SoftButton";
import { statsData, activeQueues, todayPatients } from "../data/mockDashboard";
import Button from "../components/ui/Button"; // Button yang kita buat sebelumnya
import ModalJadwalDokter from "../components/dashboard/ModalJadwalDokter";

const Dashboard = () => {
  const navigate = useNavigate();
  const [isJadwalModalOpen, setIsJadwalModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* 1. Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Dashboard Layanan
          </h1>
          <p className="text-slate-500 text-sm">
            Update terakhir: Senin, 14 Feb 2026 • 09:45 WIB
          </p>
        </div>
        <div className="flex gap-3">
          {/* <Button variant="outline" size="sm" className="hidden md:flex">
            <Printer size={16} className="mr-2" /> Laporan Harian
          </Button> */}

          {/* SATU TOMBOL UTAMA UNTUK PENDAFTARAN */}
          <Button
            variant="primary"
            size="md"
            className="shadow-lg shadow-teal-100"
          >
            <ClipboardList size={18} className="mr-2" /> Pendaftaran Pasien
          </Button>
        </div>
      </div>

      {/* 2. Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Pasien Hari Ini"
          value={statsData.totalPasien}
          icon={Users}
          color="info"
          trend="↑ 12% dari kemarin"
        />
        <StatsCard
          title="Pasien Baru"
          value={statsData.pasienBaru}
          icon={UserPlus}
          color="secondary"
        />
        <StatsCard
          title="Antrian Aktif"
          value={statsData.antrianAktif}
          icon={Activity}
          color="primary"
          trend="Sedang sibuk"
        />
        <StatsCard
          title="Selesai Dilayani"
          value={statsData.selesai}
          icon={CheckCircle}
          color="success"
        />
      </div>

      {/* 3. Main Content Split (Left: Queues & Table, Right: Actions) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN (Content Utama - 9 Cols) */}
        <div className="lg:col-span-9 space-y-8">
          {/* A. Section Antrian Poliklinik */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                <Stethoscope size={20} className="text-primary" />
                Antrian Poliklinik Saat Ini
              </h3>
              <a
                href="#"
                className="text-primary text-sm font-medium hover:underline"
              >
                Lihat Semua
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeQueues.map((q, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-primary/50 transition-all"
                >
                  {/* Dekorasi Background */}
                  <div className="absolute top-0 right-0 p-3 opacity-5 -mr-4 -mt-4">
                    <Activity size={80} />
                  </div>

                  <h4 className="font-bold text-slate-700">{q.poli}</h4>
                  <div className="mt-4 flex justify-between items-end">
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wide">
                        Dipanggil
                      </p>
                      <p className="text-3xl font-black text-primary">
                        {q.current}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Total</p>
                      <p className="font-semibold text-slate-700">
                        {q.total} Pasien
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                      {q.status}
                    </span>
                    <button className="text-xs text-primary font-bold flex items-center hover:underline">
                      Panggil <ChevronRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* B. Section Tabel Pasien Hari Ini */}
          <section>
            <h3 className="font-bold text-lg text-slate-800 mb-4">
              Pasien Ditangani Hari Ini
            </h3>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4 font-semibold">No. RM / Nama</th>
                      <th className="px-6 py-4 font-semibold">Poli Tujuan</th>
                      <th className="px-6 py-4 font-semibold">Dokter</th>
                      <th className="px-6 py-4 font-semibold">Jam Masuk</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold text-center">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {todayPatients.map((patient) => (
                      <tr
                        key={patient.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-800">
                            {patient.nama}
                          </div>
                          <div className="text-xs text-slate-500">
                            {patient.no_rm}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-700">
                          {patient.poli}
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {patient.dokter}
                        </td>
                        <td className="px-6 py-4 text-slate-600 font-mono">
                          {patient.jam}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-bold 
                            ${
                              patient.status === "Selesai"
                                ? "bg-emerald-100 text-emerald-700"
                                : patient.status === "Diperiksa"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {patient.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center gap-2">
                            <SoftButton
                              icon={Eye}
                              color="blue"
                              tooltip="Lihat Detail"
                            />
                            <SoftButton
                              icon={Edit}
                              color="gray"
                              tooltip="Edit Data"
                            />
                            {patient.status === "Selesai" && (
                              <SoftButton
                                icon={Printer}
                                color="green"
                                tooltip="Cetak Invoice"
                              />
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination Sederhana */}
              <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-xs text-slate-500">
                <span>Menampilkan 4 dari 124 pasien</span>
                <div className="flex gap-2">
                  <button
                    className="hover:text-primary disabled:opacity-50"
                    disabled
                  >
                    Sebelumnya
                  </button>
                  <button className="hover:text-primary font-bold">
                    Selanjutnya
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN (Quick Actions - 3 Cols) */}
        <div className="lg:col-span-3 space-y-6">
          {/* Card Aksi Cepat */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wide">
              Menu Pendukung
            </h4>
            <div className="space-y-3">
              {/* Cek Jadwal Dokter */}
              <button
                onClick={() => setIsJadwalModalOpen(true)}
                className="w-full flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:border-primary hover:bg-teal-50 hover:text-primary transition-all group text-left"
              >
                <div className="bg-teal-100 text-primary p-2 rounded-md group-hover:bg-white transition-colors">
                  <Calendar size={18} />
                </div>
                <div>
                  <div className="font-bold text-sm">Jadwal Dokter</div>
                  <div className="text-xs text-slate-500">
                    Cek ketersediaan hari ini
                  </div>
                </div>
              </button>

              {/* Cek Ketersediaan Kamar (Opsional/Future) */}
              <button
                onClick={() => window.open("/display", "_blank")}
                className="w-full flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 transition-all group text-left"
              >
                <div className="bg-blue-100 text-blue-600 p-2 rounded-md group-hover:bg-white transition-colors">
                  <Activity size={18} />
                </div>
                <div>
                  <div className="font-bold text-sm">Display Antrian</div>
                  <div className="text-xs text-slate-500">
                    Buka layar TV ruang tunggu
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Card Informasi Sistem / Pengumuman */}
          <div className="bg-linear-to-br from-slate-800 to-slate-900 p-5 rounded-xl text-white shadow-lg">
            <h4 className="font-bold text-sm mb-2 opacity-90">Status Sistem</h4>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-mono text-emerald-300">
                SatuSehat: Connected
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sinkronisasi data terakhir dilakukan pada 09:00 WIB. Semua data
              aman.
            </p>
            <button className="mt-4 w-full py-2 text-xs bg-slate-700 hover:bg-slate-600 rounded text-white transition">
              Cek Log Sinkronisasi
            </button>
          </div>
        </div>
      </div>

      <ModalJadwalDokter
        isOpen={isJadwalModalOpen}
        onClose={() => setIsJadwalModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;
