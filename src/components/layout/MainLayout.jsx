import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

// 1. Terima prop noMainPadding, default false
const MainLayout = ({ noMainPadding = false }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar (Fixed width 64 = 16rem / 256px) */}
      <Sidebar isOpen={isSidebarOpen} />

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <Navbar onSidebarToggle={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* 2. Gunakan Conditional Rendering pada className */}
        <main
          className={`flex-1 overflow-y-auto ${
            noMainPadding ? "p-0" : "p-6 md:p-8"
          }`}
        >
          {/* Outlet adalah tempat halaman (Dashboard, Pendaftaran, dll) dirender */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
