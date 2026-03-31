import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import svgPaths from "../../imports/svg-qtx3rc5tzi";
import imgFooterBg from "@/assets/35e46892457e99c63e18e383f342a45b912e12f7.png";

// ─── SHARED UI ────────────────────────────────────────────────────────────────

export function LeafIcon({ size = 18, color = "#C3DBC5" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className="shrink-0">
      <path clipRule="evenodd" d={svgPaths.p2373de00} fill={color} fillRule="evenodd" />
    </svg>
  );
}

export function SectionBadge({ text, light = false }: { text: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <LeafIcon />
      <span
        className={`font-['Marcellus:Regular',sans-serif] text-[11px] sm:text-[13px] lg:text-[18px] tracking-[1px] uppercase ${
          light ? "text-white" : "text-[#151515]"
        }`}
      >
        {text}
      </span>
    </div>
  );
}

export function StarRating() {
  return (
    <svg width="132" height="24" viewBox="0 0 132 24" fill="none" className="shrink-0">
      <path d={svgPaths.p187b1f00} fill="#C3DBC5" />
      <path d={svgPaths.pcd25600}  fill="#C3DBC5" />
      <path d={svgPaths.p27900270} fill="#C3DBC5" />
      <path d={svgPaths.p35da9200} fill="#C3DBC5" />
      <path d={svgPaths.p1dde8b00} fill="#C3DBC5" />
    </svg>
  );
}

export function ArrowCircleButton({ label, bg = "white" }: { label: string; bg?: string }) {
  return (
    <button
      style={{ background: bg }}
      className="flex items-center gap-2 pl-4 lg:pl-5 pr-2 py-1.5 lg:py-2 rounded-full cursor-pointer hover:opacity-90 transition-opacity shrink-0"
    >
      <span className="font-['Lato:Medium',sans-serif] text-[#1e1b1b] text-[13px] lg:text-[16px] whitespace-nowrap">
        {label}
      </span>
      <div className="w-8 h-8 lg:w-10 lg:h-10 bg-[#FAE1FB] rounded-full flex items-center justify-center -rotate-90 shrink-0">
        <svg width="16" height="16" viewBox="0 0 40 40" fill="none">
          <path d={svgPaths.p17b45500} fill="#151515" />
        </svg>
      </div>
    </button>
  );
}

export function GreenButton({ label, sm = false }: { label: string; sm?: boolean }) {
  return (
    <button
      className={`bg-[#c3dbc5] flex items-center justify-center rounded-full cursor-pointer hover:bg-[#a8d0ac] transition-colors shrink-0 ${
        sm ? "px-5 py-3" : "px-6 lg:px-7 py-3 lg:py-[18px]"
      }`}
    >
      <span className="font-['Lato:Medium',sans-serif] text-[#151515] text-[13px] lg:text-[16px] whitespace-nowrap">
        {label}
      </span>
    </button>
  );
}

export function OutlinedButton({ label }: { label: string }) {
  return (
    <button className="border border-[#151515] flex items-center gap-2 px-5 lg:px-7 py-3 lg:py-[17px] rounded-full cursor-pointer hover:bg-[#151515] hover:text-white transition-colors shrink-0 group">
      <span className="font-['Lato:Medium',sans-serif] text-[13px] lg:text-[16px] text-[#151515] group-hover:text-white whitespace-nowrap">
        {label}
      </span>
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0">
        <path d={svgPaths.p29f60cc0} fill="currentColor" className="text-[#151515] group-hover:text-white" />
      </svg>
    </button>
  );
}

