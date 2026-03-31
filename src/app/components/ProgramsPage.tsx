import { useEffect, useRef } from "react";
import { Navbar, Footer } from "./ZenShared";
import { Link } from "react-router";
import svgPaths from "../../imports/svg-cgj6lsvvva";
import imgHeroBg from "@/assets/35e46892457e99c63e18e383f342a45b912e12f7.png";
import imgHeroPhoto from "@/assets/a5ce45d8350361555ccad000464637ece6f52125.png";
import imgP2044 from "@/assets/8f3fc0c7a540306eb4da142d34ba86f2cb55b27d.png";
import imgP2045 from "@/assets/0b18606eae7233d296777bd1ad641bfc154ac597.png";
import imgP2046 from "@/assets/f365db4e23957fbc15c160c89d300bc0efba00b1.png";
import imgP2047 from "@/assets/724e294e520fb1950acfb7d2bb3850999c149a40.png";
import imgP2048 from "@/assets/9546d7e2b731983b0bec4ab2681253ab5aa318f4.png";
import imgDiscountPhoto from "@/assets/196220bca9779858902bb7800367fadd34ee17c2.png";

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

// ─── ICONS ────────────────────────────────────────────────────────────────────

function YogaIcon() {
  return (
    <div className="w-[55px] h-[55px] shrink-0">
      <svg width="55" height="55" viewBox="0 0 60 56" fill="none">
        <path d={svgPaths.p2ed94080} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.97" />
        <path d={svgPaths.p7ef7b00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.97" />
      </svg>
    </div>
  );
}

function BowlIcon() {
  return (
    <div className="w-[60px] h-[56px] shrink-0">
      <svg width="61" height="58" viewBox="0 0 61.5 57.7" fill="none">
        <path d={svgPaths.p2abc2580} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p28d35f00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p29cbeb00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.pb4a3a80} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function MeditationIcon() {
  return (
    <div className="w-[60px] h-[60px] shrink-0">
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
        <path d={svgPaths.p26185900} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p1443ce00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p254260} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p3b1ea480} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p2c8e0a00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p3659dc00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p24f00cf0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p6c07180} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p314a1b40} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p2fb4e5c0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p6d6700} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        <path d={svgPaths.p14d22280} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function NatureIcon() {
  return (
    <div className="w-[60px] h-[58px] shrink-0">
      <svg width="60" height="58" viewBox="0 0 60 60" fill="none">
        <path d={svgPaths.p35171480} clipRule="evenodd" fill="white" fillRule="evenodd" />
        <path d={svgPaths.peaca980} clipRule="evenodd" fill="white" fillRule="evenodd" />
        <path d={svgPaths.p2090e480} clipRule="evenodd" fill="white" fillRule="evenodd" />
      </svg>
    </div>
  );
}

// ─── PHOTO PROGRAM CARD ───────────────────────────────────────────────────────

interface PhotoCardProps {
  title: string;
  image: string;
  icon: React.ReactNode;
  description: string;
  slug: string;
}

function PhotoProgramCard({ title, image, icon, description, slug }: PhotoCardProps) {
  return (
    <div className="group flex-1 min-w-0 h-[300px] sm:h-[420px] lg:h-[550px] relative rounded-[20px] overflow-hidden cursor-pointer">
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover rounded-[20px] will-change-transform transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 rounded-[20px]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0) 52%, rgba(0,0,0,0.5) 100%), linear-gradient(90deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.1) 100%)",
        }}
      />
      <img
        src={imgHeroBg}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-10 rounded-[20px]"
      />
      {/* Default state */}
      <div className="relative z-10 flex flex-col items-start justify-between w-full h-full p-5 sm:p-[30px] transition-opacity duration-300 group-hover:opacity-0">
        <div>{icon}</div>
        <p className="font-['Marcellus:Regular',sans-serif] text-[#fcff91] text-[20px] sm:text-[26px] lg:text-[32px] tracking-[-1px] leading-[1.3]">
          {title}
        </p>
      </div>
      {/* Hover panel */}
      <div className="absolute inset-0 z-20 bg-[#c3dbc5] rounded-[20px] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out overflow-hidden">
        <img
          src={imgHeroBg}
          alt=""
          loading="lazy"
          className="absolute w-[200%] h-[140%] top-[-14%] left-[-36%] max-w-none object-cover opacity-100"
        />
        <div className="relative z-10 flex flex-col items-start justify-between w-full h-full p-5 sm:p-[30px]">
          <div className="flex flex-col gap-5 lg:gap-[30px]">
            <div className="opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-150">
              {icon}
            </div>
            <div className="flex flex-col gap-4 lg:gap-6">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[22px] sm:text-[26px] lg:text-[32px] tracking-[-1px] leading-[1.3] opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-[175ms]">
                {title}
              </p>
              <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[13px] lg:text-[16px] leading-[1.7] opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-200">
                {description}
              </p>
            </div>
          </div>
          <Link
            to={`/programs/${slug}`}
            className="flex items-center gap-2 px-5 lg:px-7 py-3 lg:py-4 rounded-full border border-[#151515] hover:bg-[#151515] hover:text-white transition-colors [&>span]:text-[#1e1b1b] [&:hover>span]:text-white opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-[225ms]"
          >
            <span className="font-['Lato:Medium',sans-serif] text-[13px] lg:text-[16px] whitespace-nowrap">
              View Details
            </span>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0">
              <path d={svgPaths.p29f60cc0} fill="currentColor" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── FLIPPED PROGRAM CARD ─────────────────────────────────────────────────────

