// c:\PROJECT\WEBSITE\syncare\src\components\documents\ResepDocument.jsx
import React, { forwardRef } from "react";
import { Cross } from "lucide-react";

const ResepDocument = forwardRef(
  (
    {
      visit,
      resepList,
      doctorName = "dr. Fulan",
      doctorSip = "SIP. 123/DU/2026",
    },
    ref,
  ) => {
    if (!visit) return null;

    const today = new Date().toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Helper for Roman Numerals
    const toRoman = (num) => {
      if (!num) return "";
      const roman = {
        M: 1000,
        CM: 900,
        D: 500,
        CD: 400,
        C: 100,
        XC: 90,
        L: 50,
        XL: 40,
        X: 10,
        IX: 9,
        V: 5,
        IV: 4,
        I: 1,
      };
      let str = "";
      for (let i of Object.keys(roman)) {
        let q = Math.floor(num / roman[i]);
        num -= q * roman[i];
        str += i.repeat(q);
      }
      return str;
    };

    console.log("visit ", visit);
    console.log("resepList ", resepList);
    return (
      /* PENTING: Kita pisahkan 'ref' ke dalam container yang punya 
         dimensi pasti A4 agar tidak terpengaruh layout luar 
      */

      <div
        ref={ref}
        className="w-[210mm] h-[297mm] p-[20mm] mx-auto bg-white text-slate-900 font-serif relative"
        style={{
          // Style ini memastikan background warna (header) ter-print
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact",
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-6 mb-4">
          {/* Paksa warna emerald muncul di print dengan bg-opacity-100 atau style inline */}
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

        {/* Double Border - Gunakan border-b untuk garis yang lebih tajam saat diprint */}
        <div className="border-b-4 border-double border-slate-800 mb-8 pt-2"></div>

        {/* Patient Info */}
        <div className="mb-8 text-[13px]">
          <div className="grid grid-cols-[120px_1fr] gap-y-1">
            <span className="font-bold">Nama Pasien</span>
            <span className="font-medium uppercase">: {visit.pasien.nama}</span>
            <span className="font-bold">Umur / No. RM</span>
            <span>
              : {/* ... hitung umur ... */} Tahun / {visit.pasien.no_rm}
            </span>
            <span className="font-bold">Alamat</span>
            <span>
              : {/* ... hitung umur ... */} {visit.pasien.alamat}
            </span>
            <span className="font-bold">Tgl. Periksa</span>
            <span>: {today}</span>
          </div>
        </div>

        {/* Content (Rx) */}
        <div className="space-y-8 mb-12 min-h-125">
          {resepList.map((item, idx) => (
            <div key={idx} className="pb-4">
              <div className="flex items-start gap-4">
                <span className="text-4xl font-bold italic text-slate-800 font-serif">
                  R/
                </span>
                <div className="flex-1 pt-2 border-b border-slate-200">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-lg">
                      {item.nama} {item.satuan && `(${item.satuan})`}
                    </span>
                    <span className="font-bold text-lg">
                      No. {toRoman(item.jumlah)}
                    </span>
                  </div>
                  <div className="pb-2">
                    <span className="italic text-slate-700 font-medium">
                      S {item.aturan}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer - Posisikan absolut di bawah kertas */}
        <div className="absolute bottom-[40mm] right-[20mm] text-center w-64">
          <p className="mb-24">Surakarta, {today}</p>
          <p className="font-bold border-b border-slate-800 inline-block min-w-[200px]">
            {doctorName}
          </p>
          <p className="text-xs text-slate-500 mt-1">{doctorSip}</p>
        </div>

        {/* Watermark/Disclaimer */}
        <div className="absolute bottom-[10mm] left-0 right-0 text-center">
          <div className="border-t border-slate-100 mx-20 mb-2"></div>
          <p className="text-[9px] uppercase tracking-widest text-slate-400">
            Dokumen ini dihasilkan secara otomatis oleh Syncare E-Medical Record
          </p>
        </div>
      </div>
    );
  },
);

export default ResepDocument;
