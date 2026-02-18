import React, { useState } from "react";
import {
  Package,
  AlertTriangle,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  TrendingUp,
  Archive,
  RefreshCw,
  DollarSign,
  Calendar,
  Hash,
  PackagePlus,
  History,
  Eye,
  FileText,
  ArrowLeft,
  Info,
} from "lucide-react";
import DataTable from "../../components/ui/DataTable";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import SelectInput from "../../components/ui/SelectInput";
import { dataObat, dataBMHP } from "../../data/mockObat";
import { formatRupiah } from "../../utils/formatters";

const InventoriPage = () => {
  // Initialize data by combining Obat and BMHP, and normalizing fields
  const [items, setItems] = useState(
    [...dataObat, ...dataBMHP].map((item, index) => ({
      ...item,
      id: item.id || `item-${index}`,
      stok:
        item.stok !== undefined
          ? item.stok
          : item.stock || Math.floor(Math.random() * 50),
      kategori: item.jenis || "Obat",
      hargaBeli: item.harga * 0.8, // Mock purchase price
      tglKadaluarsa: "2025-12-31", // Mock expiry
      status: item.status || "Aktif",
    })),
  );

  const [filterCategory, setFilterCategory] = useState("Semua");
  const [searchTerm, setSearchTerm] = useState("");

  // Modal States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isRestockModalOpen, setIsRestockModalOpen] = useState(false);
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedDetailItem, setSelectedDetailItem] = useState(null);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState(null);
  const [historyFilter, setHistoryFilter] = useState({ start: "", end: "" });
  const [currentItem, setCurrentItem] = useState(null);

  // Form Data State
  const initialFormState = {
    kode: "",
    nama: "",
    kategori: "Obat",
    stok: 0,
    satuan: "Pcs",
    hargaBeli: 0,
    harga: 0,
    tglKadaluarsa: "",
    status: "Aktif",
  };
  const [formData, setFormData] = useState(initialFormState);
  const [restockAmount, setRestockAmount] = useState("");

  // Purchase Modal State
  const [purchaseData, setPurchaseData] = useState({
    noNota: "",
    tglPembelian: new Date().toISOString().split("T")[0],
    supplier: "",
    keterangan: "",
  });
  const [purchaseItems, setPurchaseItems] = useState([]);
  const [newItemForm, setNewItemForm] = useState({
    itemId: "",
    qty: "",
    expDate: "",
    hargaBeli: "",
  });

  // Mock History Data
  const mockPurchases = [
    {
      id: 1,
      no_nota: "INV/2026/001",
      tgl: "2026-02-15",
      supplier: "PBF Kimia Farma",
      petugas: "Apoteker Budi",
      items: [
        {
          nama: "Paracetamol 500mg",
          qty: 100,
          satuan: "Box",
          expDate: "2027-12-31",
        },
        {
          nama: "Amoxicillin 500mg",
          qty: 50,
          satuan: "Box",
          expDate: "2027-06-30",
        },
      ],
    },
    {
      id: 2,
      no_nota: "INV/2026/002",
      tgl: "2026-02-20",
      supplier: "PBF Bina Sanfi",
      petugas: "Apoteker Siti",
      items: [
        { nama: "Vitamin C", qty: 200, satuan: "Botol", expDate: "2028-01-01" },
      ],
    },
  ];

  // Stats Calculation
  const totalItems = items.length;
  const criticalStockItems = items.filter((i) => i.stok < 10).length;
  const totalAssetValue = items.reduce(
    (acc, curr) => acc + curr.stok * curr.harga,
    0,
  );

  // Filtering Logic
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kode.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesCategory = true;
    if (filterCategory === "Obat") matchesCategory = item.kategori === "Obat";
    if (filterCategory === "BMHP") matchesCategory = item.kategori === "BMHP";
    if (filterCategory === "Stok Menipis") matchesCategory = item.stok < 10;

    return matchesSearch && matchesCategory;
  });

  // Filter History
  const filteredHistory = mockPurchases.filter((p) => {
    if (historyFilter.start && p.tgl < historyFilter.start) return false;
    if (historyFilter.end && p.tgl > historyFilter.end) return false;
    return true;
  });

  // Handlers
  const handleOpenAdd = () => {
    setCurrentItem(null);
    setFormData(initialFormState);
    setIsFormModalOpen(true);
  };

  const handleOpenDetail = (item) => {
    setSelectedDetailItem(item);
    setIsDetailModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setCurrentItem(item);
    setFormData(item);
    setIsFormModalOpen(true);
  };

  const handleOpenRestock = (item) => {
    setCurrentItem(item);
    setRestockAmount("");
    setIsRestockModalOpen(true);
  };

  const handleSaveItem = (e) => {
    e.preventDefault();
    if (currentItem) {
      // Edit
      setItems((prev) =>
        prev.map((item) =>
          item.id === currentItem.id ? { ...formData, id: item.id } : item,
        ),
      );
    } else {
      // Add
      setItems((prev) => [
        ...prev,
        { ...formData, id: Date.now(), stok: parseInt(formData.stok) },
      ]);
    }
    setIsFormModalOpen(false);
  };

  const handleSaveRestock = (e) => {
    e.preventDefault();
    if (!currentItem || !restockAmount) return;

    setItems((prev) =>
      prev.map((item) =>
        item.id === currentItem.id
          ? { ...item, stok: item.stok + parseInt(restockAmount) }
          : item,
      ),
    );
    setIsRestockModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus item ini?")) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  // Purchase Handlers
  const handleAddItemToPurchase = () => {
    if (!newItemForm.itemId || !newItemForm.qty) return;
    const item = items.find((i) => i.id.toString() === newItemForm.itemId);
    if (!item) return;

    setPurchaseItems((prev) => [
      ...prev,
      {
        ...item,
        qty: parseInt(newItemForm.qty),
        expDate: newItemForm.expDate,
        hargaBeli: newItemForm.hargaBeli,
        tempId: Date.now(),
      },
    ]);
    setNewItemForm({ itemId: "", qty: "", expDate: "", hargaBeli: "" });
  };

  const handleRemovePurchaseItem = (tempId) => {
    setPurchaseItems((prev) => prev.filter((i) => i.tempId !== tempId));
  };

  const handleSavePurchase = () => {
    const newItems = [...items];
    purchaseItems.forEach((pItem) => {
      const index = newItems.findIndex((i) => i.id === pItem.id);
      if (index !== -1) {
        newItems[index] = {
          ...newItems[index],
          stok: newItems[index].stok + pItem.qty,
        };
      }
    });
    setItems(newItems);
    setIsPurchaseModalOpen(false);
    setPurchaseItems([]);
  };

  // Helper: Calculate Expiration Status
  const getExpStatus = (dateStr) => {
    if (!dateStr)
      return { label: "Unknown", color: "text-slate-500 bg-slate-100" };
    const exp = new Date(dateStr);
    const today = new Date();
    const diffTime = exp - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0)
      return { label: "Expired", color: "text-red-700 bg-red-100" };
    if (diffDays < 180)
      return {
        label: "Mendekati Expired",
        color: "text-amber-700 bg-amber-100",
      };
    return { label: "Aman", color: "text-emerald-700 bg-emerald-100" };
  };

  // Helper: Get Batches for Item (FEFO Logic)
  const getItemBatches = (item) => {
    if (!item) return [];
    let batches = [];

    // 1. Collect from purchases
    mockPurchases.forEach((p) => {
      p.items.forEach((pi) => {
        if (pi.nama === item.nama) {
          batches.push({
            source: p.no_nota,
            date: p.tgl,
            exp: pi.expDate,
            qty: pi.qty,
          });
        }
      });
    });

    // 2. Add initial stock if purchases don't cover it
    const totalPurchased = batches.reduce((acc, b) => acc + b.qty, 0);
    if (batches.length === 0 || totalPurchased < item.stok) {
      batches.push({
        source: "Stok Awal / Opname",
        date: "-",
        exp: item.tglKadaluarsa,
        qty: Math.max(item.stok - totalPurchased, item.stok),
      });
    }

    // 3. Sort by Exp Date (FEFO)
    batches.sort((a, b) => new Date(a.exp) - new Date(b.exp));

    // 4. Simulate Consumption (FEFO): Reduce from earliest expiring batches if Total Batch Qty > Current Stock
    // Note: In a real app, batches would track their own remaining qty. Here we simulate it based on current total stock.
    const totalBatchQty = batches.reduce((acc, b) => acc + b.qty, 0);
    let soldQty = Math.max(0, totalBatchQty - item.stok);

    return batches
      .map((b) => {
        const remaining = Math.max(0, b.qty - soldQty);
        soldQty = Math.max(0, soldQty - b.qty);
        return { ...b, qty: remaining, status: getExpStatus(b.exp) };
      })
      .filter((b) => b.qty > 0);
  };

  const columns = [
    {
      header: "Kode & Nama",
      accessor: "nama",
      render: (item) => (
        <div>
          <div className="font-bold text-slate-800">{item.nama}</div>
          <div className="text-xs font-mono text-slate-500">{item.kode}</div>
        </div>
      ),
    },
    {
      header: "Kategori",
      accessor: "kategori",
      render: (item) => (
        <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-bold">
          {item.kategori}
        </span>
      ),
    },
    {
      header: "Stok",
      accessor: "stok",
      render: (item) => (
        <div
          className={`font-bold ${item.stok < 10 ? "text-red-600 flex items-center gap-1" : "text-slate-700"}`}
        >
          {item.stok < 10 && <AlertTriangle size={14} />}
          {item.stok}
        </div>
      ),
    },
    {
      header: "Satuan",
      accessor: "satuan",
    },
    {
      header: "Harga Jual",
      accessor: "harga",
      render: (item) => (
        <span className="font-mono text-slate-700">
          {formatRupiah(item.harga)}
        </span>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      render: (item) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-bold ${
            item.status === "Aktif"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {item.status}
        </span>
      ),
    },
    {
      header: "Aksi",
      render: (item) => (
        <button
          onClick={() => handleOpenDetail(item)}
          className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-md transition-colors text-sm font-medium shadow-sm"
        >
          <Info size={16} />
          Detail
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">
            Stok Obat & BMHP
          </h1>
          <p className="text-slate-600">
            Manajemen master data obat, dan bahan habis pakai.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 min-w-[160px]">
            <div className="p-2 bg-blue-100 rounded-full text-blue-600">
              <Package size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">
                Total Item
              </p>
              <p className="text-xl font-bold text-slate-800">{totalItems}</p>
            </div>
          </div>
          <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 min-w-[160px]">
            <div className="p-2 bg-red-100 rounded-full text-red-600">
              <AlertTriangle size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">
                Stok Kritis
              </p>
              <p className="text-xl font-bold text-red-600">
                {criticalStockItems}
              </p>
            </div>
          </div>
          {/* <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 min-w-[180px]">
            <div className="p-2 bg-emerald-100 rounded-full text-emerald-600">
              <DollarSign size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">
                Nilai Aset
              </p>
              <p className="text-lg font-bold text-slate-800">
                {formatRupiah(totalAssetValue)}
              </p>
            </div>
          </div> */}
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            {["Semua", "Obat", "BMHP", "Stok Menipis"].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilterCategory(tab)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                  filterCategory === tab
                    ? "bg-slate-800 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Cari kode atau nama..."
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setIsPurchaseModalOpen(true)}
            >
              <PackagePlus size={18} className="mr-2" /> Pembelian Stok
            </Button>
            <Button
              variant="outline"
              className="px-3"
              onClick={() => setIsHistoryModalOpen(true)}
              title="Riwayat Pembelian"
            >
              <History size={18} />
            </Button>
            {/* <Button variant="primary" onClick={handleOpenAdd}>
              <Plus size={18} className="mr-2" /> Tambah Item
            </Button> */}
          </div>
        </div>

        <DataTable columns={columns} data={filteredItems} />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={currentItem ? "Edit Item" : "Tambah Item Baru"}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSaveItem} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Kode Item
              </label>
              <input
                type="text"
                required
                className="w-full p-2 border rounded-md"
                value={formData.kode}
                onChange={(e) =>
                  setFormData({ ...formData, kode: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Nama Item
              </label>
              <input
                type="text"
                required
                className="w-full p-2 border rounded-md"
                value={formData.nama}
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Kategori
              </label>
              <SelectInput
                options={["Obat", "BMHP"]}
                value={formData.kategori}
                onChange={(e) =>
                  setFormData({ ...formData, kategori: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Satuan
              </label>
              <SelectInput
                options={["Tablet", "Strip", "Botol", "Pcs", "Box"]}
                value={formData.satuan}
                onChange={(e) =>
                  setFormData({ ...formData, satuan: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Harga Beli
              </label>
              <input
                type="number"
                className="w-full p-2 border rounded-md"
                value={formData.hargaBeli}
                onChange={(e) =>
                  setFormData({ ...formData, hargaBeli: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Harga Jual
              </label>
              <input
                type="number"
                required
                className="w-full p-2 border rounded-md"
                value={formData.harga}
                onChange={(e) =>
                  setFormData({ ...formData, harga: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Stok Awal
              </label>
              <input
                type="number"
                required
                className="w-full p-2 border rounded-md"
                value={formData.stok}
                onChange={(e) =>
                  setFormData({ ...formData, stok: e.target.value })
                }
                disabled={!!currentItem}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Tgl Kadaluarsa
              </label>
              <input
                type="date"
                className="w-full p-2 border rounded-md"
                value={formData.tglKadaluarsa}
                onChange={(e) =>
                  setFormData({ ...formData, tglKadaluarsa: e.target.value })
                }
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setIsFormModalOpen(false)}>
              Batal
            </Button>
            <Button variant="primary" type="submit">
              Simpan
            </Button>
          </div>
        </form>
      </Modal>

      {/* Purchase / Restock Modal */}
      <Modal
        isOpen={isPurchaseModalOpen}
        onClose={() => setIsPurchaseModalOpen(false)}
        title="Pembelian Obat / Stok Masuk"
        maxWidth="max-w-5xl"
        footer={
          <div className="flex justify-end gap-3 w-full">
            <Button
              variant="outline"
              onClick={() => setIsPurchaseModalOpen(false)}
            >
              Batal
            </Button>
            <Button
              variant="primary"
              onClick={handleSavePurchase}
              disabled={purchaseItems.length === 0}
            >
              Simpan Pembelian
            </Button>
          </div>
        }
      >
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Informasi Nota */}
          <div className="lg:w-1/3 space-y-4">
            <h3 className="font-bold text-slate-700 border-b border-slate-200 pb-2 mb-4">
              Informasi Nota
            </h3>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                No. Nota / Faktur
              </label>
              <div className="relative">
                <Hash
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  type="text"
                  className="w-full pl-10 pr-3 py-2 border rounded-md"
                  placeholder="INV-001"
                  value={purchaseData.noNota}
                  onChange={(e) =>
                    setPurchaseData({ ...purchaseData, noNota: e.target.value })
                  }
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Tanggal Pembelian
              </label>
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  type="date"
                  className="w-full pl-10 pr-3 py-2 border rounded-md"
                  value={purchaseData.tglPembelian}
                  onChange={(e) =>
                    setPurchaseData({
                      ...purchaseData,
                      tglPembelian: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Supplier
              </label>
              <SelectInput
                options={["PBF Kimia Farma", "PBF Bina Sanfi", "PBF Anugrah"]}
                value={purchaseData.supplier}
                onChange={(e) =>
                  setPurchaseData({ ...purchaseData, supplier: e.target.value })
                }
                placeholder="Pilih Supplier"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Keterangan
              </label>
              <textarea
                rows={3}
                className="w-full p-2 border rounded-md resize-none"
                placeholder="Catatan tambahan..."
                value={purchaseData.keterangan}
                onChange={(e) =>
                  setPurchaseData({
                    ...purchaseData,
                    keterangan: e.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px bg-slate-200"></div>

          {/* Right Column: Item Obat & Table */}
          <div className="lg:w-2/3 space-y-6">
            {/* Form Input Item */}
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div className="grid grid-cols-12 gap-3 items-end">
                <div className="col-span-5">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Pilih Obat
                  </label>
                  <SelectInput
                    options={items.map((i) => ({ value: i.id, label: i.nama }))}
                    value={newItemForm.itemId}
                    onChange={(e) =>
                      setNewItemForm({ ...newItemForm, itemId: e.target.value })
                    }
                    placeholder="Cari obat..."
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Qty
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="w-full p-2 border rounded-md"
                    placeholder="0"
                    value={newItemForm.qty}
                    onChange={(e) =>
                      setNewItemForm({ ...newItemForm, qty: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-3">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Exp. Date
                  </label>
                  <input
                    type="date"
                    className="w-full p-3 border rounded-md text-xs"
                    value={newItemForm.expDate}
                    onChange={(e) =>
                      setNewItemForm({
                        ...newItemForm,
                        expDate: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="col-span-2">
                  <Button
                    variant="primary"
                    className="w-full justify-center"
                    onClick={handleAddItemToPurchase}
                  >
                    <Plus size={18} />
                  </Button>
                </div>
              </div>
            </div>

            {/* Table Daftar Item */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-600 font-bold">
                  <tr>
                    <th className="px-4 py-2">Nama Obat</th>
                    <th className="px-4 py-2 w-20 text-center">Qty</th>
                    <th className="px-4 py-2 w-32">Exp. Date</th>
                    <th className="px-4 py-2 w-16 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {purchaseItems.length === 0 ? (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-4 py-8 text-center text-slate-400 italic"
                      >
                        Belum ada item obat yang dipilih.
                      </td>
                    </tr>
                  ) : (
                    purchaseItems.map((item) => (
                      <tr key={item.tempId}>
                        <td className="px-4 py-2 font-medium">{item.nama}</td>
                        <td className="px-4 py-2 text-center">{item.qty}</td>
                        <td className="px-4 py-2 text-slate-500">
                          {item.expDate || "-"}
                        </td>
                        <td className="px-4 py-2 text-center">
                          <button
                            onClick={() =>
                              handleRemovePurchaseItem(item.tempId)
                            }
                            className="text-red-500 hover:bg-red-50 p-1 rounded"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Modal>

      {/* History Modal */}
      <Modal
        isOpen={isHistoryModalOpen}
        onClose={() => {
          setIsHistoryModalOpen(false);
          setSelectedHistoryItem(null);
        }}
        title={
          selectedHistoryItem ? "Detail Pembelian" : "Riwayat Pembelian Stok"
        }
        maxWidth="max-w-4xl"
      >
        {selectedHistoryItem ? (
          <div className="space-y-6">
            {/* Header Info */}
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">
                  No. Nota
                </p>
                <p className="font-mono font-bold text-slate-800">
                  {selectedHistoryItem.no_nota}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">
                  Supplier
                </p>
                <p className="font-bold text-slate-800">
                  {selectedHistoryItem.supplier}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">
                  Tanggal
                </p>
                <p className="font-bold text-slate-800">
                  {selectedHistoryItem.tgl}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">
                  Petugas
                </p>
                <p className="font-bold text-slate-800">
                  {selectedHistoryItem.petugas}
                </p>
              </div>
            </div>

            {/* Detail Table */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-600 font-bold">
                  <tr>
                    <th className="px-4 py-2">Nama Obat</th>
                    <th className="px-4 py-2">Qty Masuk</th>
                    <th className="px-4 py-2">Satuan</th>
                    <th className="px-4 py-2">Tgl Kadaluarsa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedHistoryItem.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2 font-medium">{item.nama}</td>
                      <td className="px-4 py-2 font-bold">{item.qty}</td>
                      <td className="px-4 py-2 text-slate-500">
                        {item.satuan}
                      </td>
                      <td className="px-4 py-2 text-slate-500">
                        {item.expDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end">
              <Button
                variant="outline"
                onClick={() => setSelectedHistoryItem(null)}
              >
                <ArrowLeft size={16} className="mr-2" /> Kembali
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex gap-4 items-end bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-500 mb-1">
                  Dari Tanggal
                </label>
                <input
                  type="date"
                  className="w-full p-2 border rounded-md text-sm"
                  value={historyFilter.start}
                  onChange={(e) =>
                    setHistoryFilter({
                      ...historyFilter,
                      start: e.target.value,
                    })
                  }
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-500 mb-1">
                  Sampai Tanggal
                </label>
                <input
                  type="date"
                  className="w-full p-2 border rounded-md text-sm"
                  value={historyFilter.end}
                  onChange={(e) =>
                    setHistoryFilter({ ...historyFilter, end: e.target.value })
                  }
                />
              </div>
              <div className="pb-0.5">
                <Button
                  variant="outline"
                  onClick={() => setHistoryFilter({ start: "", end: "" })}
                >
                  Reset
                </Button>
              </div>
            </div>

            {/* Main Table */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-600 font-bold">
                  <tr>
                    <th className="px-4 py-3">Tgl Pembelian</th>
                    <th className="px-4 py-3">No. Nota</th>
                    <th className="px-4 py-3">Supplier</th>
                    <th className="px-4 py-3 text-center">Total Item</th>
                    <th className="px-4 py-3">Petugas</th>
                    <th className="px-4 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredHistory.length > 0 ? (
                    filteredHistory.map((purchase) => (
                      <tr key={purchase.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3">{purchase.tgl}</td>
                        <td className="px-4 py-3 font-mono font-medium text-slate-700 flex items-center gap-2">
                          <FileText size={14} className="text-slate-400" />
                          {purchase.no_nota}
                        </td>
                        <td className="px-4 py-3">{purchase.supplier}</td>
                        <td className="px-4 py-3 text-center font-bold">
                          {purchase.items.length}
                        </td>
                        <td className="px-4 py-3 text-slate-500">
                          {purchase.petugas}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => setSelectedHistoryItem(purchase)}
                            className="text-blue-600 hover:bg-blue-50 p-1.5 rounded-md transition-colors"
                            title="Lihat Detail"
                          >
                            <Eye size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-4 py-8 text-center text-slate-400 italic"
                      >
                        Tidak ada riwayat pembelian.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Modal>

      {/* Restock Modal */}
      <Modal
        isOpen={isRestockModalOpen}
        onClose={() => setIsRestockModalOpen(false)}
        title={`Restock: ${currentItem?.nama}`}
        maxWidth="max-w-sm"
      >
        <form onSubmit={handleSaveRestock} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Jumlah Masuk
            </label>
            <input
              type="number"
              min="1"
              required
              autoFocus
              className="w-full p-2 border rounded-md text-lg font-bold"
              value={restockAmount}
              onChange={(e) => setRestockAmount(e.target.value)}
              placeholder="0"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => setIsRestockModalOpen(false)}
            >
              Batal
            </Button>
            <Button variant="primary" type="submit">
              Tambah Stok
            </Button>
          </div>
        </form>
      </Modal>

      {/* History Modal */}
      <Modal
        isOpen={isHistoryModalOpen}
        onClose={() => {
          setIsHistoryModalOpen(false);
          setSelectedHistoryItem(null);
        }}
        title={
          selectedHistoryItem ? "Detail Pembelian" : "Riwayat Pembelian Stok"
        }
        maxWidth="max-w-4xl"
      >
        {selectedHistoryItem ? (
          <div className="space-y-6">
            {/* Header Info */}
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">
                  No. Nota
                </p>
                <p className="font-mono font-bold text-slate-800">
                  {selectedHistoryItem.noNota}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">
                  Supplier
                </p>
                <p className="font-bold text-slate-800">
                  {selectedHistoryItem.supplier}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">
                  Tanggal
                </p>
                <p className="font-bold text-slate-800">
                  {selectedHistoryItem.tglPembelian}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">
                  Petugas
                </p>
                <p className="font-bold text-slate-800">
                  {selectedHistoryItem.petugas}
                </p>
              </div>
            </div>

            {/* Detail Table */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-600 font-bold">
                  <tr>
                    <th className="px-4 py-2">Nama Obat</th>
                    <th className="px-4 py-2">Qty Masuk</th>
                    <th className="px-4 py-2">Satuan</th>
                    <th className="px-4 py-2">Tgl Kadaluarsa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedHistoryItem.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2 font-medium">{item.nama}</td>
                      <td className="px-4 py-2 font-bold">{item.qty}</td>
                      <td className="px-4 py-2 text-slate-500">
                        {item.satuan}
                      </td>
                      <td className="px-4 py-2 text-slate-500">
                        {item.expDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end">
              <Button
                variant="outline"
                onClick={() => setSelectedHistoryItem(null)}
              >
                <ArrowLeft size={16} className="mr-2" /> Kembali
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex gap-4 items-end bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-500 mb-1">
                  Dari Tanggal
                </label>
                <input
                  type="date"
                  className="w-full p-2 border rounded-md text-sm"
                  value={historyFilter.start}
                  onChange={(e) =>
                    setHistoryFilter({
                      ...historyFilter,
                      start: e.target.value,
                    })
                  }
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-500 mb-1">
                  Sampai Tanggal
                </label>
                <input
                  type="date"
                  className="w-full p-2 border rounded-md text-sm"
                  value={historyFilter.end}
                  onChange={(e) =>
                    setHistoryFilter({ ...historyFilter, end: e.target.value })
                  }
                />
              </div>
              <div className="pb-0.5">
                <Button
                  variant="outline"
                  onClick={() => setHistoryFilter({ start: "", end: "" })}
                >
                  Reset
                </Button>
              </div>
            </div>

            {/* Main Table */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-600 font-bold">
                  <tr>
                    <th className="px-4 py-3">Tgl Pembelian</th>
                    <th className="px-4 py-3">No. Nota</th>
                    <th className="px-4 py-3">Supplier</th>
                    <th className="px-4 py-3 text-center">Total Item</th>
                    <th className="px-4 py-3">Petugas</th>
                    <th className="px-4 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredHistory.length > 0 ? (
                    filteredHistory.map((purchase) => (
                      <tr key={purchase.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3">{purchase.tgl}</td>
                        <td className="px-4 py-3 font-mono font-medium text-slate-700 flex items-center gap-2">
                          <FileText size={14} className="text-slate-400" />
                          {purchase.no_nota}
                        </td>
                        <td className="px-4 py-3">{purchase.supplier}</td>
                        <td className="px-4 py-3 text-center font-bold">
                          {purchase.items.length}
                        </td>
                        <td className="px-4 py-3 text-slate-500">
                          {purchase.petugas}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => setSelectedHistoryItem(purchase)}
                            className="text-blue-600 hover:bg-blue-50 p-1.5 rounded-md transition-colors"
                            title="Lihat Detail"
                          >
                            <Eye size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-4 py-8 text-center text-slate-400 italic"
                      >
                        Tidak ada riwayat pembelian.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Modal>

      {/* Restock Modal */}
      <Modal
        isOpen={isRestockModalOpen}
        onClose={() => setIsRestockModalOpen(false)}
        title={`Restock: ${currentItem?.nama}`}
        maxWidth="max-w-sm"
      >
        <form onSubmit={handleSaveRestock} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Jumlah Masuk
            </label>
            <input
              type="number"
              min="1"
              required
              autoFocus
              className="w-full p-2 border rounded-md text-lg font-bold"
              value={restockAmount}
              onChange={(e) => setRestockAmount(e.target.value)}
              placeholder="0"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => setIsRestockModalOpen(false)}
            >
              Batal
            </Button>
            <Button variant="primary" type="submit">
              Tambah Stok
            </Button>
          </div>
        </form>
      </Modal>

      {/* Detail Stok Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Rincian Stok: ${selectedDetailItem?.nama || ""} (${selectedDetailItem?.kode || ""})`}
        maxWidth="max-w-3xl"
        footer={
          <Button variant="outline" onClick={() => setIsDetailModalOpen(false)}>
            Tutup
          </Button>
        }
      >
        {selectedDetailItem && (
          <div className="space-y-6">
            {/* Summary */}
            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">
                  Total Stok Saat Ini
                </p>
                <p className="text-2xl font-bold text-slate-800">
                  {selectedDetailItem.stok}{" "}
                  <span className="text-sm font-medium text-slate-500">
                    {selectedDetailItem.satuan}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">
                  Kategori
                </p>
                <p className="text-lg font-medium text-slate-700">
                  {selectedDetailItem.kategori}
                </p>
              </div>
            </div>

            {/* Batch Table */}
            <div>
              <h3 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                <History size={18} className="text-slate-400" /> Riwayat Batch &
                Expired (FEFO)
              </h3>
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-slate-600 font-bold">
                    <tr>
                      <th className="px-4 py-2">No. Batch / Nota</th>
                      <th className="px-4 py-2">Tgl Kadaluarsa</th>
                      <th className="px-4 py-2 text-center">Qty Tersedia</th>
                      <th className="px-4 py-2 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {getItemBatches(selectedDetailItem).map((batch, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-4 py-2 font-mono text-slate-600">
                          {batch.source}
                        </td>
                        <td className="px-4 py-2">{batch.exp}</td>
                        <td className="px-4 py-2 text-center font-bold">
                          {batch.qty}
                        </td>
                        <td className="px-4 py-2 text-center">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-bold ${batch.status.color}`}
                          >
                            {batch.status.label}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {getItemBatches(selectedDetailItem).length === 0 && (
                      <tr>
                        <td
                          colSpan="4"
                          className="px-4 py-8 text-center text-slate-400 italic"
                        >
                          Stok habis atau tidak ada data batch.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Restock Modal */}
      <Modal
        isOpen={isRestockModalOpen}
        onClose={() => setIsRestockModalOpen(false)}
        title={`Restock: ${currentItem?.nama}`}
        maxWidth="max-w-sm"
      >
        <form onSubmit={handleSaveRestock} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Jumlah Masuk
            </label>
            <input
              type="number"
              min="1"
              required
              autoFocus
              className="w-full p-2 border rounded-md text-lg font-bold"
              value={restockAmount}
              onChange={(e) => setRestockAmount(e.target.value)}
              placeholder="0"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => setIsRestockModalOpen(false)}
            >
              Batal
            </Button>
            <Button variant="primary" type="submit">
              Tambah Stok
            </Button>
          </div>
        </form>
      </Modal>

      {/* Detail Stok Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Rincian Stok: ${selectedDetailItem?.nama || ""} (${selectedDetailItem?.kode || ""})`}
        maxWidth="max-w-3xl"
        footer={
          <Button variant="outline" onClick={() => setIsDetailModalOpen(false)}>
            Tutup
          </Button>
        }
      >
        {selectedDetailItem && (
          <div className="space-y-6">
            {/* Summary */}
            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">
                  Total Stok Saat Ini
                </p>
                <p className="text-2xl font-bold text-slate-800">
                  {selectedDetailItem.stok}{" "}
                  <span className="text-sm font-medium text-slate-500">
                    {selectedDetailItem.satuan}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">
                  Kategori
                </p>
                <p className="text-lg font-medium text-slate-700">
                  {selectedDetailItem.kategori}
                </p>
              </div>
            </div>

            {/* Batch Table */}
            <div>
              <h3 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                <History size={18} className="text-slate-400" /> Riwayat Batch &
                Expired (FEFO)
              </h3>
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-slate-600 font-bold">
                    <tr>
                      <th className="px-4 py-2">No. Batch / Nota</th>
                      <th className="px-4 py-2">Tgl Kadaluarsa</th>
                      <th className="px-4 py-2 text-center">Qty Tersedia</th>
                      <th className="px-4 py-2 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {getItemBatches(selectedDetailItem).map((batch, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-4 py-2 font-mono text-slate-600">
                          {batch.source}
                        </td>
                        <td className="px-4 py-2">{batch.exp}</td>
                        <td className="px-4 py-2 text-center font-bold">
                          {batch.qty}
                        </td>
                        <td className="px-4 py-2 text-center">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-bold ${batch.status.color}`}
                          >
                            {batch.status.label}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {getItemBatches(selectedDetailItem).length === 0 && (
                      <tr>
                        <td
                          colSpan="4"
                          className="px-4 py-8 text-center text-slate-400 italic"
                        >
                          Stok habis atau tidak ada data batch.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default InventoriPage;
