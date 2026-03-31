import { useState, useEffect, useRef } from "react";
import svgPaths from "../../imports/svg-qtx3rc5tzi";
import { imgGroup2, imgQuote2 } from "../../imports/svg-3af3l";
import {
  SectionBadge,
  StarRating,
  ArrowCircleButton,
  GreenButton,
  OutlinedButton,
  Navbar,
  Footer,
} from "./ZenShared";
import imgFrame1000007866 from "@/assets/a77ec60a59d0a5dae2e6283dacc21e247d01c590.png";
import imgFrame1000007867 from "@/assets/35e46892457e99c63e18e383f342a45b912e12f7.png";
import imgVector from "@/assets/2bc2298afb9a289fef7e66fee03cbb1a26487897.png";
import imgHome2 from "@/assets/b734be3cd0fa4113d92d28c85d48964f50c4f93c.png";
import imgP2044 from "@/assets/2baf11ef255f73684c7e1471f4db0ab3d234c671.png";
import imgP2045 from "@/assets/d54277b731219aee059c995e80a240a1d8a862e9.png";
import imgP2046 from "@/assets/2904857e35d4affe4e7591308bdf1f1040eaf7ab.png";
import imgP2047 from "@/assets/26c5e6d07423acfc5ba88ea8aca1a8da823ba9d4.png";
import imgScreenshot20250724At1547072 from "@/assets/9dd3028e0a8a723d7d09f4c2f6462b3ff3a91c92.png";
import imgP2048 from "@/assets/a24954574820dcbc43a9603f27576a448cf9090e.png";
import imgP2049 from "@/assets/9a4d4b09f152b08b42b16f7a0cd461a5d8c76672.png";
import imgP2050 from "@/assets/83fcf079f8e0ea22da37d50cd0ca91a1f7373663.png";
import imgP2051 from "@/assets/a32adc7199562f9582987609d390753c06a25c8e.png";
import imgP2052 from "@/assets/3b94e82cf065436918cd36fc21aa65510f1f6882.png";
import imgRectangle1 from "@/assets/ecf732f9733c4705c842eceb2fcc4ad66340c396.png";
import imgRectangle3 from "@/assets/26916fe5af187f8122dde82f7d868a8ac2ddc326.png";
import imgRectangle4 from "@/assets/d30f2107be2c93764bb796ab9eb19b430b7e4782.png";
import imgFrame1000007885 from "@/assets/4f3ff227a613efdde6e1bc5176660d5688522227.png";
import imgQuote3 from "@/assets/003b7ad5774b2beb35ba003783d16afe0b64b5da.png";
import imgQuote4 from "@/assets/20245e624263391acd8c8bdead7b05df4aca166a.png";
import imgQuote5 from "@/assets/a14b73df9cf10ca2706fe619af00fbca01e70fa4.png";
import imgQuote6 from "@/assets/0761008324b6fa3ba3b404785ffb3e84e44520bb.png";
import imgQuote7 from "@/assets/676f95125a2e87ef868c0f2418f9c5928052d2cc.png";
import imgRectangle40277 from "@/assets/81183cbf1cb5bf4617b32117b3855fece9d5f302.png";
import imgRectangle40278 from "@/assets/240491940f0b1c1a1bf286e025b9d3c9f63a48aa.png";
import imgQuote8 from "@/assets/ab1f546c79d9a605b10a39edb64a1d16b12ed402.png";
import imgQuote9 from "@/assets/52553eaa0aff0ce9f35cf12455b13395c5e83278.png";
import imgRectangle40317 from "@/assets/da2fe2a2a8498d0e8fe8db00504bf87afbf8a3d9.png";
import imgRectangle40311 from "@/assets/4a5bc11f7df66954740dced5641950a8ad5b9fb7.png";
import imgRectangle40316 from "@/assets/368652a7a4e2c6016cc989b089b902a2488e996e.png";
import imgRectangle40315 from "@/assets/b33179f62f25803bb61a162e51f92b471c1ae7bf.png";
import imgRectangle40313 from "@/assets/a53faa782171ef0ac931a8ac14252168f78072a8.png";
import imgRectangle40314 from "@/assets/ddbb76f8fcc1ba9beb7a1900df934dbbdd6dd3a3.png";
import imgRectangle40318 from "@/assets/8d6d2d86896ef8e25da0d5bba0549f3006ba300c.png";
import imgVector1 from "@/assets/44b42d3093990cb7eab01b32b3f970518798de90.png";
import imgHome3 from "@/assets/1de0e63658e63f18db73b34e3da02ac268514b50.png";
import imgHome4 from "@/assets/129f6466e4879c13790b55a883d9d282b7232681.png";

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

