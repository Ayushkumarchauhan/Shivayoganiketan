import { useState, useEffect, useRef } from "react";
import svgPaths from "../../imports/svg-5su6po4af3";
import imgHeroBg from "@/assets/35e46892457e99c63e18e383f342a45b912e12f7.png";
import imgHeroOverlay from "@/assets/97fdb332839b33452034706eb61d0ff9f8274931.png";
import imgHeroPerson from "@/assets/f068fbcfa62cc4bd35abd71c3df2c8e1bd6484d7.png";
import imgMap from "@/assets/81f101f96472ef9f417da9cf8b02c08edb9fbb09.png";
import imgAppleValley from "@/assets/de1510540832aa60a7e0da26fc438b005294a0e2.png";
import imgWhiteBearLake from "@/assets/3a4153fda511cfa75ccd2e1b35858bd91045bf60.png";
import imgMeditationWoman from "@/assets/180282d8916bf8ed459c445166049fa81ca67172.png";
import { Navbar, Footer, SectionBadge, GreenButton } from "./ZenShared";

// ─── FADE-IN HOOK ─────────────────────────────────────────────────────────────

function useFadeIn() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0");
          el.classList.remove("opacity-0", "translate-y-6");
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

const fadeClass = "opacity-0 translate-y-6 transition-all duration-700 ease-out";

// ─── CONTACT HERO ─────────────────────────────────────────────────────────────

