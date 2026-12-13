import React from "react";
import { openWhatsAppMessage } from "../Utils/CTAButtons";

const FloatingWhatsApp = () => {
  return (
    <button
      type="button"
      onClick={() => openWhatsAppMessage()}
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-16 right-6 z-50 flex h-20 w-20 cursor-pointer items-center justify-center rounded-full bg-transparent p-0 transition-transform duration-300 hover:scale-110"
    >
      <img
        src="/whatsapp_icon.png"
        alt="Chat on WhatsApp"
        className="h-20 w-20 scale-150 object-cover drop-shadow-[0_4px_12px_rgba(180,83,9,0.30)] transition-transform duration-300 group-hover:scale-[1.65]"
      />
    </button>
  );
};

export default FloatingWhatsApp;
