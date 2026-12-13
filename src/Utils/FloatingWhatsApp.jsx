import React from "react";
import { openWhatsAppMessage } from "../Utils/CTAButtons";

const FloatingWhatsApp = () => {
  return (
    <button
      type="button"
      onClick={() => openWhatsAppMessage()}
      aria-label="Chat on WhatsApp"
      title="Chat with us on WhatsApp"
      style={{ fontFamily: "'Mona Sans', sans-serif" }}
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-stone-900/10 bg-white shadow-[0_8px_24px_-4px_rgba(24,24,27,0.18)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_12px_28px_-4px_rgba(234,88,12,0.3)] active:scale-[0.96] sm:bottom-6 sm:right-6 sm:h-[60px] sm:w-[60px]"
    >
      <img
        src="/whatsapp_icon.png"
        alt="Chat on WhatsApp"
        className="h-full w-full scale-[1.28] rounded-full object-cover transition-transform duration-200 group-hover:scale-[1.35]"
      />

      {/* Subtle Apple-style Tooltip on Desktop Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-stone-900/10 bg-white/95 px-3.5 py-1.5 text-[13px] font-semibold text-zinc-900 opacity-0 shadow-sm backdrop-blur-md transition-all duration-200 group-hover:opacity-100 lg:block"
      >
        Chat on WhatsApp
      </span>
    </button>
  );
};

export default FloatingWhatsApp;