function ContactHero() {
  return (
    <section className="px-4 sm:px-6 lg:px-10 pt-4 lg:pt-10">
      <div className="relative w-full h-[360px] sm:h-[480px] md:h-[580px] lg:h-[780px] rounded-[16px] lg:rounded-[20px] overflow-hidden">
        <img
          src={imgHeroBg}
          alt=""
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-70"
        />
        <div className="absolute inset-0 bg-white/60" />
        <img
          src={imgHeroOverlay}
          alt=""
          loading="eager"
          className="absolute right-0 top-0 h-full w-auto object-cover object-left hidden sm:block"
          style={{ maxWidth: "55%" }}
        />
        <img
          src={imgHeroPerson}
          alt="Person holding yoga mat"
          loading="eager"
          className="absolute right-0 top-0 h-full w-auto object-cover object-left hidden md:block"
          style={{ maxWidth: "50%" }}
        />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.04)]" />
        <div className="absolute inset-0 flex items-center">
          <div className="px-6 sm:px-10 lg:px-[160px] max-w-[800px] flex flex-col gap-6 lg:gap-[30px]">
            <SectionBadge text="Contact Us" />
            <h1 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[32px] sm:text-[52px] md:text-[68px] lg:text-[90px] leading-[1] tracking-[-2px] lg:tracking-[-5px]">
              Contact Us{" "}
              <span className="font-['Playfair_Display:Italic',sans-serif] text-[#074240]">Easily Online</span>
              {", "}
              by Phone or by Dropping In
            </h1>
            <div className="flex flex-wrap items-center gap-4 lg:gap-[50px]">
              <button className="bg-white flex items-center gap-2 pl-5 pr-2 py-2 rounded-full cursor-pointer hover:shadow-md transition-shadow shrink-0">
                <span className="font-['Lato:Medium',sans-serif] text-[#1e1b1b] text-[13px] lg:text-[16px] whitespace-nowrap">
                  Learn More
                </span>
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-[#FAE1FB] rounded-full flex items-center justify-center -rotate-90 shrink-0">
                  <svg width="16" height="16" viewBox="0 0 40 40" fill="none">
                    <path d={svgPaths.p17b45500} fill="#151515" />
                  </svg>
                </div>
              </button>
              <div className="flex flex-col gap-0.5">
                <p className="font-['Lato:SemiBold',sans-serif] text-[#434a4a] text-[11px] lg:text-[12px] tracking-[1px] uppercase">
                  Give Us a Call:
                </p>
                <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[18px] tracking-[1px] uppercase">
                  + 0800 2336 7811
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT INFORMATION ──────────────────────────────────────────────────────

function ContactInfoSection() {
  const ref = useFadeIn();
  return (
    <section ref={ref} className={`py-16 sm:py-20 lg:py-[120px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-[80px]">
        <div className="flex-1 flex flex-col gap-6 lg:gap-[30px]">
          <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[38px] lg:text-[60px] leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">
            Contact{" "}
            <span className="font-['Playfair_Display:Italic',sans-serif] text-[#074240]">Information</span>
          </h2>
          <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] sm:text-[16px] lg:text-[18px] leading-[1.7] max-w-[480px]">
            Down to earth, thorough instruction in yoga and mindfulness for the benefit of all bodies.
          </p>
          <div className="flex gap-8 lg:gap-[60px] flex-wrap">
            <div className="flex flex-col gap-3">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[18px] tracking-[1px] uppercase">
                Address:
              </p>
              <div className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7]">
                <p>14960 Florence Trail</p>
                <p>Apple Valley, MN 55124</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[18px] tracking-[1px] uppercase">
                Service Times:
              </p>
              <div className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7]">
                <p>Saturdays 4 pm</p>
                <p>Sundays 9 &amp; 11 am</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[600px] xl:w-[740px] lg:shrink-0">
          <div className="relative w-full h-[260px] sm:h-[360px] lg:h-[580px] rounded-[16px] lg:rounded-br-[15px] lg:rounded-tr-[15px] overflow-hidden">
            <img
              src={imgMap}
              alt="Map showing our location"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute" style={{ left: "37%", top: "28%" }}>
              <svg width="24" height="42" viewBox="0 0 23.6166 41.6112" fill="none">
                <path d={svgPaths.p2881cc00} fill="#074240" />
                <path d={svgPaths.p12c1f72} fill="#F8F3ED" />
              </svg>
            </div>
            <div className="absolute" style={{ left: "65%", top: "57%" }}>
              <svg width="24" height="42" viewBox="0 0 23.6166 41.6112" fill="none">
                <path d={svgPaths.p2881cc00} fill="#074240" />
                <path d={svgPaths.p3efda900} fill="#F8F3ED" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── LOCATION CARD ────────────────────────────────────────────────────────────

function LocationCard({ image, city, address, serviceTimes }: { image: string; city: string; address: string[]; serviceTimes: string[] }) {
  return (
    <div className="flex flex-col gap-6 lg:gap-[35px]">
      <div className="w-full h-[200px] sm:h-[280px] lg:h-[360px] rounded-[16px] lg:rounded-[20px] overflow-hidden relative group">
        <img
          src={image}
          alt={city}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover will-change-transform group-hover:scale-105 transition-transform duration-700"
        />
        <img
          src={imgHeroBg}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-10 pointer-events-none"
        />
      </div>
      <div className="flex flex-col gap-3 lg:gap-[30px]">
        <div className="flex flex-col gap-3 lg:gap-[15px]">
          <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[22px] sm:text-[26px] lg:text-[32px] leading-[1.4] tracking-[-0.5px] lg:tracking-[-1px]">
            {city}
          </p>
          <div className="flex gap-6 lg:gap-[20px] flex-wrap">
            <div className="flex flex-col gap-2">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#434a4a] text-[12px] lg:text-[18px] tracking-[1px] uppercase">
                Address:
              </p>
              <div className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7]">
                {address.map((line, i) => <p key={i}>{line}</p>)}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#434a4a] text-[12px] lg:text-[18px] tracking-[1px] uppercase" style={{ color: "#fae1fb" }}>
                Service Times:
              </p>
              <div className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7]">
                {serviceTimes.map((line, i) => <p key={i}>{line}</p>)}
              </div>
            </div>
          </div>
        </div>
        <button className="flex items-center gap-1.5 group cursor-pointer w-fit">
          <span className="font-['Lato:Medium',sans-serif] text-[#1e1b1b] text-[14px] lg:text-[16px] group-hover:text-[#074240] transition-colors">
            Get Directions
          </span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="group-hover:translate-x-0.5 transition-transform duration-200">
            <path d={svgPaths.p29f60cc0} fill="#151515" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ─── ALL LOCATIONS ────────────────────────────────────────────────────────────

function AllLocationsSection() {
  const ref = useFadeIn();
  return (
    <section ref={ref} className={`py-0 px-4 sm:px-6 lg:px-10 pb-16 sm:pb-20 lg:pb-[120px] ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col gap-10 lg:gap-[50px]">
        <h2 className="font-['Marcellus:Regular',sans-serif] text-[#1f1f1f] text-[28px] sm:text-[40px] lg:text-[60px] text-center tracking-[-1px] lg:tracking-[-2px] leading-tight">
          All Locations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-[60px]">
          <LocationCard
            image={imgAppleValley}
            city="Apple Valley"
            address={["14960 Florence Trail", "Apple Valley, MN 55124"]}
            serviceTimes={["Saturdays 4 pm", "Sundays 9 & 11 am"]}
          />
          <LocationCard
            image={imgWhiteBearLake}
            city="White Bear Lake"
            address={["2401 East Buffalo St.", "White Bear Lake, MN 55110"]}
            serviceTimes={["Saturdays 4 & 6 pm", "Sundays 9 & 11 am"]}
          />
        </div>
      </div>
    </section>
  );
}

// ─── ASK A QUESTION ───────────────────────────────────────────────────────────

function AskQuestionSection() {
  const ref = useFadeIn();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section ref={ref} className={`py-0 px-4 sm:px-6 lg:px-10 pb-16 sm:pb-20 lg:pb-[120px] ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-[100px]">
        <div className="w-full max-w-[380px] sm:max-w-[420px] lg:w-[440px] lg:shrink-0 mx-auto lg:mx-0">
          <div
            className="w-full overflow-hidden"
            style={{
              borderRadius: "300px 300px 20px 20px",
              height: "clamp(340px, 50vw, 700px)",
            }}
          >
            <img
              src={imgMeditationWoman}
              alt="Woman meditating outdoors"
              loading="lazy"
              className="w-full h-full object-cover object-center will-change-transform hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-8 lg:gap-[50px] w-full">
          <div className="flex flex-col gap-4 lg:gap-[30px]">
            <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[26px] sm:text-[38px] lg:text-[60px] leading-[1.1] tracking-[-0.5px] lg:tracking-[-2px]">
              Ask a Question
            </h2>
            <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] sm:text-[16px] lg:text-[18px] leading-[1.7]">
              Down to earth, thorough instruction in yoga and mindfulness for the benefit of all bodies.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:gap-5 w-full">
            <div className="flex flex-col sm:flex-row gap-4 lg:gap-5">
              <div className="flex-1 flex flex-col gap-2">
                <label className="font-['Lato:SemiBold',sans-serif] text-[#074240] text-[11px] lg:text-[12px] tracking-[1px] uppercase">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full bg-white rounded-[30px] px-5 lg:px-6 py-3 lg:py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5] border border-transparent focus:border-[#c3dbc5] transition-all h-[50px] lg:h-[55px]"
                />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className="font-['Lato:SemiBold',sans-serif] text-[#074240] text-[11px] lg:text-[12px] tracking-[1px] uppercase">
                  E-Mail
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full bg-white rounded-[30px] px-5 lg:px-6 py-3 lg:py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5] border border-[#8b8a82] focus:border-[#c3dbc5] transition-all h-[50px] lg:h-[55px]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-['Lato:SemiBold',sans-serif] text-[#074240] text-[11px] lg:text-[12px] tracking-[1px] uppercase">
                Your Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write your message here..."
                rows={6}
                className="w-full bg-white rounded-[20px] px-5 lg:px-6 py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5] border border-transparent focus:border-[#c3dbc5] transition-all resize-none"
              />
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <button
                type="submit"
                className="bg-[#c3dbc5] flex items-center justify-center rounded-full cursor-pointer hover:bg-[#a8d0ac] transition-colors shrink-0 px-7 py-[18px]"
              >
                <span className="font-['Lato:Medium',sans-serif] text-[#151515] text-[14px] lg:text-[16px] whitespace-nowrap">
                  Send Message
                </span>
              </button>
              {submitted && (
                <p className="font-['Lato:Regular',sans-serif] text-[#074240] text-[14px] lg:text-[16px] animate-fade-in">
                  ✓ Message sent! We'll be in touch soon.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <div className="bg-[#f8f3ed] overflow-x-hidden">
      <Navbar />
      <main>
        <ContactHero />
        <ContactInfoSection />
        <AllLocationsSection />
        <AskQuestionSection />
      </main>
      <Footer />
    </div>
  );
}