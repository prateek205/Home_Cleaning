import React from "react";
import { Phone, MapPin, Mail, Clock, Building2 } from "lucide-react";

const Footer = ({
  logoSrc = "/homeCleaningImages/logo.jpeg",
  onNavigate = () => {},
}) => {
  const handlePageNav = (pageId, sectionId) => {
    const targetEl = sectionId ? document.getElementById(sectionId) : null;

    if (targetEl) {
      const navbarHeight = 100;

      const targetPosition =
        targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: "smooth",
      });
    } else {
      onNavigate(pageId || "enquiry");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer
      style={{ fontFamily: "'Mona Sans', sans-serif" }}
      className="w-full overflow-hidden border-t border-stone-900/10 bg-[#FAF7F2] font-mona text-stone-600 [&_*]:font-mona"
    >
      {/* ==========================================
          MAIN 4-COLUMN FOOTER
      ========================================== */}
      <div className="mx-auto grid w-full max-w-[1656px] grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:px-8 lg:grid-cols-12 lg:px-10 xl:px-12 2xl:px-14">
        {/* COLUMN 1: BRAND IDENTITY */}
        <div className="space-y-4 lg:col-span-4">
          <div className="flex items-center gap-3.5">
            <img
              src={logoSrc}
              alt="Shree Swami Samarth Home Cleaning Logo"
              className="h-14 w-14 flex-shrink-0 rounded-full object-cover shadow-sm ring-2 ring-amber-500"
            />

            <div>
              <div className="text-xs font-semibold text-[#EA580C]">
                ॥ श्री स्वामी समर्थ ॥
              </div>

              <div className="text-[16px] font-bold leading-tight text-zinc-900">
                Shree Swami Samarth
              </div>

              <div className="text-xs font-medium text-stone-500">
                Home Cleaning Services
              </div>
            </div>
          </div>

          <div className="text-[14px] font-semibold italic text-zinc-800">
            “Clean Home... Happy Home...”
          </div>

          <p className="max-w-sm text-[14px] font-normal leading-relaxed text-stone-600">
            Residential and commercial deep-cleaning specialists using eco-safe,
            child-friendly solutions and industrial scrubbing & steam machines
            across Maharashtra.
          </p>
        </div>

        {/* COLUMN 2: QUICK NAVIGATION LINKS */}
        <div className="space-y-3.5 lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900">
            Pages
          </h4>

          <ul className="space-y-2.5 text-[14px] font-medium text-stone-600">
            <li>
              <button
                type="button"
                onClick={() => handlePageNav("home")}
                style={{ fontFamily: "'Mona Sans', sans-serif" }}
                className="cursor-pointer transition-colors duration-200 hover:text-[#EA580C]"
              >
                Home
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => handlePageNav("studio", "studio")}
                style={{ fontFamily: "'Mona Sans', sans-serif" }}
                className="cursor-pointer transition-colors duration-200 hover:text-[#EA580C]"
              >
                Transformation
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => handlePageNav("services", "services")}
                style={{ fontFamily: "'Mona Sans', sans-serif" }}
                className="cursor-pointer transition-colors duration-200 hover:text-[#EA580C]"
              >
                Services
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => handlePageNav("packages", "packages")}
                style={{ fontFamily: "'Mona Sans', sans-serif" }}
                className="cursor-pointer transition-colors duration-200 hover:text-[#EA580C]"
              >
                Packages
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => handlePageNav("enquiry", "enquiry")}
                style={{ fontFamily: "'Mona Sans', sans-serif" }}
                className="cursor-pointer transition-colors duration-200 hover:text-[#EA580C]"
              >
                Instant Enquiry
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => handlePageNav("faqs", "faqs")}
                style={{ fontFamily: "'Mona Sans', sans-serif" }}
                className="cursor-pointer transition-colors duration-200 hover:text-[#EA580C]"
              >
                FAQ
              </button>
            </li>
          </ul>
        </div>

        {/* COLUMN 3: SERVICE AREAS */}
        <div className="space-y-3.5 lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900">
            Service Areas
          </h4>

          <ul className="space-y-2.5 text-[14px] font-medium text-stone-600">
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 flex-shrink-0 text-[#EA580C]" />
              <span>Chhatrapati Sambhajinagar</span>
            </li>

            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 flex-shrink-0 text-[#EA580C]" />
              <span>Pune & Pimpri-Chinchwad</span>
            </li>

            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 flex-shrink-0 text-[#EA580C]" />
              <span>Mumbai & Navi Mumbai</span>
            </li>

            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 flex-shrink-0 text-[#EA580C]" />
              <span>Nagpur, Nashik & Amravati</span>
            </li>
          </ul>
        </div>

        {/* COLUMN 4: CONTACT & HOURS */}
        <div className="space-y-3.5 lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900">
            Contact & Hours
          </h4>

          <ul className="space-y-3 text-[14px] text-stone-600">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#EA580C]" />

              <div>
                <a
                  href="tel:+919404557931"
                  className="font-semibold text-zinc-900 transition-colors hover:text-[#EA580C]"
                >
                  +91 9404557931
                </a>

                <div className="text-xs font-normal text-stone-500">
                  Booking & Support Desk
                </div>
              </div>
            </li>

            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#EA580C]" />

              <a
                href="mailto:care@swamisamarthcleaning.in"
                className="break-all font-medium text-zinc-800 transition-colors hover:text-[#EA580C]"
              >
                care@swamisamarthcleaning.in
              </a>
            </li>

            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-700" />

              <div>
                <div className="font-semibold text-zinc-900">
                  Mon – Sun: 7:00 AM – 9:00 PM
                </div>

                <div className="text-xs font-normal text-stone-500">
                  Open All 7 Days
                </div>
              </div>
            </li>

            <li className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#EA580C]" />

              <span className="font-medium text-zinc-800">
                Maharashtra Service Network
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* ==========================================
          BOTTOM COPYRIGHT BAR
      ========================================== */}
      <div className="w-full border-t border-stone-900/10 bg-[#F3EDE2]">
        <div className="mx-auto flex w-full max-w-[1656px] flex-col items-center justify-center gap-3 px-4 py-5 text-center text-stone-600 sm:flex-row sm:justify-between sm:gap-4 sm:px-6 md:px-8 sm:text-left lg:px-10 xl:px-12 2xl:px-14">
          <div className="text-[13px] font-medium text-stone-600">
            © {new Date().getFullYear()} Shree Swami Samarth Home Cleaning. All
            Rights Reserved.
          </div>

          <div className="inline-flex items-center justify-center gap-2 text-[13px] font-medium text-zinc-800">
            <span>Developed by</span>

            <a
              href="https://www.techsuryaitsolution.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Tech Surya IT Solution website"
              className="inline-flex items-center"
            >
              <img
                src="/techSuryaLogo-bg.png"
                alt="Tech Surya IT Solution"
                loading="lazy"
                className="h-auto w-[80px] object-contain transition-transform duration-200 hover:scale-105 sm:w-[95px]"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
