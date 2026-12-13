import React from "react";
import "../index.css";

const WHATSAPP_NUMBER = "919404557931";

export const formatINR = (amount) =>
  Number(amount || 0).toLocaleString("en-IN");

export const openWhatsAppMessage = (customMessage) => {
  const defaultMsg =
    "॥ श्री स्वामी समर्थ ॥%0ANamaskar *Shree Swami Samarth Home Cleaning*, mala deep home cleaning baddal quotation pahije!";
  const payload = customMessage || defaultMsg;
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${payload}`,
    "_blank",
    "noopener,noreferrer",
  );
};

const CTAButtons = ({
  children,
  variant = "saffron",
  size = "md",
  href,
  onClick,
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  className = "",
  type = "button",
}) => {
  // Unified Apple-inspired Light & Clean Theme
  // Primary: Solid Warm Saffron (no heavy gradients or pulse)
  // Secondary/Light: Frosted Warm Porcelain with crisp subtle border
  const primaryTheme =
    "bg-[#EA580C] hover:bg-[#D94E07] text-white font-semibold shadow-[0_2px_10px_-2px_rgba(234,88,12,0.35)] hover:shadow-[0_4px_14px_-2px_rgba(234,88,12,0.45)]";

  const lightTheme =
    "bg-white/90 hover:bg-[#F5EFE6] text-zinc-900 font-medium border border-stone-900/12 shadow-[0_1px_3px_rgba(0,0,0,0.04)]";

  const darkTheme =
    "bg-zinc-900 hover:bg-zinc-800 text-white font-semibold shadow-[0_2px_10px_-2px_rgba(24,24,27,0.2)]";

  // Mapped all variants to a unified 3-tier system so the entire site looks consistent
  const variantStyles = {
    saffron: primaryTheme,
    primary: primaryTheme,
    dark: darkTheme,
    sand: lightTheme,
    outline: lightTheme,
    secondary: lightTheme,
    emerald: primaryTheme, // Unified with primary theme for consistency
  };

  // Apple-style balanced padding & clean typography
  const sizeStyles = {
    sm: "text-[13px] px-4.5 py-2 gap-1.5",
    md: "text-[14px] px-6 py-3 gap-2",
    lg: "text-[15px] px-8 py-3.5 gap-2.5",
  };

  const combinedClasses = `group rounded-full inline-flex items-center justify-center whitespace-nowrap select-none cursor-pointer transition-all duration-200 ease-out active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40 disabled:opacity-50 disabled:pointer-events-none ${
    variantStyles[variant] || primaryTheme
  } ${sizeStyles[size] || sizeStyles.md} ${fullWidth ? "w-full" : ""} ${className}`;

  const content = (
    <>
      {iconLeft && (
        <span className="inline-flex items-center transition-transform duration-200 group-hover:-translate-x-0.5">
          {iconLeft}
        </span>
      )}
      <span>{children}</span>
      {iconRight && (
        <span className="inline-flex items-center transition-transform duration-200 group-hover:translate-x-0.5">
          {iconRight}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={combinedClasses}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={combinedClasses}
    >
      {content}
    </button>
  );
};

export default CTAButtons;
