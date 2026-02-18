import React, { forwardRef } from "react";
import { Cross } from "lucide-react";

const SuratSakitDocument = forwardRef((props, ref) => {
  // Placeholder data for preview purposes
  const visit = {
    pasien: {
      nama: "Budi Santoso",
      tgl_lahir: "1990-05-15",
      pekerjaan: "Karyawan Swasta",
      alamat: "Jl. Merdeka No. 45, Surakarta",
    },
    dokter: {
      nama: "dr. Aris Setiawan",
      sip: "SIP. 123/ABC/2025",
    },
    suratSakit: {
      nomor: "SKD/2024/V/00123",
      durasi: 3,
      tanggalMulai: "2024-05-20",
      tanggalSelesai: "2024-05-22",
    },
  };

  const today = new Date().toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const calculateAge = (dateString) => {
    const today = new Date();
    const birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div
      ref={ref}
      className="w-[210mm] h-[297mm] p-[20mm] mx-auto bg-white text-slate-900 font-serif relative"
      style={{
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact",
      }}
    >
      {/* Header (Consistent with other documents) */}
      <div className="flex items-center gap-6 mb-4">
        <div className="w-20 h-20 flex items-center justify-center rounded-full border border-emerald-500 bg-emerald-50">
          <Cross className="w-10 h-10 text-emerald-600" />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold uppercase tracking-wider text-emerald-900">
            Klinik Pratama Sehat Selalu
          </h1>
          <p className="text-sm text-slate-600 ">
            Jl. Kesehatan No. 123, Surakarta, Jawa Tengah
          </p>
          <p className="text-sm text-slate-600">
            Telp: (0271) 123456 | Email: info@kliniksehat.com
          </p>
        </div>
      </div>

      <div className="border-b-4 border-double border-slate-800 mb-6 pt-2"></div>

      {/* Title */}
      <div className="text-center mb-2">
        <h2 className="text-xl font-bold underline uppercase tracking-wide">
          Surat Keterangan Sakit
        </h2>
      </div>
      <div className="text-center mb-8">
        <p className="text-sm font-medium">Nomor: {visit.suratSakit.nomor}</p>
      </div>

      {/* Opening Statement */}
      <p className="mb-6 text-base leading-relaxed">
        Yang bertanda tangan di bawah ini, Dokter Klinik Pratama Sehat Selalu,
        menerangkan bahwa:
      </p>

      {/* Patient Details Grid */}
      <div className="mb-6 pl-8">
        <div className="grid grid-cols-[120px_1fr] gap-y-2 text-base">
          <span className="font-normal">Nama</span>
          <span className="font-bold">: {visit.pasien.nama}</span>
          <span className="font-normal">Umur</span>
          <span>: {calculateAge(visit.pasien.tgl_lahir)} Tahun</span>
          <span className="font-normal">Pekerjaan</span>
          <span>: {visit.pasien.pekerjaan}</span>
          <span className="font-normal">Alamat</span>
          <span>: {visit.pasien.alamat}</span>
        </div>
      </div>

      {/* Statement Body */}
      <p className="mb-6 text-base leading-relaxed">
        Berdasarkan hasil pemeriksaan yang telah dilakukan, pasien tersebut
        dalam kondisi <strong>SAKIT</strong> sehingga memerlukan istirahat
        selama <strong>{visit.suratSakit.durasi} (tiga) hari</strong>, terhitung
        mulai tanggal{" "}
        <strong>{formatDate(visit.suratSakit.tanggalMulai)}</strong> sampai
        dengan tanggal{" "}
        <strong>{formatDate(visit.suratSakit.tanggalSelesai)}</strong>.
      </p>

      {/* Closing Statement */}
      <p className="mb-12 text-base leading-relaxed">
        Demikian surat keterangan ini dibuat untuk dapat dipergunakan
        sebagaimana mestinya.
      </p>

      {/* Footer (Signature) */}
      <div className="absolute bottom-[50mm] right-[20mm] text-center w-72">
        <p className="mb-2">Surakarta, {today}</p>
        <p className="mb-24">Dokter Pemeriksa,</p>
        <p className="font-bold border-b border-slate-800 inline-block min-w-[220px]">
          {visit.dokter.nama}
        </p>
        <p className="text-xs text-slate-500 mt-1">{visit.dokter.sip}</p>
      </div>
    </div>
  );
});

export default SuratSakitDocument;
