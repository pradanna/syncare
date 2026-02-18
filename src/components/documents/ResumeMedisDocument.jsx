import React, { forwardRef } from "react";
import { Cross } from "lucide-react";

const ResumeMedisDocument = forwardRef(({ visit }, ref) => {
  if (!visit) return null;

  const { pasien, dokter, anamnesis, diagnosa, tindakan } = visit;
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

  return (
    <div
      ref={ref}
      className="w-[210mm] h-[297mm] p-[20mm] mx-auto bg-white text-slate-900 font-serif relative"
      style={{
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact",
      }}
    >
      {/* Header (Sama dengan ResepDocument) */}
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
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold underline uppercase tracking-wide">
          Resume Medis Pasien
        </h2>
      </div>

      {/* Section 1: Identitas Pasien */}
      <div className="mb-6">
        <h3 className="font-bold border-b border-slate-400 mb-2 pb-1 uppercase text-sm">
          I. Identitas Pasien
        </h3>
        <div className="grid grid-cols-[140px_1fr] gap-y-1 text-sm">
          <span className="font-bold">Nama Lengkap</span>
          <span>: {pasien.nama}</span>
          <span className="font-bold">No. Rekam Medis</span>
          <span>: {pasien.no_rm}</span>
          <span className="font-bold">Tgl. Lahir / Umur</span>
          <span>
            : {pasien.tgl_lahir} ({calculateAge(pasien.tgl_lahir)} Tahun)
          </span>
          <span className="font-bold">Jenis Kelamin</span>
          <span>: {pasien.gender}</span>
          <span className="font-bold">Alamat</span>
          <span>: {pasien.alamat}</span>
        </div>
      </div>

      {/* Section 2: Riwayat Pemeriksaan */}
      <div className="mb-6">
        <h3 className="font-bold border-b border-slate-400 mb-2 pb-1 uppercase text-sm">
          II. Riwayat Pemeriksaan (Anamnesis & Fisik)
        </h3>
        <div className="space-y-3 text-sm">
          <div>
            <span className="font-bold block mb-1">Keluhan Utama:</span>
            <p className="pl-4">{anamnesis?.keluhan_utama || "-"}</p>
          </div>
          <div>
            <span className="font-bold block mb-1">Riwayat Penyakit:</span>
            <p className="pl-4">{anamnesis?.lama_sakit || "-"}</p>
          </div>

          <div className="mt-4">
            <span className="font-bold block mb-2">Tanda Vital:</span>
            <table className="w-full border-collapse border border-slate-300 text-sm">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 p-1">TD (mmHg)</th>
                  <th className="border border-slate-300 p-1">Nadi (bpm)</th>
                  <th className="border border-slate-300 p-1">Suhu (°C)</th>
                  <th className="border border-slate-300 p-1">BB (kg)</th>
                  <th className="border border-slate-300 p-1">TB (cm)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center">
                  <td className="border border-slate-300 p-1">
                    {anamnesis?.tensi || "-"}
                  </td>
                  <td className="border border-slate-300 p-1">
                    {anamnesis?.nadi || "-"}
                  </td>
                  <td className="border border-slate-300 p-1">
                    {anamnesis?.suhu || "-"}
                  </td>
                  <td className="border border-slate-300 p-1">
                    {anamnesis?.berat_badan || "-"}
                  </td>
                  <td className="border border-slate-300 p-1">
                    {anamnesis?.tinggi_badan || "-"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Section 3: Diagnosa & Tindakan */}
      <div className="mb-6">
        <h3 className="font-bold border-b border-slate-400 mb-2 pb-1 uppercase text-sm">
          III. Diagnosa & Tindakan
        </h3>
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <span className="font-bold block mb-1 underline">
              Diagnosa (ICD-10):
            </span>
            <ul className="list-disc list-inside pl-2">
              {diagnosa && diagnosa.length > 0 ? (
                diagnosa.map((d, idx) => (
                  <li key={idx}>
                    <span className="font-mono font-bold">{d.code}</span> -{" "}
                    {d.name}
                    {d.type === "Utama" && (
                      <span className="text-xs ml-1 font-bold">(Utama)</span>
                    )}
                  </li>
                ))
              ) : (
                <li>-</li>
              )}
            </ul>
          </div>
          <div>
            <span className="font-bold block mb-1 underline">
              Tindakan / Prosedur:
            </span>
            <ul className="list-disc list-inside pl-2">
              {tindakan && tindakan.length > 0 ? (
                tindakan.map((t, idx) => <li key={idx}>{t.nama}</li>)
              ) : (
                <li>-</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Section 4: Edukasi */}
      <div className="mb-12">
        <h3 className="font-bold border-b border-slate-400 mb-2 pb-1 uppercase text-sm">
          IV. Edukasi & Rencana Tindak Lanjut
        </h3>
        <div className="border border-slate-200 rounded p-4 min-h-[80px] text-sm">
          <p className="text-slate-500 italic">
            Instruksi dokter / edukasi pasien...
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-end items-center gap-4">
        <div className="text-center w-64">
          <p className="mb-24">Surakarta, {today}</p>
          <p className="font-bold border-b border-slate-800 inline-block min-w-[200px]">
            {dokter?.nama || "dr. Pemeriksa"}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {dokter?.sip || "SIP. -"}
          </p>
        </div>

        {/* Watermark */}
        <div className="absolute bottom-[10mm] left-0 right-0 text-center">
          <div className="border-t border-slate-100 mx-20 mb-2"></div>
          <p className="text-[9px] uppercase tracking-widest text-slate-400">
            Dokumen ini dihasilkan secara otomatis oleh Syncare E-Medical Record
          </p>
        </div>
      </div>
    </div>
  );
});

export default ResumeMedisDocument;
