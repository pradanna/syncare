import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import MasterPoli from "./pages/master/MasterPoli";
import MasterDokter from "./pages/master/MasterDokter";
import DetailDokter from "./pages/master/DetailDokter";
import MasterTarif from "./pages/master/MasterTarif";
import MasterObat from "./pages/master/MasterObat";
import PendaftaranDashboard from "./pages/pendaftaran/PendaftaranDashboard";
import PasienBaruForm from "./pages/pendaftaran/PasienBaruForm";
import PasienLamaForm from "./pages/pendaftaran/PasienLamaForm";
import PoliDashboard from "./pages/poliklinik/PoliDashboard";
import PemeriksaanPage from "./pages/poliklinik/PemeriksaanPage";
import MasterDiagnosaPage from "./pages/master/MasterDiagnosaPage";
import FarmasiDashboard from "./pages/farmasi/FarmasiDashboard";
import FarmasiProsesPage from "./pages/farmasi/FarmasiProsesPage";
import InventoriPage from "./pages/farmasi/InventoriPage";
import KasirDashboard from "./pages/kasir/KasirDashboard";
import KasirCheckoutPage from "./pages/kasir/KasirCheckoutPage";
import DisplayAntrianPage from "./pages/DisplayAntrianPage";
// Import pages nanti disini...

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* MAINLAYOUT DENGAN PADDING */}
        <Route path="/" element={<MainLayout />}>
          {/* Halaman Dashboard */}
          <Route index element={<Dashboard />} />

          {/* master */}
          <Route path="master/poli" element={<MasterPoli />} />
          <Route path="master/dokter" element={<MasterDokter />} />
          <Route path="master/dokter/:id" element={<DetailDokter />} />
          <Route path="master/obat" element={<MasterObat />} />
          <Route path="master/tarif" element={<MasterTarif />} />
          <Route path="master/diagnose" element={<MasterDiagnosaPage />} />

          {/* pendaftaran */}
          <Route path="pendaftaran" element={<PendaftaranDashboard />} />
          <Route path="pendaftaran/baru" element={<PasienBaruForm />} />
          <Route path="pendaftaran/lama" element={<PasienLamaForm />} />

          {/* poliklinik */}
          <Route path="poliklinik" element={<PoliDashboard />} />

          {/* farmasi */}
          <Route path="farmasi" element={<FarmasiDashboard />} />
          <Route path="farmasi/inventori" element={<InventoriPage />} />

          {/* kasir */}
          <Route path="kasir" element={<KasirDashboard />} />

          {/* dst... */}
        </Route>

        {/* MAINLAYOUT TANPA PADDING */}
        <Route path="/" element={<MainLayout noMainPadding={true} />}>
          <Route
            path="poliklinik/pemeriksaan/:id"
            element={<PemeriksaanPage />}
          />
          <Route path="farmasi/proses/:id" element={<FarmasiProsesPage />} />
          <Route path="kasir/checkout/:id" element={<KasirCheckoutPage />} />
        </Route>

        {/* Display Antrian (Standalone) */}
        <Route path="/display" element={<DisplayAntrianPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
