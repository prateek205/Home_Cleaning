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

const BRAND_PHONE = "+919404557931";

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
// DATE FORMATTER (DD-MM-YYYY)
// ===============================
const formatReadableDate = (isoDate) => {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}-${month}-${year}`;
};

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

  // Sync selected package
  useEffect(() => {
    if (initialSize) {
      setSelectedSize(initialSize);
    }
  }, [initialSize]);

  const activeSizeObj =
    HOME_SIZES.find((s) => s.size === selectedSize) || HOME_SIZES[1];

  // Price calculation (kept safe if prices are added later)
  const addonSum = selectedAddons.reduce((acc, id) => {
    const found = ADDON_OPTIONS.find((a) => a.id === id);
    return acc + (found?.price || 0);
  }, 0);

  const totalAmount = (activeSizeObj.price || 0) + addonSum;

  const handleSizeChoose = (sizeLabel) => {
    setSelectedSize(sizeLabel);
    onSelectSize(sizeLabel);
    setStatusNote("");
  };

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setStatusNote("");
  };

  const addonLabels =
    selectedAddons.length > 0
      ? selectedAddons
          .map((id) => ADDON_OPTIONS.find((a) => a.id === id)?.label)
          .filter(Boolean)
          .join(", ")
      : "None";

  const scrollToEnquiryForm = () => {
    document.getElementById("enquiry-form")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const formattedDisplayDate = formatReadableDate(bookingDate);

  // WhatsApp booking
  const handleWhatsAppBooking = (e) => {
    if (e) e.preventDefault();

    const nameText = customerName.trim() || "Homeowner";
    const phoneText = customerPhone.trim() || "Not provided";
    const cityText = cityArea.trim() || "Maharashtra";

    const priceLine =
      totalAmount > 0
        ? `%0A*Estimated Total:* ₹${encodeURIComponent(formatINR(totalAmount))}`
        : "";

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
      `${formattedDisplayDate} • ${timeSlot}`,
    )}${priceLine}`;

    setStatusNote(
      "Enquiry details prepared! Opening WhatsApp to confirm your slot...",
    );

    openWhatsAppMessage(text);
  };

  return (
    <div
      style={{ fontFamily: "'Mona Sans', sans-serif" }}
      className="overflow-hidden bg-[#FAF7F2] font-mona text-zinc-900 [&_*]:font-mona"
    >
      {/* =========================================================
          SECTION: INTERACTIVE INSTANT QUOTE & BOOKING CALCULATOR
      ========================================================== */}
      <section
        id="enquiry"
        className="border-t border-stone-900/10 py-10 sm:py-14 md:py-16 lg:py-20 xl:py-24 2xl:py-28"
      >
        {/* MAIN CONTAINER */}
        <div className="mx-auto w-full max-w-[1656px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
          {/* ================= HEADER ================= */}
          <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10 md:mb-12">
            <span className="mb-3 inline-block rounded-full bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-[#EA580C]">
              Instant Estimate & Enquiry
            </span>

            <h2 className="text-[1.8rem] font-bold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl">
              Configure your{" "}
              <span className="text-[#EA580C]">cleaning plan.</span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
              Select your home configuration, customize add-on treatments, and
              lock your preferred slot on WhatsApp in seconds.
            </p>
          </div>

          {/* =====================================================
              TOP CONVERSION CTA BANNER
          ====================================================== */}
          <div className="mb-8 w-full overflow-hidden rounded-2xl border border-stone-900/10 bg-white shadow-[0_12px_36px_-16px_rgba(24,24,27,0.07)] sm:mb-10 lg:mb-12 lg:rounded-3xl">
            <div className="flex w-full flex-col items-center justify-between gap-6 px-5 py-7 text-center sm:px-8 sm:py-9 lg:flex-row lg:px-10 lg:text-left xl:px-12">
              {/* CTA CONTENT */}
              <div className="min-w-0 flex-1">
                <span className="mb-3 inline-block rounded-full bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-[#EA580C]">
                  ॥ श्री स्वामी समर्थ ॥ • Same-Day & Weekend Slots Available
                </span>

                <h3 className="text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl md:text-3xl">
                  Ready for a spotless home today?
                </h3>

                <p className="mx-auto mt-2 max-w-xl text-[14px] leading-relaxed text-stone-600 sm:text-[15px] lg:mx-0">
                  Get an instant itemized estimate in seconds or call our
                  booking desk directly.
                </p>
              </div>

              {/* COMMON 14px CTA BUTTONS */}
              <div className="flex w-full shrink-0 flex-col items-center gap-3 sm:w-auto sm:flex-row">
                <div className="w-full sm:w-auto">
                  <CTAButtons
                    variant="outline"
                    size="md"
                    fullWidth
                    href={`tel:${BRAND_PHONE}`}
                    iconLeft={<Phone className="h-4 w-4 text-[#EA580C]" />}
                  >
                    Call +91 9404557931
                  </CTAButtons>
                </div>

                <div className="w-full sm:w-auto">
                  <CTAButtons
                    variant="saffron"
                    size="md"
                    fullWidth
                    onClick={scrollToEnquiryForm}
                    iconRight={<ChevronRight className="h-4 w-4" />}
                  >
                    Get Instant Enquiry
                  </CTAButtons>
                </div>
              </div>
            </div>
          </div>

          {/* ================= BOOKING FORM ================= */}
          <form
            id="enquiry-form"
            onSubmit={handleWhatsAppBooking}
            className="grid grid-cols-1 overflow-hidden rounded-2xl border border-stone-900/10 bg-white shadow-[0_20px_50px_-16px_rgba(24,24,27,0.08)] sm:rounded-3xl lg:grid-cols-12 lg:rounded-[2rem]"
          >
            {/* =====================================================
                LEFT SIDE: INTERACTIVE FORM
            ====================================================== */}
            <div className="min-w-0 space-y-7 p-5 sm:space-y-8 sm:p-7 md:p-8 lg:col-span-7 lg:p-9 xl:p-10">
              {/* ================= STEP 1 ================= */}
              <div>
                <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-stone-500">
                  1. Select Home Configuration
                </label>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 xl:grid-cols-5">
                  {HOME_SIZES.map((item) => {
                    const isSelected = item.size === activeSizeObj.size;

                    return (
                      <button
                        key={item.size}
                        type="button"
                        onClick={() => handleSizeChoose(item.size)}
                        aria-pressed={isSelected}
                        style={{ fontFamily: "'Mona Sans', sans-serif" }}
                        className={`min-w-0 cursor-pointer rounded-2xl px-3 py-3.5 text-center text-[14px] transition-all duration-200 active:scale-[0.98] ${
                          isSelected
                            ? "border border-[#EA580C] bg-orange-500/10 font-semibold text-[#EA580C] shadow-[0_2px_8px_rgba(234,88,12,0.12)]"
                            : "border border-stone-900/10 bg-[#FAF7F2] font-medium text-zinc-800 hover:bg-[#F3EDE2] hover:text-zinc-950"
                        }`}
                      >
                        <span className="break-words">{item.size}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ================= STEP 2 ================= */}
              <div>
                <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-stone-500">
                  2. Specialized Add-On Treatments
                </label>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  {ADDON_OPTIONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);

                    return (
                      <label
                        key={addon.id}
                        className={`flex min-w-0 cursor-pointer items-center justify-between gap-2.5 rounded-2xl border p-3.5 transition-all duration-200 ${
                          checked
                            ? "border-[#EA580C]/40 bg-orange-500/8 text-zinc-950"
                            : "border-stone-900/10 bg-[#FAF7F2] text-zinc-800 hover:bg-[#F3EDE2]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5 text-[14px] font-medium">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="h-4 w-4 shrink-0 cursor-pointer rounded accent-[#EA580C]"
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
                <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-stone-500">
                  3. Your Details & Preferred Slot
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                  {/* Full Name */}
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Full Name"
                    className="min-w-0 rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-[14px] text-zinc-900 placeholder-stone-400 outline-none transition-colors focus:border-[#EA580C] focus:bg-white"
                  />

                  {/* Phone Number */}
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Mobile / WhatsApp Number"
                    className="min-w-0 rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-[14px] text-zinc-900 placeholder-stone-400 outline-none transition-colors focus:border-[#EA580C] focus:bg-white"
                  />

                  {/* City and Area */}
                  <input
                    type="text"
                    value={cityArea}
                    onChange={(e) => setCityArea(e.target.value)}
                    placeholder="City & Area (e.g. Chhatrapati Sambhajinagar, Pune)"
                    className="min-w-0 rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-[14px] text-zinc-900 placeholder-stone-400 outline-none transition-colors focus:border-[#EA580C] focus:bg-white sm:col-span-2"
                  />

                  {/* Booking Date */}
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="min-w-0 w-full rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-[14px] text-zinc-900 outline-none transition-colors focus:border-[#EA580C] focus:bg-white"
                  />

                  {/* Time Slot */}
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="min-w-0 w-full rounded-xl border border-stone-900/10 bg-[#FAF7F2] px-4 py-3 text-[14px] text-zinc-900 outline-none transition-colors focus:border-[#EA580C] focus:bg-white"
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
            <div className="flex min-w-0 flex-col justify-between border-t border-stone-900/10 bg-[#F3EDE2] p-5 sm:p-7 md:p-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-9 xl:p-10">
              <div>
                {/* Summary Header */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-stone-900/10 pb-4 sm:mb-6">
                  <span className="rounded-full bg-orange-500/12 px-3.5 py-1 text-xs font-semibold text-[#EA580C]">
                    ॥ श्री स्वामी समर्थ ॥
                  </span>
                </div>

                {/* ================= TEAM & DURATION ================= */}
                <div className="mb-5 grid grid-cols-2 gap-3">
                  {/* Team Size */}
                  <div className="min-w-0 rounded-2xl border border-stone-900/10 bg-white p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                    <div className="text-xs font-medium text-stone-500">
                      Team Size
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 text-[14px] font-bold text-zinc-900">
                      <Users className="h-4 w-4 shrink-0 text-[#EA580C]" />
                      <span>{activeSizeObj.team}</span>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="min-w-0 rounded-2xl border border-stone-900/10 bg-white p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                    <div className="text-xs font-medium text-stone-500">
                      Duration
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 text-[14px] font-bold text-zinc-900">
                      <Clock className="h-4 w-4 shrink-0 text-[#EA580C]" />
                      <span>{activeSizeObj.time}</span>
                    </div>
                  </div>
                </div>

                {/* ================= ITEMIZED BREAKDOWN ================= */}
                <div className="mb-6 space-y-3.5 rounded-2xl border border-stone-900/10 bg-white p-4 text-[14px] shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 font-medium text-stone-500">
                      Selected Plan:
                    </span>

                    <span className="text-right font-semibold text-zinc-900">
                      {activeSizeObj.size} Deep Clean
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 font-medium text-stone-500">
                      Add-Ons:
                    </span>

                    <span className="max-w-[65%] break-words text-right font-semibold text-zinc-900">
                      {addonLabels}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 font-medium text-stone-500">
                      Preferred Date:
                    </span>

                    <span className="text-right font-semibold text-zinc-900">
                      {formattedDisplayDate}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 font-medium text-stone-500">
                      Time Slot:
                    </span>

                    <span className="max-w-[65%] text-right font-semibold text-zinc-900">
                      {timeSlot}
                    </span>
                  </div>
                </div>
              </div>

              {/* ================= SUBMIT CTA ================= */}
              <div className="space-y-3">
                <CTAButtons
                  type="submit"
                  variant="saffron"
                  size="md"
                  fullWidth
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Confirm Enquiry on WhatsApp
                </CTAButtons>

                {statusNote && (
                  <div className="flex items-start justify-center gap-2 rounded-2xl border border-emerald-700/20 bg-emerald-50 px-3.5 py-2.5 text-center text-[13px] font-medium text-emerald-800">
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
