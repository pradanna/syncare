import React from "react";
import { Loader2 } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility function untuk menggabungkan class (bisa dipisah ke file utils/cn.js nanti)
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className,
  isLoading = false,
  disabled,
  type = "button",
  ...props
}) => {
  // 1. Base Styles (Wajib ada di semua button)
  const baseStyles =
    "inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";

  // 2. Variants (Warna & Gaya)
  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary-dark focus:ring-primary shadow-sm hover:shadow-md",
    secondary:
      "bg-secondary text-white hover:bg-secondary-dark focus:ring-secondary shadow-sm hover:shadow-md",
    outline:
      "border border-border bg-white text-text-main hover:bg-surface focus:ring-gray-200",
    danger: "bg-danger text-white hover:bg-red-600 focus:ring-danger",
    ghost: "text-primary bg-transparent hover:bg-primary-light/50",
    link: "text-primary underline-offset-4 hover:underline p-0 h-auto",
  };

  // 3. Sizes (Ukuran Padding & Text)
  const sizes = {
    sm: "h-8 px-3 text-xs", // Untuk Tabel / Filter
    md: "h-10 px-4 text-sm", // Default (Form umum)
    lg: "h-12 px-8 text-base", // Login / CTA Besar
    icon: "h-10 w-10 p-2", // Khusus tombol icon kotak
  };

  return (
    <button
      type={type}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className,
        "cursor-pointer",
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
};

export default Button;
