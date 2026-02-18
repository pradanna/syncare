import React, { useState, useEffect } from "react";
import { mockVisits } from "../data/mockVisits";
import { Clock, Calendar } from "lucide-react";

const DisplayAntrianPage = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentCall, setCurrentCall] = useState(null);
  const [otherCalls, setOtherCalls] = useState([]);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate fetching queue data
  useEffect(() => {
    // Find the latest "Sedang Dilayani" or "Dipanggil"
    const active = mockVisits.find(
      (v) => v.status === "Sedang Dilayani" || v.status === "Dipanggil",
    );

    // Find others for the side list (excluding the active one)
    const others = mockVisits
      .filter(
        (v) =>
          (v.status === "Sedang Dilayani" || v.status === "Dipanggil") &&
          v.id !== active?.id,
      )
      .slice(0, 3);

    setCurrentCall(active || null);
    setOtherCalls(others);

    // Simulate voice announcement when active call changes
    if (active) {
      playCallSound(active.no_antrian, "Poli Umum"); // Mock poli for now
    }
  }, []); // In a real app, this would depend on a websocket or polling

  const playCallSound = (number, poli) => {
    if ("speechSynthesis" in window) {
      const text = `Nomor antrian, ${number.split("").join(" ")}, silakan menuju ${poli}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "id-ID";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-hidden flex flex-col font-sans">
      {/* Header: Logo & Clock */}
      <header className="h-24 bg-slate-800 flex items-center justify-between px-8 border-b border-slate-700 shadow-lg z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="text-2xl font-black text-white">S</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              KLINIK PRATAMA SEHAT SELALU
            </h1>
            <p className="text-slate-400 text-sm">
              Jl. Kesehatan No. 123, Surakarta
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-mono font-bold text-emerald-400 flex items-center justify-end gap-3">
            <Clock size={32} />
            {formatTime(currentTime)}
          </div>
          <div className="text-slate-400 font-medium flex items-center justify-end gap-2 mt-1">
            <Calendar size={16} />
            {formatDate(currentTime)}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 grid grid-cols-12 gap-6">
        {/* Left: Video / Media Area (7 Cols) */}
        <div className="col-span-7 bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-800 relative">
          {/* Placeholder for Video */}
          <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
            <p className="text-slate-600 font-bold text-xl">
              Area Video Edukasi / Promosi
            </p>
          </div>
          {/* <iframe
            className="w-full h-full object-cover"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&controls=0&loop=1"
            title="Clinic Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe> */}
        </div>

        {/* Right: Queue Info (5 Cols) */}
        <div className="col-span-5 flex flex-col gap-6">
          {/* Current Call Box */}
          <div className="flex-1 bg-white rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-2xl border-l-[16px] border-emerald-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-500 text-white px-6 py-2 rounded-bl-2xl font-bold text-lg">
              SEDANG DIPANGGIL
            </div>
            <h2 className="text-3xl font-bold text-slate-500 mb-4 uppercase tracking-widest">
              Nomor Antrian
            </h2>
            <div className="text-[120px] leading-none font-black text-slate-900 tracking-tighter mb-6">
              {currentCall ? currentCall.no_antrian : "---"}
            </div>
            <div className="w-full h-px bg-slate-200 mb-6"></div>
            <h3 className="text-4xl font-bold text-emerald-600">POLI UMUM</h3>
          </div>

          {/* Other Queues Grid */}
          <div className="h-1/3 grid grid-cols-2 gap-4">
            {otherCalls.map((call, idx) => (
              <div
                key={idx}
                className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex flex-col items-center justify-center"
              >
                <span className="text-slate-400 text-sm font-bold uppercase mb-1">
                  Poli Gigi
                </span>
                <span className="text-4xl font-bold text-white">
                  {call.no_antrian}
                </span>
              </div>
            ))}
            {/* Placeholder if empty */}
            {otherCalls.length < 2 && (
              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex flex-col items-center justify-center opacity-50">
                <span className="text-slate-500 text-sm font-bold uppercase mb-1">
                  Poli Anak
                </span>
                <span className="text-4xl font-bold text-slate-600">---</span>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer: Running Text */}
      <footer className="h-16 bg-emerald-600 flex items-center overflow-hidden relative">
        <div className="whitespace-nowrap animate-marquee text-2xl font-bold text-white px-4 w-full">
          Selamat Datang di Klinik Pratama Sehat Selalu. Budayakan antri demi
          kenyamanan bersama. Jagalah kebersihan lingkungan klinik. Terima kasih
          atas kepercayaan Anda.
        </div>
      </footer>
    </div>
  );
};

export default DisplayAntrianPage;