// ─── HERO ──────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-10 pt-4 lg:pt-10 pb-0">
      <div className="relative w-full h-[460px] sm:h-[600px] md:h-[720px] lg:h-[920px] xl:h-[980px] rounded-[16px] lg:rounded-[20px] overflow-hidden">
        <img src={imgFrame1000007866} alt="" loading="eager" className="absolute inset-0 w-full h-full object-cover object-center" />
        <img src={imgFrame1000007867} alt="" loading="eager" className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-10">
          <div className="relative bg-white/70 backdrop-blur-sm rounded-[16px] lg:rounded-[20px] px-6 sm:px-10 lg:px-16 py-8 sm:py-12 lg:py-16 flex flex-col items-center gap-6 lg:gap-10 max-w-[680px] w-full mx-auto text-center">
            <div>
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[40px] sm:text-[56px] md:text-[70px] lg:text-[90px] leading-[1] tracking-[-3px] lg:tracking-[-5px]">
                Awaken Your
              </p>
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[40px] sm:text-[56px] md:text-[70px] lg:text-[90px] leading-[1] tracking-[-3px] lg:tracking-[-5px]">
                Inner{" "}
                <span className="font-['Playfair_Display:Italic',sans-serif] text-[#074240]">Stillness</span>
              </p>
            </div>
            <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] sm:text-[16px] lg:text-[20px] leading-[1.6] opacity-80 max-w-[420px]">
              Join us for a transformative journey through yoga, breath, and meditation — in nature's embrace.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <OutlinedButton label="Explore Retreats" />
              <GreenButton label="Book Your Spot" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── WELCOME ──────────────────────────────────────────────────────────────────

