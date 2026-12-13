import React, { useState, useEffect } from "react";
import {
  Users,
  Clock,
  ArrowRight,
  CheckCircle2,
  Phone,
  ChevronRight,
} from "lucide-react";

import CTAButtons, {
  formatINR,
  openWhatsAppMessage,
} from "../Utils/CTAButtons";
import "../index.css";

const BRAND_PHONE = "+919876543210";

// ===============================
// HOME SIZE CONFIGURATION
// ===============================

const HOME_SIZES = [
  { size: "1 RK", team: "2 Experts", time: "2.5–3 Hrs" },
  { size: "1 BHK", team: "2 Experts", time: "3–4 Hrs" },
  { size: "2 BHK", team: "3 Experts", time: "4–5 Hrs" },
  { size: "3 BHK", team: "4 Experts", time: "5–6 Hrs" },
  { size: "4 BHK / Villa", team: "5 Experts", time: "6–8 Hrs" },
];

// ===============================
// SPECIALIZED ADD-ON TREATMENTS
// ===============================

const ADDON_OPTIONS = [
  { id: "balcony-wash", label: "Balcony Pressure Wash" },
  { id: "sofa-spa", label: "Sofa Shampooing (5-Seater)" },
  { id: "chimney-degrease", label: "Kitchen Chimney Degreasing" },
  { id: "bath-descale", label: "Bathroom Acid-Free Descaling" },
];

// ===============================
// ENQUIRY COMPONENT
// ===============================

