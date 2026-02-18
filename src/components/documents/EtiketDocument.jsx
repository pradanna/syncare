import React, { forwardRef } from "react";

const EtiketDocument = forwardRef(({ visit }, ref) => {
  if (!visit || !visit.resep) return null;

  console.log("visit ", visit);

  const today = new Date().toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div ref={ref}>
      {visit.resep.map((item, idx) => (
        <div
          key={idx}
          className="w-[80mm] h-[50mm] p-2 border border-slate-900 bg-white text-slate-900 font-sans text-xs leading-tight relative mb-4"
          style={{ pageBreakAfter: "always" }}
        >
          <div className="text-center font-bold border-b border-slate-900 pb-1 mb-1">
            KLINIK PRATAMA SEHAT SELALU
          </div>
          <div className="mb-1 flex justify-between items-start">
            <div>
              <span className="font-bold">Pasien:</span> {visit.pasien.nama}
            </div>
            <div className="font-mono font-bold">{visit.pasien.no_rm}</div>
          </div>
          <div className="mb-1">
            <span className="font-bold">Tanggal:</span> {today}
          </div>
          <div className="border-t border-slate-900 my-1"></div>
          <div className="font-bold text-sm mb-1">{item.nama}</div>
          <div className="italic">{item.aturan}</div>
          <div className="border-t border-slate-900 mt-2 pt-1 text-[8px] text-center absolute bottom-2 left-2 right-2">
            Semoga Lekas Sembuh
          </div>
        </div>
      ))}
    </div>
  );
});

export default EtiketDocument;
