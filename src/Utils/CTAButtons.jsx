import React from "react";

const WHATSAPP_NUMBER = "919876543210";

/**
 * Helper: Format numeric price in Indian Rupee style (e.g., 2999 -> "2,999")
 */
export const formatINR = (amount) =>
  Number(amount || 0).toLocaleString("en-IN");

/**
 * Helper: Open WhatsApp with a pre-filled booking or inquiry message
 */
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

/**
 * Common Reusable CTAButtons Component
 * Variants: 'saffron' | 'dark' | 'sand' | 'outline' | 'emerald'
 * Sizes: 'sm' | 'md' | 'lg'
 */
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
  // Visual variant styles matching Warm Porcelain & Terracotta-Saffron theme
  const variantStyles = {
    saffron:
      "cta-sheen cta-saffron-pulse bg-gradient-to-r from-orange-700 via-orange-600 to-amber-600 text-white font-bold shadow-sm",
    dark: "cta-sheen cta-tactile bg-zinc-900 hover:bg-black text-white font-semibold shadow-sm",
    sand: "cta-tactile bg-[#F3EDE2] hover:bg-zinc-900 hover:text-white text-zinc-900 font-semibold border border-stone-900/10",
    outline:
      "cta-tactile bg-white hover:bg-[#F3EDE2] border border-stone-900/15 text-zinc-900 font-semibold shadow-sm",
    emerald:
      "cta-sheen cta-tactile bg-emerald-700 hover:bg-emerald-800 text-white font-semibold shadow-sm",
  };

  // Size padding & typography tokens
  const sizeStyles = {
    sm: "text-xs sm:text-sm px-5 py-2.5 gap-2",
    md: "text-xs sm:text-sm px-6 py-3.5 gap-2",
    lg: "text-base sm:text-lg px-9 py-4 gap-2.5",
  };

  const combinedClasses = `group rounded-full inline-flex items-center justify-center whitespace-nowrap select-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none ${
    variantStyles[variant] || variantStyles.saffron
  } ${sizeStyles[size] || sizeStyles.md} ${fullWidth ? "w-full" : ""} ${className}`;

  const content = (
    <>
      <style>{`
        .cta-sheen {
          position: relative;
          overflow: hidden;
        }
        .cta-sheen::after {
          content: '';
          position: absolute;
          top: 0;
          left: -120%;
          width: 65%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
          transform: skewX(-20deg);
          transition: left 0.65s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }
        .cta-sheen:hover::after {
          left: 150%;
        }

        @keyframes ctaSaffronGlow {
          0%, 100% {
            box-shadow: 0 10px 26px -6px rgba(194, 65, 12, 0.45), 0 0 0 0 rgba(217, 119, 6, 0.35);
          }
          50% {
            box-shadow: 0 16px 34px -6px rgba(194, 65, 12, 0.6), 0 0 0 8px rgba(217, 119, 6, 0);
          }
        }
        .cta-saffron-pulse {
          animation: ctaSaffronGlow 2.8s ease-in-out infinite;
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease;
        }
        .cta-saffron-pulse:hover {
          transform: translateY(-2.5px) scale(1.025);
        }
        .cta-saffron-pulse:active {
          transform: translateY(0) scale(0.98);
        }

        .cta-tactile {
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.3s ease;
        }
        .cta-tactile:hover {
          transform: translateY(-2px) scale(1.018);
          box-shadow: 0 12px 24px -8px rgba(24, 24, 27, 0.14);
        }
        .cta-tactile:active {
          transform: translateY(0) scale(0.98);
        }

        .cta-arrow {
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .group:hover .cta-arrow {
          transform: translateX(4px);
        }
      `}</style>
      {iconLeft}
      <span>{children}</span>
      {iconRight}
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
