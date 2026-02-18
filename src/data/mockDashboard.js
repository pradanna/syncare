export const statsData = {
  totalPasien: 1240,
  pasienBaru: 45,
  antrianAktif: 12,
  selesai: 88,
};

export const activeQueues = [
  { poli: "Poli Umum", current: "A-012", total: 40, status: "Sedang Melayani" },
  { poli: "Poli Gigi", current: "B-005", total: 15, status: "Menunggu Dokter" },
  { poli: "Poli Anak", current: "C-008", total: 25, status: "Sedang Melayani" },
];

export const todayPatients = [
  {
    id: 1,
    no_rm: "RM-001",
    nama: "Budi Santoso",
    poli: "Poli Umum",
    dokter: "dr. Andi",
    status: "Selesai",
    jam: "08:30",
  },
  {
    id: 2,
    no_rm: "RM-002",
    nama: "Siti Aminah",
    poli: "Poli Gigi",
    dokter: "drg. Rina",
    status: "Diperiksa",
    jam: "09:00",
  },
  {
    id: 3,
    no_rm: "RM-003",
    nama: "Doni Pratama",
    poli: "Poli Anak",
    dokter: "dr. Seto",
    status: "Menunggu",
    jam: "09:15",
  },
  {
    id: 4,
    no_rm: "RM-004",
    nama: "Linda Kusuma",
    poli: "Poli Umum",
    dokter: "dr. Andi",
    status: "Menunggu",
    jam: "09:20",
  },
];
