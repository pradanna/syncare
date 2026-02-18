export const dataTarif = [
  // --- POLI UMUM (Poli ID: 1) ---
  {
    id: 1,
    kode: "TRF-K001",
    nama: "Konsultasi Dokter Umum",
    kategori: "Konsultasi",
    satuan: "Jasa",
    status: "Aktif",
    poliId: "1", // Relasi ke Poli Umum
    harga: { bpjs: 0, reguler: 50000, eksekutif: 85000 },
  },
  {
    id: 2,
    kode: "TRF-T001",
    nama: "Tindakan Heacting (Jahit Luka) Ringan",
    kategori: "Tindakan",
    satuan: "Per Tindakan",
    status: "Aktif",
    poliId: "1",
    harga: { bpjs: 45000, reguler: 125000, eksekutif: 175000 },
  },

  // --- POLI GIGI (Poli ID: 2) ---
  {
    id: 3,
    kode: "TRF-G001",
    nama: "Konsultasi Dokter Gigi",
    kategori: "Konsultasi",
    satuan: "Jasa",
    status: "Aktif",
    poliId: "2",
    harga: { bpjs: 0, reguler: 65000, eksekutif: 100000 },
  },
  {
    id: 4,
    kode: "TRF-G005",
    nama: "Scaling Gigi (Pembersihan Karang) - Ringan",
    kategori: "Tindakan",
    satuan: "Per Tindakan",
    status: "Aktif",
    poliId: "2",
    harga: { bpjs: 150000, reguler: 250000, eksekutif: 350000 },
  },

  // --- POLI ANAK (Poli ID: 4) ---
  {
    id: 5,
    kode: "TRF-A001",
    nama: "Konsultasi Spesialis Anak",
    kategori: "Konsultasi",
    satuan: "Jasa",
    status: "Aktif",
    poliId: "4",
    harga: { bpjs: 0, reguler: 150000, eksekutif: 250000 },
  },
  {
    id: 6,
    kode: "TRF-A008",
    nama: "Nebulizer Anak",
    kategori: "Tindakan",
    satuan: "Per Tindakan",
    status: "Aktif",
    poliId: "4",
    harga: { bpjs: 35000, reguler: 75000, eksekutif: 100000 },
  },

  // --- LABORATORIUM (Poli ID: 7) ---
  {
    id: 7,
    kode: "TRF-L001",
    nama: "Pemeriksaan Gula Darah Sewaktu (GDS)",
    kategori: "Tindakan",
    satuan: "Per Test",
    status: "Aktif",
    poliId: "7",
    harga: { bpjs: 15000, reguler: 35000, eksekutif: 50000 },
  },
  {
    id: 8,
    kode: "TRF-L012",
    nama: "Cek Kolesterol Lengkap",
    kategori: "Tindakan",
    satuan: "Per Test",
    status: "Aktif",
    poliId: "7",
    harga: { bpjs: 45000, reguler: 85000, eksekutif: 110000 },
  },

  // --- RADIOLOGI (Poli ID: 8) ---
  {
    id: 9,
    kode: "TRF-R001",
    nama: "USG Abdomen (Kandungan/Perut)",
    kategori: "Tindakan",
    satuan: "Per Tindakan",
    status: "Aktif",
    poliId: "8",
    harga: { bpjs: 120000, reguler: 350000, eksekutif: 500000 },
  },

  // --- DATA UMUM / NON-POLI (Berlaku di mana saja) ---
  {
    id: 10,
    kode: "TRF-ADM",
    nama: "Biaya Administrasi Pasien Baru",
    kategori: "Administrasi",
    satuan: "Jasa",
    status: "Aktif",
    poliId: "", // Kosong berarti berlaku umum
    harga: { bpjs: 0, reguler: 15000, eksekutif: 25000 },
  },
  {
    id: 11,
    kode: "TRF-SRT",
    nama: "Surat Keterangan Sehat (SKS)",
    kategori: "Administrasi",
    satuan: "Per Lembar",
    status: "Aktif",
    poliId: "1",
    harga: { bpjs: 0, reguler: 35000, eksekutif: 50000 },
  },
  {
    id: 12,
    kode: "TRF-T012",
    nama: "Nebulizer Dewasa (Alat Lama)",
    kategori: "Tindakan",
    satuan: "Per Tindakan",
    status: "Non-Aktif", // Contoh data tidak aktif
    poliId: "1",
    harga: { bpjs: 35000, reguler: 60000, eksekutif: 85000 },
  },
];
