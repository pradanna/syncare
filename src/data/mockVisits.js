export const mockVisits = [
  // --- KASUS 1: MENUNGGU (Baru Masuk Farmasi) ---
  {
    id: "1",
    no_antrian: "A-001",
    status: "Selesai",
    status_obat: "Menunggu",
    pasien: {
      id: "p1",
      nama: "Tn. Budi Santoso",
      no_rm: "2310-0001",
      gender: "Laki-laki",
      tgl_lahir: "1980-05-15",
      alamat: "Jl. Slamet Riyadi No. 10, Solo",
      alergi: ["Seafood", "Penicillin"],
      riwayat: ["Hipertensi"],
    },
    dokter: { id: "d1", nama: "dr. Arjuna Wiwaha", sip: "123/DU/2026" },
    resep: [
      {
        nama: "Amlodipine 5mg",
        jumlah: 10,
        satuan: "Tablet",
        aturan: "1 x 1 Malam",
        harga: 800,
      },
      {
        nama: "Paracetamol 500mg",
        jumlah: 10,
        satuan: "Tablet",
        aturan: "3 x 1 Bila Pusing",
        harga: 300,
      },
    ],
  },

  // --- KASUS 2: DIPROSES (Sedang Disiapkan Apoteker) ---
  {
    id: "2",
    no_antrian: "A-002",
    status: "Selesai",
    status_obat: "Diproses",
    pasien: {
      id: "p2",
      nama: "An. Aditya Pratama",
      no_rm: "2310-0002",
      gender: "Laki-laki",
      tgl_lahir: "2018-12-10",
      alamat: "Kerten, Laweyan, Surakarta",
      alergi: ["Debu"],
      riwayat: [],
    },
    dokter: { id: "d2", nama: "dr. Citra Lestari", sip: "456/DU/2026" },
    resep: [
      {
        nama: "Sanmol Syrup",
        jumlah: 1,
        satuan: "Botol",
        aturan: "3 x 5ml Bila Demam",
        harga: 18500,
      },
      {
        nama: "Amoxicillin Syrup",
        jumlah: 1,
        satuan: "Botol",
        aturan: "3 x 5ml Habiskan",
        harga: 15000,
      },
    ],
  },

  // --- KASUS 3: SIAP DIAMBIL (Sudah di Keranjang) ---
  {
    id: "3",
    no_antrian: "A-003",
    status: "Selesai",
    status_obat: "Siap Diambil",
    pasien: {
      id: "p3",
      nama: "Ny. Hj. Sumarni",
      no_rm: "2310-0003",
      gender: "Perempuan",
      tgl_lahir: "1955-03-25",
      alamat: "Palur, Karanganyar",
      alergi: ["Amoxicillin"],
      riwayat: ["Diabetes Melitus"],
    },
    dokter: { id: "d1", nama: "dr. Arjuna Wiwaha", sip: "123/DU/2026" },
    resep: [
      {
        nama: "Metformin 500mg",
        jumlah: 30,
        satuan: "Tablet",
        aturan: "3 x 1 Sesudah Makan",
        harga: 600,
      },
      {
        nama: "Glimepiride 2mg",
        jumlah: 30,
        satuan: "Tablet",
        aturan: "1 x 1 Pagi",
        harga: 1200,
      },
    ],
  },

  // --- KASUS 4: SUDAH DIAMBIL (Selesai Total) ---
  {
    id: "4",
    no_antrian: "A-004",
    status: "Selesai",
    status_obat: "Sudah Diambil",
    pasien: {
      id: "p4",
      nama: "Nn. Siska Dewi",
      no_rm: "2311-0045",
      gender: "Perempuan",
      tgl_lahir: "1995-04-05",
      alamat: "Ngemplak, Boyolali",
      alergi: ["Ibuprofen"],
      riwayat: ["Gastritis"],
    },
    dokter: { id: "d2", nama: "dr. Citra Lestari", sip: "456/DU/2026" },
    resep: [
      {
        nama: "Antasida Doen",
        jumlah: 10,
        satuan: "Tablet",
        aturan: "3 x 1 Kunyah",
        harga: 200,
      },
      {
        nama: "Omeprazole 20mg",
        jumlah: 10,
        satuan: "Kapsul",
        aturan: "2 x 1 Sebelum Makan",
        harga: 1500,
      },
    ],
  },

  // --- KASUS 5: POLI GIGI (Menunggu) ---
  {
    id: "5",
    no_antrian: "B-001",
    status: "Menunggu",
    status_obat: "Menunggu",
    pasien: {
      id: "p5",
      nama: "Tn. Joko Susilo",
      no_rm: "2311-0050",
      gender: "Laki-laki",
      tgl_lahir: "1985-08-17",
      alamat: "Pasar Kliwon, Solo",
      alergi: [],
      riwayat: [],
    },
    dokter: { id: "d3", nama: "drg. Budi Santoso", sip: "789/DU/2026" },
    resep: [
      {
        nama: "Asam Mefenamat 500mg",
        jumlah: 10,
        satuan: "Tablet",
        aturan: "3 x 1 Sesudah Makan",
        harga: 500,
      },
      {
        nama: "Cataflam 50mg",
        jumlah: 5,
        satuan: "Tablet",
        aturan: "2 x 1 Jika Nyeri",
        harga: 2500,
      },
    ],
  },

  // --- KASUS 6: POLI ANAK (Diproses) ---
  {
    id: "6",
    no_antrian: "G-001",
    status: "Selesai",
    status_obat: "Diproses",
    pasien: {
      id: "p6",
      nama: "An. Balita Sehat",
      no_rm: "2312-0012",
      gender: "Perempuan",
      tgl_lahir: "2021-01-01",
      alamat: "Banjarsari, Solo",
      alergi: ["Susu Sapi"],
      riwayat: [],
    },
    dokter: { id: "d2", nama: "dr. Citra Lestari", sip: "456/DU/2026" },
    resep: [
      {
        nama: "Zinc Syrup",
        jumlah: 1,
        satuan: "Botol",
        aturan: "1 x 1 Pagi",
        harga: 35000,
      },
      {
        nama: "L-Bio",
        jumlah: 6,
        satuan: "Sachet",
        aturan: "2 x 1 Campur Makanan",
        harga: 8000,
      },
    ],
  },

  // --- KASUS 7: POLI UMUM (Siap Diambil - Kasus Luka) ---
  {
    id: "7",
    no_antrian: "A-006",
    status: "Menunggu",
    status_obat: "Siap Diambil",
    pasien: {
      id: "p7",
      nama: "Tn. Rudi Hartono",
      no_rm: "2309-0088",
      gender: "Laki-laki",
      tgl_lahir: "1990-02-14",
      alamat: "Jebres, Solo",
      alergi: [],
      riwayat: [],
    },
    dokter: { id: "d1", nama: "dr. Arjuna Wiwaha", sip: "123/DU/2026" },
    resep: [
      {
        nama: "Betadine Ointment",
        jumlah: 1,
        satuan: "Tube",
        aturan: "Oles Luka Pagi Sore",
        harga: 15000,
      },
      {
        nama: "Kasa Steril",
        jumlah: 5,
        satuan: "Pcs",
        aturan: "Untuk Tutup Luka",
        harga: 2000,
      },
      {
        nama: "Cefadroxil 500mg",
        jumlah: 10,
        satuan: "Kapsul",
        aturan: "2 x 1 Habiskan",
        harga: 1200,
      },
    ],
  },

  // --- KASUS 8: POLI UMUM (Menunggu - Asma) ---
  {
    id: "8",
    no_antrian: "A-007",
    status: "Menunggu",
    status_obat: "Menunggu",
    pasien: {
      id: "p8",
      nama: "Ny. Eka Wulandari",
      no_rm: "2308-0111",
      gender: "Perempuan",
      tgl_lahir: "1992-06-10",
      alamat: "Manahan, Solo",
      alergi: ["Aspirin"],
      riwayat: ["Asma"],
    },
    dokter: { id: "d1", nama: "dr. Arjuna Wiwaha", sip: "123/DU/2026" },
    resep: [
      {
        nama: "Salbutamol 2mg",
        jumlah: 10,
        satuan: "Tablet",
        aturan: "3 x 1 Jika Sesak",
        harga: 200,
      },
      {
        nama: "Dexamethasone 0.5mg",
        jumlah: 10,
        satuan: "Tablet",
        aturan: "3 x 1 Sesudah Makan",
        harga: 150,
      },
    ],
  },

  // --- KASUS 9: POLI GIGI (Sudah Diambil - Cabut Gigi) ---
  {
    id: "9",
    no_antrian: "B-002",
    status: "Selesai",
    status_obat: "Sudah Diambil",
    pasien: {
      id: "p9",
      nama: "Sdr. Bayu Skak",
      no_rm: "2311-0090",
      gender: "Laki-laki",
      tgl_lahir: "2000-12-12",
      alamat: "Kartasura, Sukoharjo",
      alergi: [],
      riwayat: [],
    },
    dokter: { id: "d3", nama: "drg. Budi Santoso", sip: "789/DU/2026" },
    resep: [
      {
        nama: "Amoxicillin 500mg",
        jumlah: 10,
        satuan: "Kaplet",
        aturan: "3 x 1 Habiskan",
        harga: 500,
      },
      {
        nama: "Ibuprofen 400mg",
        jumlah: 10,
        satuan: "Tablet",
        aturan: "3 x 1 Sesudah Makan",
        harga: 400,
      },
    ],
  },

  // --- KASUS 10: POLI ANAK (Menunggu - Alergi Kulit) ---
  {
    id: "10",
    no_antrian: "G-002",
    status: "Menunggu",
    status_obat: "Menunggu",
    pasien: {
      id: "p10",
      nama: "An. Caca Marica",
      no_rm: "2312-0055",
      gender: "Perempuan",
      tgl_lahir: "2019-05-20",
      alamat: "Mangkubumen, Solo",
      alergi: [],
      riwayat: ["Alergi Dingin"],
    },
    dokter: { id: "d2", nama: "dr. Citra Lestari", sip: "456/DU/2026" },
    resep: [
      {
        nama: "Cetirizine Syrup",
        jumlah: 1,
        satuan: "Botol",
        aturan: "1 x 1 Malam",
        harga: 25000,
      },
      {
        nama: "Bedak Salicyl",
        jumlah: 1,
        satuan: "Botol",
        aturan: "Tabur Gatal",
        harga: 10000,
      },
    ],
  },

  // --- KASUS 11: POLI UMUM (Diproses - Kolesterol) ---
  {
    id: "11",
    no_antrian: "A-008",
    status: "Selesai",
    status_obat: "Diproses",
    pasien: {
      id: "p11",
      nama: "Tn. Darmawan",
      no_rm: "2305-0022",
      gender: "Laki-laki",
      tgl_lahir: "1975-09-09",
      alamat: "Colomadu, Karanganyar",
      alergi: [],
      riwayat: ["Kolesterol Tinggi"],
    },
    dokter: { id: "d1", nama: "dr. Arjuna Wiwaha", sip: "123/DU/2026" },
    resep: [
      {
        nama: "Simvastatin 20mg",
        jumlah: 30,
        satuan: "Tablet",
        aturan: "1 x 1 Malam",
        harga: 1500,
      },
      {
        nama: "Gemfibrozil 300mg",
        jumlah: 30,
        satuan: "Kapsul",
        aturan: "1 x 1 Pagi",
        harga: 2000,
      },
    ],
  },

  // --- KASUS 12: POLI UMUM (Siap Diambil - Vitamin) ---
  {
    id: "12",
    no_antrian: "A-009",
    status: "Selesai",
    status_obat: "Siap Diambil",
    pasien: {
      id: "p12",
      nama: "Nn. Indah Permata",
      no_rm: "2311-0088",
      gender: "Perempuan",
      tgl_lahir: "1998-01-01",
      alamat: "Mojosongo, Solo",
      alergi: [],
      riwayat: [],
    },
    dokter: { id: "d1", nama: "dr. Arjuna Wiwaha", sip: "123/DU/2026" },
    resep: [
      {
        nama: "Vitamin C 500mg",
        jumlah: 10,
        satuan: "Tablet",
        aturan: "1 x 1 Pagi",
        harga: 500,
      },
      {
        nama: "Vitamin B Complex",
        jumlah: 10,
        satuan: "Tablet",
        aturan: "1 x 1 Siang",
        harga: 300,
      },
    ],
  },

  // --- KASUS 13: MASIH DI DOKTER (Belum masuk farmasi) ---
  {
    id: "13",
    no_antrian: "A-010",
    status: "Sedang Dilayani",
    status_obat: null, // Masih kosong karena belum dikirim dokter
    pasien: {
      id: "p13",
      nama: "Tn. Bambang Pamungkas",
      no_rm: "2310-0099",
      gender: "Laki-laki",
      tgl_lahir: "1982-04-21",
      alamat: "Gilingan, Solo",
      alergi: [],
      riwayat: [],
    },
    dokter: { id: "d1", nama: "dr. Arjuna Wiwaha", sip: "123/DU/2026" },
    resep: [],
  },
];
