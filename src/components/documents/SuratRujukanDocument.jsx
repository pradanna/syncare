import React, { forwardRef } from "react";
import { Cross } from "lucide-react";

const SuratRujukanDocument = forwardRef((props, ref) => {
  // Placeholder data for preview purposes
  const visit = {
    pasien: {
      nama: "Siti Nurhaliza",
      no_rm: "00-11-22-34",
      tgl_lahir: "1985-10-20",
      gender: "Perempuan",
      alamat: "Jl. Pahlawan No. 101, Surakarta",
    },
    dokter: {
      nama: "dr. Aris Setiawan",
      sip: "SIP. 123/ABC/2025",
    },
    anamnesis: {
      summary:
        "Pasien datang dengan keluhan nyeri dada sebelah kiri menjalar ke lengan sejak 2 jam SMRS. Pemeriksaan fisik menunjukkan TD: 150/90 mmHg, Nadi: 98x/menit, RR: 20x/menit.",
    },
    diagnosa: [
      {
        code: "I20.9",
        name: "Angina pectoris, unspecified",
        type: "Utama",
      },
    ],
    tindakan: [
      { nama: "Pemberian ISDN 5mg Sublingual" },
      { nama: "Pemasangan EKG" },
    ],
    rujukan: {
      tujuan: "RSUD Dr. Moewardi",
      dokterTujuan: "Spesialis Jantung dan Pembuluh Darah",
      alasan:
        "Memerlukan evaluasi dan penanganan kardiologi lebih lanjut (kemungkinan STEMI/NSTEMI).",
    },
  };

  const today = new Date().toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const calculateAge = (dateString) => {
    if (!dateString) return "";
    const today = new Date();
    const birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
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
          <p className="text-sm text-slate-600 mt-1">
            Jl. Kesehatan No. 123, Surakarta, Jawa Tengah
          </p>
          <p className="text-sm text-slate-600">
            Telp: (0271) 123456 | Email: info@kliniksehat.com
          </p>
        </div>
      </div>

      <div className="border-b-4 border-double border-slate-800 mb-6 pt-2"></div>

      {/* Title */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold underline uppercase tracking-wide">
          Surat Rujukan
        </h2>
      </div>

      {/* Recipient Section */}
      <div className="mb-8">
        <p className="text-base">
          Kepada Yth. Sejawat Dokter {visit.rujukan.dokterTujuan}
        </p>
        <p className="text-base">Di {visit.rujukan.tujuan}</p>
      </div>

      {/* Body */}
      <p className="mb-4 text-base">Dengan hormat,</p>
      <p className="mb-6 text-base leading-relaxed">
        Mohon pemeriksaan dan penanganan lebih lanjut terhadap pasien:
      </p>

      {/* Patient Data */}
      <div className="mb-6 pl-8">
        <div className="grid grid-cols-[140px_1fr] gap-y-1.5 text-base">
          <span>Nama Pasien</span>
          <span className="font-bold">: {visit.pasien.nama}</span>
          <span>No. RM</span>
          <span>: {visit.pasien.no_rm}</span>
          <span>Jenis Kelamin</span>
          <span>: {visit.pasien.gender}</span>
          <span>Umur</span>
          <span>: {calculateAge(visit.pasien.tgl_lahir)} Tahun</span>
          <span>Alamat</span>
          <span>: {visit.pasien.alamat}</span>
        </div>
      </div>

      {/* Medical Summary */}
      <div className="space-y-4 text-base mb-6">
        <div>
          <h3 className="font-bold underline mb-1">
            Anamnesis / Pemeriksaan Fisik:
          </h3>
          <p className="pl-4">{visit.anamnesis.summary}</p>
        </div>
        <div>
          <h3 className="font-bold underline mb-1">Diagnosa Sementara:</h3>
          <p className="pl-4">
            {visit.diagnosa[0].code} - {visit.diagnosa[0].name}
          </p>
        </div>
        <div>
          <h3 className="font-bold underline mb-1">
            Terapi/Tindakan yang Sudah Diberikan:
          </h3>
          <ul className="list-disc list-inside pl-4">
            {visit.tindakan.map((t, idx) => (
              <li key={idx}>{t.nama}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold underline mb-1">Alasan Rujukan:</h3>
          <p className="pl-4">{visit.rujukan.alasan}</p>
        </div>
      </div>

      {/* Closing */}
      <p className="mb-12 text-base leading-relaxed">
        Atas bantuannya, diucapkan terima kasih.
      </p>

      {/* Footer (Signature) */}
      <div className="flex justify-end items-center gap-4">
        <div className=" text-center w-72">
          <p className="mb-2">Surakarta, {today}</p>
          <p className="mb-24">Salam Sejawat,</p>
          <p className="font-bold border-b border-slate-800 inline-block min-w-[220px]">
            {visit.dokter.nama}
          </p>
          <p className="text-xs text-slate-500 mt-1">{visit.dokter.sip}</p>
        </div>
      </div>
    </div>
  );
});

export default SuratRujukanDocument;