interface FlippedCardProps {
  title: string;
  description: string;
  slug: string;
}

function FlippedProgramCard({ title, description, slug }: FlippedCardProps) {
  return (
    <div className="flex-1 min-w-0 h-[300px] sm:h-[420px] lg:h-[550px] relative rounded-[20px] overflow-hidden shadow-[0px_5px_30px_0px_rgba(0,0,0,0.2)]">
      <div className="absolute inset-0 bg-[#c3dbc5] rounded-[20px]" />
      <div className="absolute inset-0 overflow-hidden rounded-[20px]">
        <img
          src={imgHeroBg}
          alt=""
          loading="lazy"
          className="absolute w-[200%] h-[140%] top-[-14%] left-[-36%] max-w-none object-cover"
        />
      </div>
      <div className="group relative z-10 flex flex-col items-start justify-between w-full h-full p-5 sm:p-[30px] cursor-pointer">
        <div className="flex flex-col gap-5 lg:gap-[30px]">
          <MeditationIcon />
          <div className="flex flex-col gap-4 lg:gap-6">
            <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[22px] sm:text-[26px] lg:text-[32px] tracking-[-1px] leading-[1.3]">
              {title}
            </p>
            <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[13px] lg:text-[16px] leading-[1.7] transition-all duration-500 ease-out opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0">
              {description}
            </p>
          </div>
        </div>
        <Link
          to={`/programs/${slug}`}
          className="flex items-center gap-2 px-5 lg:px-7 py-3 lg:py-4 rounded-full border border-[#151515] hover:bg-[#151515] hover:text-white transition-all duration-500 ease-out delay-75 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 [&>span]:text-[#1e1b1b] [&:hover>span]:text-white"
        >
          <span className="font-['Lato:Medium',sans-serif] text-[13px] lg:text-[16px] whitespace-nowrap">
            View Details
          </span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0">
            <path d={svgPaths.p29f60cc0} fill="currentColor" className="text-[#151515]" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

// ─── DISCOUNT SECTION ─────────────────────────────────────────────────────────

function DiscountSection() {
  const ref = useFadeIn();
  return (
    <section ref={ref} className={`py-12 sm:py-16 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-[100px]">
        <div className="w-full lg:flex-1 h-[300px] sm:h-[400px] lg:h-[480px] rounded-[200px_20px_200px_20px] overflow-hidden shrink-0 relative">
          <img
            src={imgDiscountPhoto}
            alt="Discount offer"
            loading="lazy"
            className="w-full h-full object-cover will-change-transform hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 mix-blend-lighten opacity-10 overflow-hidden">
            <img
              src={imgHeroBg}
              alt=""
              loading="lazy"
              className="absolute w-[200%] h-full top-0 left-[-50%] max-w-none object-cover"
            />
          </div>
        </div>
        <div className="w-full lg:flex-1 flex flex-col gap-8 lg:gap-10">
          <div className="flex flex-col gap-4 lg:gap-[30px]">
            <p className="font-['Lato:SemiBold',sans-serif] text-[#fae1fb] text-[11px] sm:text-[12px] tracking-[1px] uppercase">
              Free Consultation
            </p>
            <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[32px] sm:text-[42px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] leading-[1.1]">
              Get a special 50% discount and unleash your health.
            </p>
            <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7]">
              Dr. Simmons and her team of Oral Surgeons and Periodontists are committed to providing you with the highest quality of implants and crowns.
            </p>
          </div>
          <button className="self-start bg-[#c3dbc5] rounded-full px-6 lg:px-8 py-3 lg:py-[18px] font-['Lato:Medium',sans-serif] text-[#151515] text-[14px] lg:text-[16px] hover:bg-[#a8d0ac] transition-colors">
            Find Out More
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function ProgramsPage() {
  const heroRef = useFadeIn();
  const gridRef = useFadeIn();

  return (
    <div className="min-h-screen bg-[#f8f3ed]">
      <Navbar />

      {/* Hero */}
      <section ref={heroRef} className={`px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 pb-0 ${fadeClass}`}>
        <div className="relative w-full min-h-[320px] sm:min-h-[420px] lg:min-h-[520px] rounded-[20px] overflow-hidden flex">
          <div className="absolute inset-0 overflow-hidden rounded-[20px]">
            <img
              src={imgHeroBg}
              alt=""
              loading="eager"
              className="absolute w-[200%] h-[140%] top-[-14%] left-[-36%] max-w-none object-cover"
            />
          </div>
          <div className="relative z-10 flex-1 flex items-center px-6 sm:px-10 lg:px-[80px] xl:px-[120px] py-12 lg:py-0">
            <div className="flex flex-col gap-4 lg:gap-[30px] max-w-[500px]">
              <h1 className="font-['Marcellus:Regular',sans-serif] text-[#074240] text-[42px] sm:text-[60px] lg:text-[80px] xl:text-[90px] tracking-[-2px] lg:tracking-[-4px] leading-[1]">
                Our Programs
              </h1>
              <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[18px] leading-[1.7] max-w-[380px]">
                World-class rehabilitation solutions and individualized recovery plans, from acute care to ongoing outpatient treatment and beyond.
              </p>
            </div>
          </div>
          <div className="hidden md:block flex-1 relative">
            <img
              src={imgHeroPhoto}
              alt="Our Programs"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 mix-blend-lighten opacity-10">
              <img
                src={imgHeroBg}
                alt=""
                loading="eager"
                className="absolute w-[200%] h-full top-0 left-[-50%] max-w-none object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programs grid */}
      <section ref={gridRef} className={`py-12 sm:py-16 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto flex flex-col gap-5 lg:gap-[30px]">
          {/* Row 1 */}
          <div className="flex flex-col sm:flex-row gap-5 lg:gap-[30px]">
            <PhotoProgramCard
              title="Morning Ritual Flow"
              image={imgP2044}
              icon={<YogaIcon />}
              description="Begin each day with intentional movement, breath, and mindfulness to cultivate presence and lasting inner peace."
              slug="morning-ritual-flow"
            />
            <PhotoProgramCard
              title="Deep Rest Yin Yoga"
              image={imgP2045}
              icon={<BowlIcon />}
              description="Restore your body and mind through long-held postures that release deep tissue tension and invite profound stillness."
              slug="deep-rest-yin-yoga"
            />
            <FlippedProgramCard
              title="Inner Fire Breathwork"
              description="Activate your inner energy through guided breathwork sessions that clear emotional blocks, reduce stress, and restore vitality."
              slug="inner-fire-breathwork"
            />
          </div>
          {/* Row 2 */}
          <div className="flex flex-col sm:flex-row gap-5 lg:gap-[30px]">
            <PhotoProgramCard
              title="Full Moon Ceremony"
              image={imgP2046}
              icon={<MeditationIcon />}
              description="Gather under the full moon for sacred rituals of release, intention-setting, and collective healing energy."
              slug="full-moon-ceremony"
            />
            <PhotoProgramCard
              title="Healing Sound & Energy"
              image={imgP2047}
              icon={<YogaIcon />}
              description="Immerse in healing frequencies through crystal bowls and sound baths that harmonize body, mind, and spirit."
              slug="healing-sound-energy"
            />
            <PhotoProgramCard
              title="Mindful Nature Walks"
              image={imgP2048}
              icon={<NatureIcon />}
              description="Reconnect with the natural world through guided walks that awaken your senses and deeply ground your being."
              slug="mindful-nature-walks"
            />
          </div>
        </div>
      </section>

      {/* Discount CTA */}
      <DiscountSection />

      <Footer />
    </div>
  );
}