function WelcomeSection() {
  const ref = useFadeIn();
  return (
    <section ref={ref} className={`py-16 sm:py-20 lg:py-[120px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-10 lg:gap-[50px]">
        <div className="flex flex-col items-center gap-6 lg:gap-[30px]">
          <img src={imgVector} alt="Lotus" loading="lazy" className="w-[90px] h-[90px] sm:w-[120px] sm:h-[120px] lg:w-[150px] lg:h-[150px]" />
          <SectionBadge text="Welcome to Zen Retreat" />
        </div>
        <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[18px] sm:text-[22px] lg:text-[32px] leading-[1.5] lg:leading-[42px] text-center tracking-[-0.5px] lg:tracking-[-1px] max-w-[900px]">
          A sanctuary to restore balance, nurture peace, and reconnect with nature — where every detail soothes the mind, renews the body, and inspires harmony.
        </p>
      </div>
    </section>
  );
}

// ─── NEXT RETREAT ─────────────────────────────────────────────────────────────

function NextRetreatSection() {
  const ref = useFadeIn();
  return (
    <section ref={ref} className={`py-0 px-4 sm:px-6 lg:px-10 pb-16 sm:pb-20 lg:pb-[120px] ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-[100px]">
        <div className="w-full lg:w-[590px] lg:shrink-0">
          <div className="w-full h-[300px] sm:h-[420px] lg:h-[600px] xl:h-[680px] overflow-hidden rounded-t-[16px] lg:rounded-tl-[20px] lg:rounded-tr-[20px] rounded-b-[120px] sm:rounded-b-[200px] lg:rounded-b-[300px]">
            <img src={imgHome2} alt="Retreat landscape" loading="lazy" className="w-full h-full object-cover object-center will-change-transform hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
        <div className="flex flex-col items-center lg:items-start gap-8 lg:gap-10 flex-1 text-center lg:text-left">
          <SectionBadge text="Next Retreat" />
          <div>
            <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[38px] lg:text-[60px] leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">Whispers of Stillness</p>
            <p className="font-['Playfair_Display:Italic',sans-serif] text-[#074240] text-[28px] sm:text-[38px] lg:text-[60px] leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">Amalfi Coast</p>
          </div>
          <p className="font-['Lato:SemiBold',sans-serif] text-[#8b8a82] text-[10px] sm:text-[11px] lg:text-[12px] tracking-[1px] uppercase opacity-80">
            Sept 18–24 / Limited spots available
          </p>
          <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] sm:text-[16px] lg:text-[20px] leading-[1.6] max-w-[520px]">
            Awaken to the gentle embrace of the Amalfi Coast, where sea breezes, golden light, and serene landscapes invite deep rest and renewal. Each day blends sunrise yoga, nourishing cuisine, and time to explore or simply be.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <ArrowCircleButton label="Learn More" />
            <GreenButton label="Book Your Spot" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── WHAT'S INCLUDED ──────────────────────────────────────────────────────────

function WhatsIncludedSection() {
  const ref = useFadeIn();
  const items = [
    { img: imgP2044, title: "Daily Yoga Classes", desc: "Grounding practices to start and end your day.", borderRadius: "rounded-tl-[100px] sm:rounded-tl-[200px] lg:rounded-tl-[250px] rounded-tr-[16px] lg:rounded-tr-[20px] rounded-b-[16px] lg:rounded-b-[20px]" },
    { img: imgP2045, title: "Daily Meditation Classes", desc: "Guided practices to ground, center, and awaken.", borderRadius: "rounded-t-[100px] sm:rounded-t-[200px] lg:rounded-t-[250px] rounded-b-[16px] lg:rounded-b-[20px]" },
    { img: imgP2046, title: "Sustainable Stays", desc: "Eco-friendly spaces designed for rest and renewal.", borderRadius: "rounded-tl-[16px] lg:rounded-tl-[20px] rounded-tr-[100px] sm:rounded-tr-[200px] lg:rounded-tr-[250px] rounded-b-[16px] lg:rounded-b-[20px]" },
    { img: imgP2047, title: "Organic, plant-based meals", desc: "Plant-powered nourishment made with love.", borderRadius: "rounded-t-[16px] lg:rounded-t-[20px] rounded-bl-[100px] sm:rounded-bl-[200px] lg:rounded-bl-[250px] rounded-br-[100px] sm:rounded-br-[200px] lg:rounded-br-[250px]" },
  ];
  return (
    <section ref={ref} className={`py-0 px-4 sm:px-6 lg:px-10 pb-16 sm:pb-20 lg:pb-[120px] ${fadeClass}`}>
      <div className="max-w-[1840px] mx-auto flex flex-col gap-10 lg:gap-[60px]">
        <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] lg:text-[60px] text-center tracking-[-1px] lg:tracking-[-2px] leading-tight">
          What's included:
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col gap-3 lg:gap-[10px]">
              <div className={`h-[220px] sm:h-[320px] lg:h-[550px] w-full overflow-hidden ${item.borderRadius}`}>
                <img src={item.img} alt={item.title} loading="lazy" className="w-full h-full object-cover object-center will-change-transform hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="pt-1 lg:pt-2">
                <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[18px] sm:text-[22px] lg:text-[32px] leading-[1.4] tracking-[-0.5px] lg:tracking-[-1px]">{item.title}</p>
                <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[13px] sm:text-[14px] lg:text-[16px] leading-[1.6] mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function AboutSection() {
  const ref = useFadeIn();
  return (
    <section ref={ref} className={`py-12 sm:py-16 lg:py-[120px] px-4 sm:px-6 lg:px-10 bg-[#f8f3ed] ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-[100px]">
        <div className="flex flex-col gap-6 lg:gap-10 flex-1 order-2 lg:order-1">
          <div className="flex flex-col gap-4 lg:gap-[30px]">
            <SectionBadge text="About us" />
            <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[26px] sm:text-[38px] lg:text-[60px] leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">
              What Makes Our Retreats{" "}
              <span className="font-['Playfair_Display:Italic',sans-serif] text-[#074240]">Unique</span>
            </h2>
          </div>
          <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] sm:text-[16px] lg:text-[18px] leading-[1.7]">
            At Zen Retreat, we offer more than just yoga. Our retreats are immersive experiences designed to guide you inward — through mindful movement, deep meditation, nourishing food, and holistic practices. Each program is curated with intention, rooted in ancient wisdom, and led by compassionate teachers.
          </p>
          <GreenButton label="Learn More" />
        </div>
        <div className="order-1 lg:order-2 shrink-0 w-full max-w-[380px] sm:max-w-[480px] lg:max-w-[600px] xl:max-w-[650px]">
          <div className="aspect-square overflow-hidden" style={{ borderRadius: "40% 40% 50% 50% / 40% 40% 50% 50%" }}>
            <img src={imgScreenshot20250724At1547072} alt="Zen Retreat flower" loading="lazy" className="w-full h-full object-cover object-center will-change-transform hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────────

function StatsSection() {
  const ref = useFadeIn();
  const stats = [
    { number: "450+", label: "Hearts Reconnected Through Retreats", cta: "Explore Retreats" },
    { number: "12", label: "Sacred Locations\nAcross the Globe", cta: "Explore Locations" },
    { number: "98%", label: "Of Guests Return or Recommend Us", cta: "Explore Reviews" },
  ];
  return (
    <section ref={ref} className={`py-12 sm:py-16 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0">
          {stats.map((stat, i) => (
            <div key={stat.number} className={`flex flex-col gap-6 lg:gap-10 py-8 sm:py-0 sm:px-6 lg:px-10 ${i > 0 ? "border-t sm:border-t-0 sm:border-l border-[#8B8A82]/30" : ""}`}>
              <div className="flex flex-col gap-4 lg:gap-[30px]">
                <p className="font-['Playfair_Display:Italic',sans-serif] text-[#151515] text-[64px] sm:text-[72px] lg:text-[100px] leading-[1] tracking-[-3px] lg:tracking-[-5px]">{stat.number}</p>
                <p className="font-['Marcellus:Regular',sans-serif] text-[#074240] text-[18px] sm:text-[20px] lg:text-[32px] leading-[1.4] tracking-[-0.5px] lg:tracking-[-1px] whitespace-pre-line">{stat.label}</p>
              </div>
              <ArrowCircleButton label={stat.cta} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── UPCOMING RETREATS ────────────────────────────────────────────────────────

function UpcomingRetreatsSection() {
  const ref = useFadeIn();
  const retreats = [
    { title: "Roots of Stillness", img: imgP2048, date: "September 18, 2025", location: "Tuscany, Italy", type: "Yoga & meditation" },
    { title: "Sacred Flow", img: imgP2049, date: "October 10, 2025", location: "Bali, Indonesia", type: "Intuitive Movement" },
    { title: "Awaken in the Wild", img: imgP2050, date: "January 5, 2026", location: "Costa Rica", type: "Meditation & Clean Eating" },
    { title: "Winter of Presence", img: imgP2051, date: "December 12, 2025", location: "Lapland, Finland", type: "Yin Yoga & Mindfulness" },
    { title: "The Inner Horizon", img: imgP2052, date: "November 2, 2025", location: "Sedona, USA", type: "Spiritual Exploration" },
  ];
  const scrollRef = useRef<HTMLDivElement>(null);
  return (
    <section ref={ref} className={`py-12 sm:py-16 lg:py-[120px] ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 lg:mb-[70px]">
        <div className="flex flex-col gap-3 lg:gap-5">
          <SectionBadge text="Find your retreat" />
          <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] lg:text-[60px] leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">
            Upcoming{" "}
            <span className="font-['Playfair_Display:Italic',sans-serif] text-[#074240]">Retreats</span>
          </h2>
        </div>
        <OutlinedButton label="View all Retreats" />
      </div>
      <div ref={scrollRef} className="flex gap-4 lg:gap-[40px] overflow-x-auto px-4 sm:px-6 lg:px-10 pb-6 scroll-smooth" style={{ scrollbarWidth: "none" }}>
        {retreats.map((retreat) => (
          <div key={retreat.title} className="shrink-0 w-[72vw] sm:w-[46vw] md:w-[38vw] lg:w-[30vw] xl:w-[calc((100%-160px)/5)]">
            <div className="relative h-[380px] sm:h-[480px] lg:h-[600px] rounded-[16px] lg:rounded-[20px] overflow-hidden group cursor-pointer">
              <img src={retreat.img} alt={retreat.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover will-change-transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-0 left-0 right-0 p-4 lg:p-[30px]">
                <div className="flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 25 25" fill="none">
                    <path clipRule="evenodd" d={svgPaths.p5631b00} fill="#FCFF91" fillRule="evenodd" />
                  </svg>
                  <p className="font-['Marcellus:Regular',sans-serif] text-[#fcff91] text-[18px] sm:text-[22px] lg:text-[32px] leading-[1.2] tracking-[-0.5px] lg:tracking-[-1px]">{retreat.title}</p>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 left-0 p-4 lg:p-[30px]">
                <div className="flex flex-col items-end gap-2">
                  {[retreat.date, retreat.location, retreat.type].map((tag) => (
                    <div key={tag} className="backdrop-blur-sm bg-white/20 border border-[#fcff91] px-3 py-1 rounded-full">
                      <span className="font-['Lato:SemiBold',sans-serif] text-[#fcff91] text-[10px] lg:text-[12px] tracking-[1px] uppercase">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-4 mt-4 px-4">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className={`rounded-full ${i === 1 ? "w-[9px] h-[9px] bg-[#c3dbc5]" : "w-[9px] h-[9px] bg-white border border-[#ccc]"}`} />
        ))}
      </div>
    </section>
  );
}

// ─── TEAM ─────────────────────────────────────────────────────────────────────

function InstructorsSection() {
  const ref = useFadeIn();
  const instructors = [
    { name: "Angela Carbone", role: "Yoga Teacher & Therapist", img: imgRectangle1 },
    { name: "Marco Sereni", role: "Meditation Guide & Breathwork", img: imgRectangle3 },
    { name: "Lucia Mori", role: "Holistic Wellness Practitioner", img: imgRectangle4 },
  ];
  return (
    <section ref={ref} className={`py-12 sm:py-16 lg:py-[120px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col gap-10 lg:gap-[70px]">
        <div className="flex flex-col items-center gap-4 lg:gap-6 text-center">
          <SectionBadge text="Meet our team" />
          <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[26px] sm:text-[38px] lg:text-[60px] leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">
            Meet the People{" "}
            <span className="font-['Playfair_Display:Italic',sans-serif] text-[#074240]">Who Make It Sacred</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[30px]">
          {instructors.map((inst) => (
            <div key={inst.name} className="bg-white rounded-[16px] lg:rounded-[20px] overflow-hidden flex flex-col p-5 lg:p-[30px] gap-5 lg:gap-[30px] hover:shadow-lg transition-shadow duration-300">
              <div>
                <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[20px] lg:text-[32px] leading-[1.3] tracking-[-0.5px] lg:tracking-[-1px]">{inst.name}</p>
                <p className="font-['Marcellus:Regular',sans-serif] text-[#074240] text-[13px] lg:text-[16px] leading-[1.5]">{inst.role}</p>
              </div>
              <div className="w-full aspect-[4/3] rounded-[12px] overflow-hidden">
                <img src={inst.img} alt={inst.name} loading="lazy" className="w-full h-full object-cover object-top will-change-transform hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {["F", "in", "ig"].map((s, idx) => (
                    <div key={s} className="w-9 h-9 lg:w-[45px] lg:h-[45px] bg-[#FAE1FB] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#e8c5e9] transition-colors">
                      {idx === 0 && <svg width="8" height="14" viewBox="0 0 45 45" fill="none"><path d={svgPaths.p2da27080} fill="#151515" /></svg>}
                      {idx === 1 && <svg width="14" height="14" viewBox="0 0 45 45" fill="none"><path d={svgPaths.p3e749d00} fill="#151515" /></svg>}
                      {idx === 2 && <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d={svgPaths.p1211c900} fill="#151515" />
                        <path d={svgPaths.pf070500} fill="#151515" />
                        <path d={svgPaths.p1b2fe080} fill="#151515" />
                      </svg>}
                    </div>
                  ))}
                </div>
                <button className="border border-[#151515] flex items-center gap-2 px-4 py-2 lg:px-[30px] lg:py-[16px] rounded-full cursor-pointer hover:bg-[#151515] hover:text-white transition-colors group">
                  <span className="font-['Lato:Medium',sans-serif] text-[12px] lg:text-[16px] text-[#1e1b1b] group-hover:text-white">Open Profile</span>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d={svgPaths.p29f60cc0} fill="currentColor" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <GreenButton label="Meet the Team" />
        </div>
      </div>
    </section>
  );
}

// ─── COUNTDOWN ────────────────────────────────────────────────────────────────

const RETREAT_TARGET_MS = new Date("2026-09-18T09:00:00").getTime();

function useCountdown() {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, RETREAT_TARGET_MS - Date.now());
      setTime({ d: Math.floor(diff / 86400000), h: Math.floor((diff % 86400000) / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function CountdownSection() {
  const { d, h, m, s } = useCountdown();
  const ref = useFadeIn();
  const units = [{ value: d, label: "Days" }, { value: h, label: "Hrs" }, { value: m, label: "Mins" }, { value: s, label: "Secs" }];
  return (
    <section ref={ref} className={`px-4 sm:px-6 lg:px-10 py-4 ${fadeClass}`}>
      <div className="relative w-full rounded-[16px] lg:rounded-[20px] overflow-hidden py-16 sm:py-20 lg:py-[150px] flex items-center justify-center">
        <img src={imgFrame1000007885} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <img src={imgFrame1000007867} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-85" />
        <div className="relative z-10 flex flex-col items-center gap-8 lg:gap-[50px] px-4 text-center">
          <div className="flex flex-col items-center gap-2 lg:gap-4">
            <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[24px] sm:text-[36px] lg:text-[60px] leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">Join Us at</p>
            <p className="font-['Playfair_Display:Italic',sans-serif] text-[#074240] text-[24px] sm:text-[36px] lg:text-[60px] leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">Whispers of Stillness</p>
            <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[24px] sm:text-[36px] lg:text-[60px] leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">Retreat</p>
          </div>
          <div className="flex items-end gap-3 sm:gap-5 lg:gap-[40px]">
            {units.map((unit, i) => (
              <div key={unit.label} className="flex items-end gap-3 sm:gap-5 lg:gap-[40px]">
                <div className="flex flex-col items-center gap-2 lg:gap-[15px]">
                  <p className="font-['Playfair_Display:Italic',sans-serif] text-[#151515] text-[40px] sm:text-[60px] lg:text-[100px] leading-[1] tracking-[-2px] lg:tracking-[-5px] tabular-nums">
                    {String(unit.value).padStart(2, "0")}
                  </p>
                  <p className="font-['Lato:SemiBold',sans-serif] text-[#151515] text-[10px] lg:text-[12px] tracking-[1px] uppercase">{unit.label}</p>
                </div>
                {i < 3 && <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[24px] sm:text-[40px] lg:text-[60px] leading-[1] pb-6 lg:pb-8">:</p>}
              </div>
            ))}
          </div>
          <ArrowCircleButton label="Book Your Spot" />
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
  const ref = useFadeIn();
  const reviews = [
    { quote: "\"I came to this retreat overwhelmed by life. Each practice, each meal, each moment of stillness helped me soften. I found a sense of peace I hadn't felt in years — it truly changed something deep inside.\"", author: "Emily R., Roots of Stillness – Tuscany", img: imgQuote3 },
    { quote: "\"Something about the silence, the land, and the guided reflections helped me peel back layers I didn't even know I was holding onto. This retreat helped me see myself clearly, and I carry that with me every day.\"", author: "Alina K., The Inner Horizon – Sedona", img: imgQuote4 },
    { quote: "\"I had been living in my head for too long. The quiet mornings, the slow yoga, the nourishing food — they all helped me soften back into my body. I left feeling radiant and real again.\"", author: "Sofia G., Roots of Stillness – Tuscany", img: imgQuote5 },
    { quote: "\"From the ocean meditations to the gentle movement sessions, every detail of the retreat felt like it was designed for deep healing. I left feeling lighter, clearer, and more connected to myself.\"", author: "David M., Sacred Flow – Bali", img: imgQuote6 },
    { quote: "\"The snow, the stillness, the candlelit evenings — it all created a space where I could finally slow down. This retreat helped me reconnect with the part of myself that knows how to just be.\"", author: "Jonas L., Winter of Presence – Finland", img: imgQuote7 },
    { quote: "\"This wasn't just a break. It was a return to presence. The jungle, the people, the practices — they brought me back to my breath, to my body, to a feeling of aliveness I had forgotten.\"", author: "Priya S., Awaken in the Wild – Costa Rica", img: imgQuote8 },
    { quote: "\"There was something sacred about the whole experience. I felt held, seen, and supported — not just by the facilitators, but by the space itself. I returned home with more clarity and more heart.\"", author: "Mateo B., Sacred Flow – Bali", img: imgQuote9 },
  ];
  const videoThumbs = [imgRectangle40277, imgRectangle40278];

  const ReviewCard = ({ review }: { review: typeof reviews[0] }) => (
    <div className="bg-white rounded-[16px] lg:rounded-[20px] p-6 lg:p-[40px] flex flex-col gap-6 lg:gap-[40px] break-inside-avoid mb-5 lg:mb-[40px]">
      <StarRating />
      <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[14px] sm:text-[15px] lg:text-[18px] leading-[1.7]">{review.quote}</p>
      <div className="flex flex-col items-center gap-3">
        <div className="w-[70px] h-[70px] lg:w-[100px] lg:h-[100px] rounded-full overflow-hidden" style={{ maskImage: `url('${imgQuote2}')`, maskSize: "cover" }}>
          <img src={review.img} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <p className="font-['Marcellus:Regular',sans-serif] text-[#074240] text-[12px] lg:text-[16px] text-center leading-[1.5]">{review.author}</p>
      </div>
    </div>
  );

  const VideoCard = ({ src }: { src: string }) => (
    <div className="relative h-[220px] sm:h-[300px] lg:h-[540px] rounded-[16px] lg:rounded-[20px] overflow-hidden cursor-pointer group break-inside-avoid mb-5 lg:mb-[40px]">
      <img src={src} alt="" loading="lazy" className="w-full h-full object-cover will-change-transform group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-14 h-14 lg:w-[80px] lg:h-[80px] bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
          <svg width="20" height="20" viewBox="0 0 80 80" fill="none" className="ml-1">
            <path d={svgPaths.p3537c9a0} fill="#151515" />
          </svg>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={ref} className={`py-12 sm:py-16 lg:py-[120px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col gap-10 lg:gap-[70px]">
        <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[26px] sm:text-[38px] lg:text-[60px] text-center leading-[1.1] tracking-[-1px] lg:tracking-[-2px]">
          Stories of{" "}
          <span className="font-['Playfair_Display:Italic',sans-serif] text-[#074240]">Stillness & Transformation</span>
        </h2>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 lg:gap-[40px]">
          <ReviewCard review={reviews[0]} />
          <VideoCard src={videoThumbs[0]} />
          <ReviewCard review={reviews[3]} />
          <ReviewCard review={reviews[1]} />
          <ReviewCard review={reviews[4]} />
          <VideoCard src={videoThumbs[1]} />
          <ReviewCard review={reviews[2]} />
          <ReviewCard review={reviews[5]} />
          <ReviewCard review={reviews[6]} />
        </div>
        <div className="flex justify-center">
          <GreenButton label="More Reviews" />
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────

function GallerySection() {
  const ref = useFadeIn();
  const row1 = [imgRectangle40317, imgRectangle40311, imgRectangle40316];
  const row2 = [imgRectangle40315, imgRectangle40313, imgRectangle40314, imgRectangle40318];
  return (
    <section ref={ref} className={`py-4 px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="flex flex-col gap-3 lg:gap-5">
        <div className="grid grid-cols-3 gap-3 lg:gap-5">
          {row1.map((img, i) => (
            <div key={i} className="relative rounded-[12px] lg:rounded-[20px] overflow-hidden aspect-[3/4] sm:aspect-[4/3] group">
              <img src={img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover will-change-transform group-hover:scale-105 transition-transform duration-700" />
              {i === 1 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/20 backdrop-blur-[2px] p-4 text-center">
                  <p className="font-['Marcellus:Regular',sans-serif] text-[#074240] text-[10px] sm:text-[12px] lg:text-[18px] tracking-[1px] uppercase mb-2">Photo gallery</p>
                  <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[16px] sm:text-[22px] lg:text-[46px] leading-[1.1] tracking-[-0.5px] lg:tracking-[-2px]">Retreat Life</p>
                  <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[16px] sm:text-[22px] lg:text-[46px] leading-[1.1] tracking-[-0.5px] lg:tracking-[-2px]">in Photos</p>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:gap-5">
          {row2.map((img, i) => (
            <div key={i} className="relative rounded-[12px] lg:rounded-[20px] overflow-hidden aspect-[3/4] sm:aspect-[4/3] group">
              <img src={img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover will-change-transform group-hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── WELLNESS ─────────────────────────────────────────────────────────────────

function WellnessSection() {
  const ref = useFadeIn();
  const [expanded, setExpanded] = useState<string>("tension");
  const conditions = [
    { id: "tension", label: "Tension & Stress Release", desc: "Let go of daily pressure through a blend of therapeutic yoga, breathwork, and energy balancing practices. Our approach helps dissolve built-up tension in both body and mind." },
    { id: "emotional", label: "Emotional Fatigue & Burnout" },
    { id: "chronic", label: "Chronic Pain & Discomfort" },
    { id: "sleep", label: "Sleep & Nervous System Support" },
    { id: "digestive", label: "Digestive & Gut Health Support" },
  ];
  return (
    <section ref={ref} className={`py-12 sm:py-16 lg:py-[120px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col gap-8 lg:gap-[60px]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col gap-4 lg:gap-[30px]">
            <SectionBadge text="How We Support Your Healing" />
            <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[24px] sm:text-[36px] lg:text-[60px] leading-[1.1] tracking-[-0.5px] lg:tracking-[-2px]">
              Supporting Your Journey<br />
              <span className="font-['Playfair_Display:Italic',sans-serif] text-[#074240]">Back to Balance.</span>
            </h2>
          </div>
          <img src={imgVector1} alt="" loading="lazy" className="w-[60px] h-[60px] lg:w-[120px] lg:h-[120px] shrink-0 self-start sm:self-center" />
        </div>
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-[120px]">
          <div className="flex flex-col gap-3 lg:gap-[15px] w-full lg:w-[600px] lg:shrink-0">
            {conditions.map((c) => (
              <div key={c.id}>
                {c.id === expanded ? (
                  <div className="bg-[#c3dbc5] rounded-[10px] px-5 lg:px-[30px] py-5 lg:py-[35px]">
                    <div className="flex items-center justify-between cursor-pointer" onClick={() => setExpanded("")}>
                      <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[16px] sm:text-[20px] lg:text-[32px] tracking-[-0.5px] lg:tracking-[-1px] leading-[1.3]">{c.label}</p>
                      <svg width="14" height="8" viewBox="0 0 18.24 10.62" fill="none" className="shrink-0 rotate-180">
                        <path d={svgPaths.p22282f80} stroke="#151515" strokeLinecap="square" strokeLinejoin="round" strokeWidth="3" />
                      </svg>
                    </div>
                    {c.desc && <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[13px] lg:text-[18px] leading-[1.7] mt-4">{c.desc}</p>}
                  </div>
                ) : (
                  <div className="bg-white rounded-[10px] px-5 lg:px-[30px] py-4 lg:py-[35px] flex items-center justify-between cursor-pointer hover:bg-[#f0f7f0] transition-colors" onClick={() => setExpanded(c.id)}>
                    <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[16px] sm:text-[20px] lg:text-[32px] tracking-[-0.5px] lg:tracking-[-1px] leading-[1.3]">{c.label}</p>
                    <svg width="14" height="8" viewBox="0 0 18.24 10.62" fill="none" className="shrink-0">
                      <path d={svgPaths.p22282f80} stroke="#074240" strokeLinecap="square" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="w-full lg:flex-1">
            <div className="w-full h-[300px] sm:h-[420px] lg:h-[709px] overflow-hidden rounded-t-[16px] lg:rounded-t-[20px] rounded-b-[120px] sm:rounded-b-[200px] lg:rounded-b-[300px]">
              <img src={imgHome3} alt="Wellness" loading="lazy" className="w-full h-full object-cover object-center will-change-transform hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── BOOKING FORM ─────────────────────────────────────────────────────────────

function BookingSection() {
  const ref = useFadeIn();
  return (
    <section ref={ref} className={`py-12 sm:py-16 lg:py-[120px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-stretch gap-8 lg:gap-[120px]">
        <div className="hidden md:block w-full lg:w-[560px] lg:shrink-0">
          <div className="w-full h-[360px] lg:h-[709px] overflow-hidden rounded-b-[16px] lg:rounded-b-[20px] rounded-t-[120px] sm:rounded-t-[200px] lg:rounded-t-[300px]">
            <img src={imgHome4} alt="Booking" loading="lazy" className="w-full h-full object-cover object-center scale-x-[-1] will-change-transform hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
        <div className="flex-1 flex flex-col justify-center gap-8 lg:gap-[60px]">
          <div className="flex flex-col gap-4 lg:gap-[30px]">
            <SectionBadge text="Book your spot" />
            <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[26px] sm:text-[38px] lg:text-[60px] leading-[1.1] tracking-[-0.5px] lg:tracking-[-2px]">
              Reserve Your Place{" "}
              <span className="font-['Playfair_Display:Italic',sans-serif] text-[#074240]">on the Retreat</span>
            </h2>
          </div>
          <form className="flex flex-col gap-3 lg:gap-[15px]" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" className="w-full bg-white rounded-[30px] px-5 lg:px-[25px] py-3 lg:py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5]" />
            <div className="flex gap-3 lg:gap-[15px]">
              <input type="tel" placeholder="Your Phone" className="flex-1 bg-white rounded-[30px] px-5 lg:px-[25px] py-3 lg:py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5]" />
              <input type="email" placeholder="Your Email" className="flex-1 bg-white rounded-[30px] px-5 lg:px-[25px] py-3 lg:py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5]" />
            </div>
            <select className="w-full bg-white rounded-[30px] px-5 lg:px-[25px] py-3 lg:py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none appearance-none focus:ring-2 focus:ring-[#c3dbc5] cursor-pointer">
              <option value="">Choose a Retreat</option>
              <option>Roots of Stillness – Tuscany</option>
              <option>Sacred Flow – Bali</option>
              <option>Awaken in the Wild – Costa Rica</option>
              <option>Winter of Presence – Finland</option>
              <option>The Inner Horizon – Sedona</option>
            </select>
            <input type="date" className="w-full bg-white rounded-[30px] px-5 lg:px-[25px] py-3 lg:py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5]" />
            <button type="submit" className="w-full bg-[#c3dbc5] rounded-[30px] py-3 lg:py-[18px] font-['Lato:Medium',sans-serif] text-[#151515] text-[14px] lg:text-[16px] text-center cursor-pointer hover:bg-[#a8d0ac] transition-colors mt-1">
              Book Your Spot
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────

export default function YogaLandingPage() {
  return (
    <div className="bg-[#f8f3ed] overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <WelcomeSection />
        <NextRetreatSection />
        <WhatsIncludedSection />
        <AboutSection />
        <StatsSection />
        <UpcomingRetreatsSection />
        <InstructorsSection />
        <CountdownSection />
        <TestimonialsSection />
        <GallerySection />
        <WellnessSection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}