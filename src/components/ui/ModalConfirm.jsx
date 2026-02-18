import React from "react";
import { AlertTriangle, X } from "lucide-react";
import Button from "./Button";

const ModalConfirm = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  isLoading,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Border Danger di Atas */}
        <div className="h-1.5 bg-danger w-full"></div>

        <div className="p-6">
          <div className="flex flex-col items-center text-center">
            {/* Icon Warning Bulat */}
            <div className="w-16 h-16 bg-red-50 text-danger rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-sm">
              <AlertTriangle size={32} />
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{message}</p>
          </div>

          <div className="mt-8 flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={isLoading}
            >
              Batal
            </Button>
            <Button
              variant="danger"
              className="flex-1 shadow-lg shadow-red-200"
              onClick={onConfirm}
              isLoading={isLoading}
            >
              Ya, Hapus
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalConfirm;
