# Project Context: SynCare (SIMRS)

Dokumentasi teknis dan aturan bisnis untuk pengembangan Sistem Informasi Manajemen Rumah Sakit.

## 🛠 Tech Stack

- **Framework:** React.js (Vite).
- **Language:** JavaScript (ES6+).
- **Styling:** Tailwind CSS.
- **Icons:** Lucide React.
- **Routing:** React Router DOM (v6).
- **State Management:** React Hooks (`useState`, `useEffect`).
- **Backend Simulation:** Mock Data (`src/data/*.js`).

## 📂 Struktur & Folder Rules

- **Pages:** `src/pages/{Module}/{PageName}.jsx`.
- **Components:** `src/components/ui` (Atomik/Reusable).
- **Layouts:** `src/layouts` (MainLayout, AuthLayout).
- **Data:** `src/data` (Mock Data).

## 🎨 Design System & UI Rules

- **Primary Color:** Emerald/Teal (`text-primary`, `bg-primary`).
- **Backgrounds:** Page `bg-slate-50`, Card `bg-white` + `shadow-sm`.
- **Typography:**
  - **Headings:** `text-slate-800` (Bold).
  - **Body:** `text-slate-600` (JANGAN gunakan `slate-400` untuk teks bacaan).
  - **Label/Subtitle:** `text-xs font-bold text-slate-500 uppercase tracking-widest`.
- **Interactions:**
  - **Hover:** Gunakan `transition-colors duration-200`.
  - **Active:** Gunakan visual feedback yang jelas (border color change / ring).

## 🧩 Komponen Reusable (Wajib Gunakan)

- **`DataTable`:** Tabel pintar dengan slot filter & pagination.
- **`SearchInput`:** Input pencarian standar dengan ikon & auto-clear.
- **`SelectInput`:** Dropdown select dengan styling konsisten.
- **`StatusSelect`:** Dropdown khusus status "Aktif/Non-Aktif".
- **`Modal`:** Dialog standar dengan _backdrop blur_.
- **`ModalConfirm`:** Dialog konfirmasi aksi destruktif.

## 📋 Business Logic & SRD Summary

### 1. Master Data (Setting)

- **Poli:** Kode & Nama wajib unik. Relasi ke Dokter & Tarif.
- **Dokter:** Memiliki jadwal praktik (Hari/Jam/Kuota) yang terikat pada Poli tertentu.
- **Tarif:** Harga bertingkat (BPJS, Reguler, Eksekutif). Bisa berlaku umum atau spesifik poli.
- **Obat:**
  - **Atribut:** Kode, Nama, Jenis, Satuan, Harga.
  - **Stok:** Mempengaruhi billing. Tidak bisa diresepkan jika stok habis/non-aktif.

### 2. Pendaftaran & Administrasi (Front Office)

- **Pasien Baru:**
  - **NIK:** Wajib 16 digit & Unik (Cegah duplikasi).
  - **No. RM:** Generate otomatis format `YYMM-XXXX` (Tahun-Bulan-Urut).
- **Kunjungan (Visit):**
  - **Jenis:** Baru / Kontrol / Rujukan.
  - **Flow:** Pilih Pasien -> Pilih Poli -> Pilih Dokter -> Generate Antrian.
- **Manajemen Antrian:**
  - **Nomor:** Unik per hari & per poli (Reset tiap 00:00).
  - **Status Flow:** `Menunggu` -> `Dipanggil` -> `Sedang Dilayani` -> `Selesai` (atau `Dilewati`).
  - **Kuota:** Pendaftaran ditolak jika kuota dokter penuh (kecuali override admin).

### 3. Pelayanan Poliklinik (RME - Rekam Medis)

- **Akses:** Hanya Nakes (Dokter/Perawat) yang memiliki jadwal di poli tersebut.
- **Alur Pemeriksaan (SOAP):**
  1.  **Anamnesis (S):** Keluhan utama, riwayat penyakit, alergi.
  2.  **Fisik (O):** Tanda vital (Tensi, Nadi, Suhu, BB, TB).
  3.  **Diagnosa (A):** Kode ICD-10 (Primer & Sekunder).
  4.  **Tindakan/Resep (P):** Input tindakan (masuk billing) & Resep Obat (potong stok).
- **Validasi:** Data medis tidak boleh diedit setelah status kunjungan `Final/Selesai`.

## 🗄 Data Models (Mock Data Reference)

### Master

- **Poli:** `{ id, kode, nama, status }`
- **Dokter:** `{ id, nama, sip, spesialisasi, jadwal: [{ hari, jam, kuota }] }`
- **Tarif:** `{ id, nama, kategori, harga: {bpjs, reguler, eksekutif} }`
- **Obat:** `{ id, kode, nama, stok, harga, satuan }`

### Operasional

- **Pasien:** `{ id, no_rm, nik, nama, tgl_lahir, gender, alamat, no_hp }`
- **Pendaftaran:** `{ id, tgl_kunjungan, pasien_id, dokter_id, poli_id, no_antrian, status_antrian }`
- **RekamMedis:** `{ pendaftaran_id, anamnesis, tanda_vital, diagnosa: [], tindakan: [], resep: [] }`

## 🚀 Progress Tracking

- ✅ **Layout:** Sidebar, Navbar, Main Layout.
- ✅ **Master Data:** Poli, Dokter, Tarif.
- [ ] **Master Obat:** (Next Implementation).
- [ ] **Modul Pendaftaran:** Dashboard, Registrasi Pasien, Cetak Antrian.
- [ ] **Modul Poliklinik:** Input RME (SOAP).