export function LogoSymbol({ size = 35, color = "white" }: { size?: number; color?: string }) {
  return (
    <div style={{ width: size, height: size }} className="relative overflow-hidden shrink-0">
      <svg className="absolute inset-0 w-full h-full" fill="none" viewBox="0 0 35 35">
        <path clipRule="evenodd" d={svgPaths.p1adc3500} fill={color} fillRule="evenodd" />
      </svg>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

export function Navbar() {
  const [open, setOpen]                       = useState(false);
  const [searchOpen, setSearchOpen]           = useState(false);
  const [openDropdown, setOpenDropdown]       = useState<string | null>(null);
  const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);
  const [scrolled, setScrolled]               = useState(false);
  const { pathname }                          = useLocation();
  const dropdownAreaRef                       = useRef<HTMLDivElement>(null);

  // Scroll-shadow effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || searchOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open, searchOpen]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownAreaRef.current && !dropdownAreaRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    if (openDropdown) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [openDropdown]);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const navLinks = [
    { label: "Home",     to: "/",        hasDropdown: false },
    { label: "Retreats", to: "/#retreats", hasDropdown: false },
    { label: "Programs", to: "/programs", hasDropdown: false },
    { label: "Pages",    to: "#",         hasDropdown: true  },
    { label: "Contacts", to: "/contact",  hasDropdown: false },
  ];

  const pagesDropdownItems = [
    { label: "About Us",            to: "/about"    },
    { label: "Our Teachers",        to: "/teachers" },
    { label: "Fees & Registration", to: "#"         },
    { label: "Blog",                to: "#"         },
  ];

  const isActive = (to: string) => {
    if (to === "/") return pathname === "/";
    return pathname.startsWith(to.split("#")[0]) && to !== "#" && to !== "/";
  };

  return (
    <>
      {/* Search Overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-[#c3dbc5] flex items-center justify-center transition-all duration-300 ${
          searchOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <button
          onClick={() => setSearchOpen(false)}
          aria-label="Close search"
          className="absolute top-5 right-5 text-white hover:opacity-70 transition-opacity"
        >
          <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
            <path
              clipRule="evenodd"
              d="M0.394903 0.39494C0.921431 -0.131657 1.77516 -0.13163 2.30172 0.394922L12.5 10.5932L22.6983 0.39494C23.2248 -0.13168 24.0785 -0.131554 24.6051 0.394903C25.1317 0.921432 25.1316 1.77517 24.6051 2.30172L14.4068 12.5L24.6051 22.6983C25.1316 23.2248 25.1316 24.0786 24.6051 24.6051C24.3419 24.8683 23.9961 25 23.6517 25C23.3073 25 22.9615 24.8683 22.6982 24.6051L12.5 14.4068L2.30176 24.6051C2.03854 24.8683 1.69278 25 1.34834 25C1.00395 25 0.658153 24.8683 0.394939 24.6051C-0.131656 24.0786 -0.13163 23.2249 0.394921 22.6983L10.5932 12.5L0.394939 2.30174C-0.131661 1.77518 -0.131548 0.921458 0.394903 0.39494Z"
              fill="currentColor" fillRule="evenodd"
            />
          </svg>
        </button>
        <div className="w-full max-w-[800px] px-6 sm:px-8">
          <div className="flex items-center justify-between border-b border-[#074240] py-6 sm:py-8 gap-4">
            <input
              type="text"
              placeholder="Search..."
              autoFocus={searchOpen}
              className="flex-1 bg-transparent font-['Marcellus:Regular',sans-serif] text-[#074240] text-[32px] sm:text-[48px] lg:text-[60px] tracking-[-2px] outline-none placeholder:text-[#074240]/50 min-w-0"
            />
            <button className="shrink-0 text-[#074240] hover:opacity-70 transition-opacity">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <circle cx="15" cy="15" r="13" stroke="currentColor" strokeWidth="2.3" />
                <line x1="24.8" y1="24.8" x2="34.5" y2="34.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`w-full sticky top-0 z-50 bg-[#f8f3ed]/95 backdrop-blur-sm border-b border-[#e8e0d8] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_2px_16px_rgba(0,0,0,0.07)]" : ""
        }`}
      >
        <div className="max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-[5px] shrink-0">
            <LogoSymbol size={30} color="#074240" />
            <span className="leading-none text-[#151515]">
              <span className="font-['Marcellus:Regular',sans-serif] text-[22px] lg:text-[28px] tracking-[-1px]">Zen</span>
              <span className="font-['Playfair_Display:Italic',sans-serif] text-[21px] lg:text-[27px] tracking-[-1px]">Retreat</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav ref={dropdownAreaRef} className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navLinks.map((link) => {
              const active  = isActive(link.to);
              const dropOpen = openDropdown === link.label;
              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setOpenDropdown(link.label)}
                  onMouseLeave={() => link.hasDropdown && setOpenDropdown(null)}
                >
                  <Link
                    to={link.to}
                    onClick={(e) => link.hasDropdown && e.preventDefault()}
                    className="flex items-center gap-2 cursor-pointer group"
                  >
                    <span
                      className={`font-['Playfair_Display:Medium_Italic',sans-serif] text-[16px] xl:text-[18px] transition-colors ${
                        active || dropOpen
                          ? "text-[#074240] border-b border-[#074240]"
                          : "text-[#151515] group-hover:text-[#074240]"
                      }`}
                    >
                      {link.label}
                    </span>
                    {link.hasDropdown && (
                      <svg
                        width="7" height="5" viewBox="0 0 7.5 4.5" fill="none"
                        className={`shrink-0 transition-transform duration-200 ${dropOpen ? "rotate-180" : ""}`}
                      >
                        <path
                          d={svgPaths.p21c79680}
                          stroke={active || dropOpen ? "#074240" : "#151515"}
                          strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                        />
                      </svg>
                    )}
                  </Link>

                  {/* Dropdown */}
                  {link.hasDropdown && (
                    <div
                      className={`absolute top-full left-0 mt-3 w-[240px] bg-white rounded-[20px] shadow-[0px_4px_24px_rgba(0,0,0,0.10)] p-[30px] z-50 flex flex-col gap-[10px] transition-all duration-200 origin-top ${
                        dropOpen
                          ? "opacity-100 scale-y-100 pointer-events-auto"
                          : "opacity-0 scale-y-95 pointer-events-none"
                      }`}
                    >
                      {pagesDropdownItems.map((item) => (
                        <div key={item.label} className="flex flex-col gap-[5px]">
                          <Link
                            to={item.to}
                            onClick={() => setOpenDropdown(null)}
                            className={`font-['Lato:Regular',sans-serif] text-[16px] leading-[26px] hover:text-[#074240] transition-colors ${
                              pathname === item.to ? "text-[#074240]" : "text-[#151515]"
                            }`}
                          >
                            {item.label}
                          </Link>
                          <div className={`h-px w-full ${pathname === item.to ? "bg-[#074240]" : "bg-white"}`} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop right */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            <button
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
              className="text-[#151515] hover:text-[#074240] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path clipRule="evenodd" d={svgPaths.p391ec100} fill="currentColor" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p25d9d7c0} fill="currentColor" fillRule="evenodd" />
              </svg>
            </button>
            <ArrowCircleButton label="Explore Retreats" />
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="lg:hidden flex flex-col gap-1.5 p-1 cursor-pointer"
          >
            <span className={`block w-6 h-0.5 bg-[#151515] transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#151515] transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#151515] transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`lg:hidden fixed inset-0 z-[60] bg-black/30 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Slide-in Panel */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full z-[70] w-[320px] sm:w-[460px] bg-white flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col justify-between h-full overflow-y-auto p-[30px] sm:p-[40px]">

          {/* Logo + nav */}
          <div className="flex flex-col gap-[30px] sm:gap-[50px]">

            {/* Logo row */}
            <div className="relative flex items-center">
              <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-[5px]">
                <div className="w-[35px] h-[35px] shrink-0 overflow-hidden">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 35 35">
                    <path clipRule="evenodd" d={svgPaths.p1adc3500} fill="#C3DBC5" fillRule="evenodd" />
                  </svg>
                </div>
                <span className="leading-none">
                  <span className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[30px] sm:text-[36px] tracking-[-1px]">Zen</span>
                  <span className="font-['Playfair_Display:Italic',sans-serif] text-[#151515] text-[29px] sm:text-[35px] tracking-[-1px]">Retreat</span>
                </span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="absolute right-0 top-0 text-[#151515] hover:opacity-60 transition-opacity"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    clipRule="evenodd"
                    d="M0.264645 0.264645C0.654083 -0.125022 1.28 -0.125017 1.67041 0.264645L9 7.5942L16.3296 0.264645C16.72 -0.125017 17.3459 -0.125017 17.7354 0.264645C18.1258 0.655013 18.1258 1.28006 17.7354 1.67041L10.4058 9L17.7354 16.3296C18.1258 16.72 18.1258 17.3459 17.7354 17.7354C17.5401 17.9307 17.2832 18.028 17.0261 18.028C16.769 18.028 16.5131 17.9307 16.3178 17.7354L9 10.4058L1.67041 17.7354C1.47504 17.9307 1.21813 18.028 0.961 18.028C0.703779 18.028 0.447864 17.9307 0.252491 17.7354C-0.137971 17.3459 -0.137923 16.72 0.252588 16.3296L7.5942 9L0.252491 1.67041C-0.137972 1.28006 -0.137906 0.655013 0.264645 0.264645Z"
                    fill="currentColor" fillRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            {/* Nav items */}
            <nav className="flex flex-col gap-[20px] sm:gap-[25px]">
              <div className="flex items-center gap-[12px]">
                <Link to="/" onClick={() => setOpen(false)} className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] tracking-[-1px] leading-tight hover:text-[#074240] transition-colors">Home</Link>
                <svg width="10" height="6" viewBox="0 0 12 7" fill="none" className="shrink-0">
                  <path d="M11 1L6 6L1 1" stroke="#151515" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>

              <Link to="/about" onClick={() => setOpen(false)} className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] tracking-[-1px] leading-tight hover:text-[#074240] transition-colors">About Us</Link>

              <div className="flex items-center gap-[12px]">
                <span className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] tracking-[-1px] leading-tight">Services</span>
                <svg width="10" height="6" viewBox="0 0 12 7" fill="none" className="shrink-0">
                  <path d="M11 1L6 6L1 1" stroke="#151515" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>

              {/* Pages expandable */}
              <div className="flex flex-col gap-[20px]">
                <button
                  className="flex items-center gap-[12px] text-left"
                  onClick={() => setMobileExpandedItem(mobileExpandedItem === "Pages" ? null : "Pages")}
                >
                  <span className="font-['Marcellus:Regular',sans-serif] text-[#074240] text-[28px] sm:text-[40px] tracking-[-1px] leading-tight">Pages</span>
                  <svg
                    width="10" height="6" viewBox="0 0 12 7" fill="none"
                    className={`shrink-0 transition-transform duration-200 ${mobileExpandedItem === "Pages" ? "rotate-180" : ""}`}
                  >
                    <path d="M11 1L6 6L1 1" stroke="#074240" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </button>
                <div
                  className={`flex flex-col gap-3 pl-2 overflow-hidden transition-all duration-300 ${
                    mobileExpandedItem === "Pages" ? "max-h-[200px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {pagesDropdownItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={`font-['Playfair_Display:Medium_Italic',sans-serif] italic text-[15px] sm:text-[17px] leading-[24px] transition-colors hover:text-[#074240] ${
                        pathname === item.to ? "text-[#074240]" : "text-[#151515]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <span className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] tracking-[-1px] leading-tight">Blog</span>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] tracking-[-1px] leading-tight hover:text-[#074240] transition-colors"
              >
                Contacts
              </Link>
            </nav>
          </div>

          {/* Bottom: search + CTA */}
          <div className="flex flex-col gap-[15px] mt-10">
            <div className="relative rounded-[30px] border border-[#8b8a82] flex items-center justify-between px-[25px] py-[13px]">
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 bg-transparent font-['Lato:Regular',sans-serif] text-[#8b8a82] text-[16px] sm:text-[17px] outline-none min-w-0"
              />
              <button className="shrink-0 ml-3 text-[#074240] hover:opacity-70 transition-opacity">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path clipRule="evenodd" d={svgPaths.p391ec100} fill="currentColor" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p25d9d7c0} fill="currentColor" fillRule="evenodd" />
                </svg>
              </button>
            </div>
            <button className="w-full bg-[#c3dbc5] rounded-[30px] py-[18px] px-[30px] font-['Lato:Medium',sans-serif] text-[#151515] text-[15px] text-center hover:bg-[#a8d0ac] transition-colors">
              Book Your Spot
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

export function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[16px] lg:rounded-t-[20px] mx-4 sm:mx-6 lg:mx-10">
      <img
        src={imgFooterBg}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
      />
      <div className="relative z-10">

        {/* Newsletter bar */}
        <div className="px-6 lg:px-[80px] pt-12 lg:pt-[80px] pb-10 lg:pb-[80px] border-b border-white/30">
          <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 lg:gap-0">
            <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[18px] sm:text-[22px] lg:text-[32px] leading-[1.4] tracking-[-0.5px] lg:tracking-[-1px] max-w-[460px]">
              Enjoy 10% off your first retreat — a gift to welcome your stillness.
            </p>
            <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[12px] lg:text-[18px] tracking-[1px] uppercase">
                Sign up to Newsletter
              </p>
              <div className="flex items-center gap-2 bg-[#e8e0d8] rounded-full pl-4 pr-1 py-1 w-full sm:w-[320px] lg:w-[400px]">
                <input
                  type="email"
                  placeholder="Your email..."
                  className="flex-1 bg-transparent font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none"
                />
                <button className="w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] bg-white rounded-full flex items-center justify-center shrink-0 -rotate-90 hover:bg-[#c3dbc5] transition-colors">
                  <svg width="16" height="16" viewBox="0 0 40 40" fill="none">
                    <path d={svgPaths.p17b45500} fill="#151515" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Links grid */}
        <div className="px-6 lg:px-[80px] py-10 lg:py-[60px]">
          <div className="max-w-[1280px] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-10">

            {/* Brand col */}
            <div className="col-span-2 sm:col-span-1 flex flex-col gap-5 lg:gap-[30px]">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-[35px] h-[35px] relative overflow-hidden shrink-0">
                  <svg className="absolute inset-0 w-full h-full" fill="none" viewBox="0 0 45.57 45.57">
                    <path clipRule="evenodd" d={svgPaths.p18e77200} fill="#151515" fillRule="evenodd" />
                  </svg>
                </div>
                <span>
                  <span className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[26px] lg:text-[34px] tracking-[-1px]">Zen</span>
                  <span className="font-['Playfair_Display:Italic',sans-serif] text-[#151515] text-[25px] lg:text-[33px] tracking-[-1px]">Retreat</span>
                </span>
              </Link>
              <div className="flex flex-col gap-1">
                <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[16px] leading-[1.7]">1-123-456-7890</p>
                <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[16px] leading-[1.7]">zenretreat@example.com</p>
              </div>
            </div>

            {/* Pages */}
            <div className="flex flex-col gap-4 lg:gap-[30px]">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[18px] lg:text-[32px] tracking-[-0.5px] lg:tracking-[-1px]">Pages</p>
              <div className="flex flex-col gap-2 lg:gap-3">
                {["About Us", "Our Team", "Our Retreats"].map((l) => (
                  <a key={l} href="#" className="font-['Lato:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[18px] leading-[1.7] hover:text-[#074240] transition-colors">
                    {l}
                  </a>
                ))}
                <Link to="/contact" className="font-['Lato:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[18px] leading-[1.7] hover:text-[#074240] transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Retreats */}
            <div className="flex flex-col gap-4 lg:gap-[30px]">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[18px] lg:text-[32px] tracking-[-0.5px] lg:tracking-[-1px]">Retreats</p>
              <div className="flex flex-col gap-2 lg:gap-3">
                {["Sacred Flow", "The Inner Horizon", "Winter of Presence"].map((l) => (
                  <a key={l} href="#" className="font-['Lato:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[18px] leading-[1.7] hover:text-[#074240] transition-colors">
                    {l}
                  </a>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="flex flex-col gap-4 lg:gap-[30px]">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[18px] lg:text-[32px] tracking-[-0.5px] lg:tracking-[-1px]">Follow</p>
              <div className="flex gap-2">
                <div className="w-9 h-9 lg:w-[42px] lg:h-[42px] bg-white rounded-full flex items-center justify-center cursor-pointer hover:bg-[#c3dbc5] transition-colors shrink-0">
                  <svg width="8" height="14" viewBox="0 0 42 42" fill="none">
                    <path d={svgPaths.p3305a000} fill="#151515" />
                  </svg>
                </div>
                <div className="w-9 h-9 lg:w-[42px] lg:h-[42px] bg-white rounded-full flex items-center justify-center cursor-pointer hover:bg-[#c3dbc5] transition-colors shrink-0">
                  <svg width="14" height="12" viewBox="0 0 42 42" fill="none">
                    <path d={svgPaths.p14245880} fill="#151515" />
                  </svg>
                </div>
                <div className="w-9 h-9 lg:w-[42px] lg:h-[42px] bg-white rounded-full flex items-center justify-center cursor-pointer hover:bg-[#c3dbc5] transition-colors shrink-0 relative overflow-hidden">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="absolute">
                    <path d={svgPaths.p1211c900} fill="#151515" />
                    <path d={svgPaths.pf070500}  fill="#151515" />
                    <path d={svgPaths.p1b2fe080} fill="#151515" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="px-6 lg:px-[80px] py-5 border-t border-white/20">
          <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[12px] lg:text-[16px] text-center leading-[1.7]">
            Designed & Developed by ayushchauhan.com | Privacy Policy © 2026 | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}