const Enquiry = ({ initialSize = "1 BHK", onSelectSize = () => {} }) => {
  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [cityArea, setCityArea] = useState("");

  const [bookingDate, setBookingDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const day = String(tomorrow.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  });

  const [timeSlot, setTimeSlot] = useState("Morning Slot (9:00 AM)");
  const [statusNote, setStatusNote] = useState("");

  // ===============================
  // SYNC SELECTED PACKAGE
  // ===============================

  useEffect(() => {
    if (initialSize) {
      setSelectedSize(initialSize);
    }
  }, [initialSize]);

  const activeSizeObj =
    HOME_SIZES.find((s) => s.size === selectedSize) || HOME_SIZES[1];

  // ===============================
  // PRICE CALCULATION
  // ===============================

  const addonSum = selectedAddons.reduce((acc, id) => {
    const found = ADDON_OPTIONS.find((a) => a.id === id);
    return acc + (found ? found.price : 0);
  }, 0);

  const totalAmount = (activeSizeObj.price || 0) + addonSum;

  // ===============================
  // ANIMATED PRICE COUNTER
  // ===============================

  const [animatedTotal, setAnimatedTotal] = useState(totalAmount);

  useEffect(() => {
    let rafId;

    const startVal = animatedTotal;
    const diff = totalAmount - startVal;

    if (diff === 0) return;

    const startTime = performance.now();
    const duration = 360;

    const animatePrice = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setAnimatedTotal(Math.round(startVal + diff * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(animatePrice);
      }
    };

    rafId = requestAnimationFrame(animatePrice);

    return () => cancelAnimationFrame(rafId);
  }, [totalAmount]);

  // ===============================
  // PACKAGE SELECTION
  // ===============================

  const handleSizeChoose = (sizeLabel) => {
    setSelectedSize(sizeLabel);
    onSelectSize(sizeLabel);
    setStatusNote("");
  };

  // ===============================
  // ADD-ON SELECTION
  // ===============================

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );

    setStatusNote("");
  };

  // ===============================
  // SELECTED ADD-ON LABELS
  // ===============================

  const addonLabels =
    selectedAddons.length > 0
      ? selectedAddons
          .map((id) => ADDON_OPTIONS.find((a) => a.id === id)?.label)
          .filter(Boolean)
          .join(", ")
      : "None";

  // ===============================
  // SCROLL TO ENQUIRY FORM
  // ===============================

  const scrollToEnquiryForm = () => {
    document.getElementById("enquiry-form")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  // ===============================
  // WHATSAPP BOOKING
  // ===============================

  const handleWhatsAppBooking = (e) => {
    if (e) e.preventDefault();

    const nameText = customerName.trim() || "Homeowner";
    const phoneText = customerPhone.trim() || "Not provided";
    const cityText = cityArea.trim() || "Maharashtra";

    const formattedPrice = formatINR(totalAmount);

    const text = `॥ श्री स्वामी समर्थ ॥%0A*Home Cleaning Enquiry & Instant Quote*%0A%0A*Name:* ${encodeURIComponent(
      nameText,
    )}%0A*Mobile:* ${encodeURIComponent(
      phoneText,
    )}%0A*Home Size:* ${encodeURIComponent(
      activeSizeObj.size,
    )}%0A*Add-Ons:* ${encodeURIComponent(
      addonLabels,
    )}%0A*City / Area:* ${encodeURIComponent(
      cityText,
    )}%0A*Preferred Date & Slot:* ${encodeURIComponent(
      `${bookingDate} • ${timeSlot}`,
    )}%0A*Estimated Total:* ₹${encodeURIComponent(formattedPrice)}`;

    setStatusNote(
      `Prepared ₹${formattedPrice} estimate! Opening WhatsApp to confirm your slot...`,
    );

    openWhatsAppMessage(text);
  };

  return (
    <div className="overflow-hidden bg-[#FAF7F2] font-mona text-zinc-900 [&_*]:font-mona">
      {/* =========================================================
          SECTION: INTERACTIVE INSTANT QUOTE & BOOKING CALCULATOR
      ========================================================== */}

      <section
        id="enquiry"
        className="border-t border-stone-900/10 py-10 sm:py-14 md:py-16 lg:py-20 xl:py-24 2xl:py-28"
      >
        {/* MAIN CONTAINER - NAVBAR ALIGNMENT */}

        <div className="mx-auto w-full max-w-[1656px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
          {/* ================= HEADER ================= */}

          <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10 md:mb-12">
            <span className="mb-3 inline-block rounded-full bg-orange-700/10 px-3.5 py-1 text-[11px] font-semibold text-orange-800 sm:text-xs">
              Instant Estimate &amp; Enquiry
            </span>

            <h1 className="text-2xl font-bold tracking-[-0.03em] text-zinc-900 sm:text-3xl md:text-4xl lg:text-5xl">
              Configure your{" "}
              <span className="text-orange-700">cleaning plan.</span>
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-stone-600 sm:text-sm md:text-base">
              Select your home configuration, customize add-on treatments, and
              lock your preferred slot on WhatsApp in seconds.
            </p>
          </div>

          {/* =====================================================
              TOP CONVERSION CTA BANNER
          ====================================================== */}

          <div className="mb-8 w-full overflow-hidden border-y border-stone-900/10 bg-[#F3EDE2] sm:mb-10 sm:rounded-2xl sm:border lg:mb-12 lg:rounded-3xl">
            <div className="flex w-full flex-col items-center justify-between gap-6 px-4 py-8 text-center sm:px-6 sm:py-10 lg:flex-row lg:px-10 lg:py-10 lg:text-left xl:px-12">
              {/* CTA CONTENT */}

              <div className="min-w-0 flex-1">
                <span className="mb-3 inline-block rounded-full bg-orange-700/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-800 sm:text-xs">
                  ॥ श्री स्वामी समर्थ ॥ • Same-Day &amp; Weekend Slots Available
                </span>

                <h2 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl md:text-3xl">
                  Ready for a spotless home today?
                </h2>

                <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-stone-600 sm:text-sm lg:mx-0">
                  Get an instant itemized estimate in seconds or call our
                  booking desk directly.
                </p>
              </div>

              {/* CTA BUTTONS */}

              <div className="home-cta-buttons w-full shrink-0 lg:w-auto">
                <CTAButtons
                  variant="outline"
                  size="md"
                  href={`tel:${BRAND_PHONE}`}
                  iconLeft={<Phone className="h-4 w-4" />}
                >
                  Call +91 98765 43210
                </CTAButtons>

                <CTAButtons
                  variant="saffron"
                  size="md"
                  onClick={scrollToEnquiryForm}
                  iconRight={<ChevronRight className="h-4 w-4" />}
                >
                  Get Instant Enquiry
                </CTAButtons>
              </div>
            </div>
          </div>

          {/* ================= BOOKING FORM ================= */}

          <form
            id="enquiry-form"
            onSubmit={handleWhatsAppBooking}
            className="grid grid-cols-1 overflow-hidden rounded-2xl border border-stone-900/10 bg-white shadow-[0_24px_60px_-15px_rgba(24,24,27,0.08)] sm:rounded-3xl lg:grid-cols-12 lg:rounded-[2rem]"
          >
            {/* =====================================================
                LEFT SIDE: INTERACTIVE FORM
            ====================================================== */}

            <div className="min-w-0 space-y-7 p-4 sm:space-y-8 sm:p-6 md:p-8 lg:col-span-7 lg:p-8 xl:p-10">
              {/* ================= STEP 1 ================= */}

              <div>
                <label className="mb-3 block text-[11px] font-bold uppercase tracking-wider text-stone-600 sm:text-xs">
                  1. Select Home Configuration
                </label>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 xl:grid-cols-5">
                  {HOME_SIZES.map((item) => {
                    const isSelected = item.size === activeSizeObj.size;

                    return (
                      <button
                        key={item.size}
                        type="button"
                        onClick={() => handleSizeChoose(item.size)}
                        aria-pressed={isSelected}
                        className={`min-w-0 rounded-xl p-3 text-center transition-all duration-200 sm:rounded-2xl sm:p-3.5 ${
                          isSelected
                            ? "border-2 border-orange-700 bg-orange-50/80 shadow-sm"
                            : "border border-stone-900/10 bg-[#FAF7F2] hover:bg-[#F3EDE2]"
                        }`}
                      >
                        <div className="break-words text-xs font-bold text-zinc-900 sm:text-sm">
                          {item.size}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ================= STEP 2 ================= */}

              <div>
                <label className="mb-3 block text-[11px] font-bold uppercase tracking-wider text-stone-600 sm:text-xs">
                  2. Specialized Add-On Treatments
                </label>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  {ADDON_OPTIONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);

                    return (
                      <label
                        key={addon.id}
                        className={`flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 transition-all duration-200 sm:rounded-2xl sm:p-3.5 ${
                          checked
                            ? "border-orange-700/40 bg-orange-50/70"
                            : "border-stone-900/10 bg-[#FAF7F2] hover:bg-[#F3EDE2]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2 text-xs font-semibold text-zinc-900 sm:gap-2.5 sm:text-sm">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="h-4 w-4 shrink-0 cursor-pointer accent-orange-700"
                          />

                          <span>{addon.label}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* ================= STEP 3 ================= */}

              <div>
                <label className="mb-3 block text-[11px] font-bold uppercase tracking-wider text-stone-600 sm:text-xs">
                  3. Your Details &amp; Preferred Slot
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                  {/* Full Name */}

                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Full Name"
                    className="min-w-0 rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-xs text-zinc-900 placeholder-stone-400 outline-none transition-colors focus:border-orange-700 focus:bg-white sm:text-sm"
                  />

                  {/* Phone Number */}

                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Mobile / WhatsApp Number"
                    className="min-w-0 rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-xs text-zinc-900 placeholder-stone-400 outline-none transition-colors focus:border-orange-700 focus:bg-white sm:text-sm"
                  />

                  {/* City and Area */}

                  <input
                    type="text"
                    value={cityArea}
                    onChange={(e) => setCityArea(e.target.value)}
                    placeholder="City & Area (e.g. Chhatrapati Sambhajinagar, Pune)"
                    className="min-w-0 rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-xs text-zinc-900 placeholder-stone-400 outline-none transition-colors focus:border-orange-700 focus:bg-white sm:col-span-2 sm:text-sm"
                  />

                  {/* Booking Date */}

                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="min-w-0 w-full rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-xs text-zinc-900 outline-none transition-colors focus:border-orange-700 focus:bg-white sm:text-sm"
                  />

                  {/* Time Slot */}

                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="min-w-0 w-full rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-xs text-zinc-900 outline-none transition-colors focus:border-orange-700 focus:bg-white sm:text-sm"
                  >
                    <option value="Morning Slot (9:00 AM)">
                      Morning Slot (9:00 AM)
                    </option>

                    <option value="Midday Slot (12:30 PM)">
                      Midday Slot (12:30 PM)
                    </option>

                    <option value="Afternoon Slot (3:30 PM)">
                      Afternoon Slot (3:30 PM)
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* =====================================================
                RIGHT SIDE: LIVE ESTIMATE
            ====================================================== */}

            <div className="flex min-w-0 flex-col justify-between border-t border-stone-900/10 bg-[#F3EDE2] p-4 sm:p-6 md:p-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-8 xl:p-10">
              <div>
                {/* Summary Header */}

                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-stone-900/10 pb-4 sm:mb-6">
                  <span className="rounded-full bg-orange-700/15 px-3 py-1 text-[11px] font-bold text-orange-800 sm:text-xs">
                    ॥ श्री स्वामी समर्थ ॥
                  </span>

                  <span className="text-[11px] font-semibold text-stone-600 sm:text-xs">
                    Live Estimate
                  </span>
                </div>

                {/* ================= TEAM & DURATION ================= */}

                <div className="mb-5 grid grid-cols-2 gap-2.5 sm:gap-3">
                  {/* Team Size */}

                  <div className="min-w-0 rounded-xl border border-stone-900/10 bg-white p-3 sm:rounded-2xl sm:p-3.5">
                    <div className="text-[10px] font-medium text-stone-600 sm:text-[11px]">
                      Team Size
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 text-xs font-bold text-zinc-900 sm:text-sm">
                      <Users className="h-3.5 w-3.5 shrink-0 text-orange-700" />
                      <span>{activeSizeObj.team}</span>
                    </div>
                  </div>

                  {/* Duration */}

                  <div className="min-w-0 rounded-xl border border-stone-900/10 bg-white p-3 sm:rounded-2xl sm:p-3.5">
                    <div className="text-[10px] font-medium text-stone-600 sm:text-[11px]">
                      Duration
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 text-xs font-bold text-zinc-900 sm:text-sm">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-orange-700" />
                      <span>{activeSizeObj.time}</span>
                    </div>
                  </div>
                </div>

                {/* ================= ITEMIZED BREAKDOWN ================= */}

                <div className="mb-6 space-y-3 rounded-xl border border-stone-900/10 bg-white p-3.5 text-xs sm:rounded-2xl sm:p-4">
                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 font-medium text-stone-600">
                      Selected Plan:
                    </span>

                    <span className="text-right font-bold text-zinc-900">
                      {activeSizeObj.size} Deep Clean
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 font-medium text-stone-600">
                      Add-Ons:
                    </span>

                    <span className="max-w-[65%] break-words text-right font-bold text-zinc-900">
                      {addonLabels}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 font-medium text-stone-600">
                      Preferred Slot:
                    </span>

                    <span className="text-right font-bold text-zinc-900">
                      {bookingDate}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 font-medium text-stone-600">
                      Time:
                    </span>

                    <span className="max-w-[65%] text-right font-bold text-zinc-900">
                      {timeSlot}
                    </span>
                  </div>
                </div>
              </div>

              {/* ================= SUBMIT CTA ================= */}

              <div className="enquiry-cta space-y-2.5">
                <CTAButtons
                  type="submit"
                  variant="saffron"
                  size="md"
                  fullWidth
                  iconRight={<ArrowRight className="cta-arrow h-4 w-4" />}
                  className="py-4"
                >
                  Confirm Enquiry on WhatsApp
                </CTAButtons>

                {statusNote && (
                  <div className="flex items-start justify-center gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50 px-3 py-2.5 text-center text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />

                    <span>{statusNote}</span>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Enquiry;
