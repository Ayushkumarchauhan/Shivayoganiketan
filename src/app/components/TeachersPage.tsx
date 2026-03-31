import { useEffect, useRef } from "react";
import { Navbar, Footer } from "./ZenShared";
import { Link } from "react-router";
import svgPaths from "../../imports/svg-fmjhwjhc9q";
import sharedPaths from "../../imports/svg-qtx3rc5tzi";
import { imgImage, imgImage2, imgImage4 } from "../../imports/svg-ewnsb";
import imgHeroBg    from "@/assets/35e46892457e99c63e18e383f342a45b912e12f7.png";
import imgHeroPhoto from "@/assets/2b3494365133e4f9f25cac9750b3503be1e30faf.png";
import imgTeacher1  from "@/assets/ecf732f9733c4705c842eceb2fcc4ad66340c396.png";
import imgTeacher2  from "@/assets/26916fe5af187f8122dde82f7d868a8ac2ddc326.png";
import imgTeacher3  from "@/assets/d30f2107be2c93764bb796ab9eb19b430b7e4782.png";
import imgTeacher4  from "@/assets/a62842b31a439c49b09f9a873811e11b15b6665a.png";
import imgTeacher5  from "@/assets/31eb5c5a26fd2accc8eb324d29a9e0edf2ff8ef9.png";
import imgTeacher6  from "@/assets/34981a5128e81fb6a6e41b209878ec5d9307f0a3.png";
import imgApptPhoto from "@/assets/c15541e4c8dda55da9f2b8872a758c446473bf58.png";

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

// ─── SOCIAL PILL ──────────────────────────────────────────────────────────────

function SocialPill({ type }: { type: "fb" | "tw" | "li" }) {
  return (
    <div className="w-[42px] h-[42px] bg-[#FAE1FB] rounded-full flex items-center justify-center shrink-0 hover:bg-[#e8c5e9] transition-colors cursor-pointer">
      {type === "fb" && (
        <svg width="10" height="16" viewBox="0 0 46 46" fill="none">
          <path d={svgPaths.p3305a000} fill="#151515" />
        </svg>
      )}
      {type === "tw" && (
        <svg width="14" height="12" viewBox="0 0 46 46" fill="none">
          <path d={svgPaths.p3e749d00} fill="#151515" />
        </svg>
      )}
      {type === "li" && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d={svgPaths.p123d7000} fill="#151515" />
          <path d={svgPaths.p2f420800} fill="#151515" />
          <path d={svgPaths.p1081a4f8} fill="#151515" />
        </svg>
      )}
    </div>
  );
}

// ─── TEACHER CARD ─────────────────────────────────────────────────────────────

interface TeacherCardProps {
  name: string;
  title: string;
  photo: string;
  maskSvg: string;
  slug: string;
}

function TeacherCard({ name, title, photo, maskSvg, slug }: TeacherCardProps) {
  return (
    <div className="bg-white flex flex-col gap-6 sm:gap-7 items-start overflow-hidden p-5 sm:p-7 lg:p-[30px] rounded-[20px] w-full hover:shadow-lg transition-shadow duration-300">
      <div>
        <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[22px] sm:text-[26px] lg:text-[32px] tracking-[-0.5px] lg:tracking-[-1px] leading-[1.3]">
          {name}
        </p>
        <p className="font-['Lato:Regular',sans-serif] text-[#074240] text-[14px] lg:text-[16px] leading-[24px]">
          {title}
        </p>
      </div>

      <div
        className="w-full aspect-square relative overflow-hidden rounded-[12px]"
        style={{
          maskImage: `url("${maskSvg}")`,
          WebkitMaskImage: `url("${maskSvg}")`,
          maskSize: "cover",
          WebkitMaskSize: "cover",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      >
        <img
          src={photo}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover object-top will-change-transform hover:scale-105 transition-transform duration-700"
        />
      </div>

      <div className="flex items-center justify-between w-full gap-3 flex-wrap">
        <div className="flex items-center gap-[7px]">
          <SocialPill type="fb" />
          <SocialPill type="tw" />
          <SocialPill type="li" />
        </div>
        <Link
          to={`/teachers/${slug}`}
          className="flex items-center gap-2 px-5 lg:px-7 py-3 lg:py-4 rounded-full border border-[#151515] hover:bg-[#151515] hover:text-white transition-colors group shrink-0"
        >
          <span className="font-['Lato:Medium',sans-serif] text-[#1e1b1b] group-hover:text-white text-[13px] lg:text-[16px] whitespace-nowrap">
            Open Profile
          </span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0">
            <path d={svgPaths.p29f60cc0} fill="currentColor" className="text-[#151515] group-hover:text-white" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

// ─── APPOINTMENT SECTION ──────────────────────────────────────────────────────

function AppointmentSection() {
  const ref = useFadeIn();
  return (
    <section ref={ref} className={`py-12 sm:py-16 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-10 lg:gap-[100px] items-center">
        <div className="w-full lg:flex-1 h-[320px] sm:h-[400px] lg:h-[520px] rounded-[20px_200px_200px_20px] overflow-hidden shrink-0">
          <img
            src={imgApptPhoto}
            alt="Appointment"
            loading="lazy"
            className="w-full h-full object-cover will-change-transform hover:scale-105 transition-transform duration-700"
          />
        </div>

        <div className="w-full lg:flex-1 flex flex-col gap-6 lg:gap-8">
          <div>
            <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[32px] sm:text-[40px] lg:text-[52px] tracking-[-1px] lg:tracking-[-2px] leading-[1.15]">
              Sign up for{" "}
              <span className="font-['Playfair_Display:Italic',sans-serif] italic">Appointment</span>
            </p>
            <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] leading-[1.7] mt-3">
              The ultimate dental health experience for your whole family in Portland, Oregon.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-[#f0ebe5] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none placeholder:text-[#8b8a82] focus:ring-2 focus:ring-[#c3dbc5] transition-all"
            />
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="tel"
                placeholder="Your Phone"
                className="flex-1 bg-[#f0ebe5] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none placeholder:text-[#8b8a82] focus:ring-2 focus:ring-[#c3dbc5] transition-all"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="flex-1 bg-[#f0ebe5] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none placeholder:text-[#8b8a82] focus:ring-2 focus:ring-[#c3dbc5] transition-all"
              />
            </div>
            <div className="relative">
              <select className="w-full bg-[#f0ebe5] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#8b8a82] text-[14px] lg:text-[16px] outline-none appearance-none focus:ring-2 focus:ring-[#c3dbc5] transition-all cursor-pointer">
                <option value="">Choose a Retreat</option>
                <option>Sacred Flow</option>
                <option>The Inner Horizon</option>
                <option>Winter of Presence</option>
              </select>
              <svg className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" width="12" height="7" viewBox="0 0 12 7" fill="none">
                <path d="M11 1L6 6L1 1" stroke="#8b8a82" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="date"
                className="flex-1 bg-[#f0ebe5] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5] transition-all"
              />
              <input
                type="time"
                className="flex-1 bg-[#f0ebe5] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5] transition-all"
              />
            </div>
            <button className="w-full bg-[#c3dbc5] rounded-full py-4 font-['Lato:Medium',sans-serif] text-[#151515] text-[14px] lg:text-[16px] hover:bg-[#a8d0ac] transition-colors mt-1">
              Book an Appointment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TEACHER DATA ─────────────────────────────────────────────────────────────

const TEACHERS = [
  { name: "Angela Carbone", title: "Yoga Teacher & Therapist", photo: imgTeacher1, mask: imgImage,  slug: "angela-carbone" },
  { name: "Meghan Conner",  title: "Yoga Teacher & Therapist", photo: imgTeacher2, mask: imgImage2, slug: "meghan-conner"  },
  { name: "Sofia Renner",   title: "Yoga Teacher & Therapist", photo: imgTeacher3, mask: imgImage4, slug: "sofia-renner"   },
  { name: "Lena Hart",      title: "Yoga Teacher & Therapist", photo: imgTeacher4, mask: imgImage,  slug: "lena-hart"      },
  { name: "Maya Tran",      title: "Yoga Teacher & Therapist", photo: imgTeacher5, mask: imgImage2, slug: "maya-tran"      },
  { name: "Priya Sharma",   title: "Yoga Teacher & Therapist", photo: imgTeacher6, mask: imgImage4, slug: "priya-sharma"   },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function TeachersPage() {
  const gridRef = useFadeIn();

  return (
    <div className="min-h-screen bg-[#f8f3ed]">
      <Navbar />

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 pb-0">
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
                Our Teachers
              </h1>
              <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[14px] lg:text-[18px] leading-[1.7] max-w-[380px]">
                World-class rehabilitation solutions and individualized recovery plans, from acute care to ongoing outpatient treatment and beyond.
              </p>
            </div>
          </div>
          <div className="hidden md:block flex-1 relative">
            <img
              src={imgHeroPhoto}
              alt="Yoga teachers"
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

      {/* Teacher grid */}
      <section ref={gridRef} className={`py-12 sm:py-16 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-[30px]">
            {TEACHERS.map((teacher, i) => (
              <TeacherCard
                key={i}
                name={teacher.name}
                title={teacher.title}
                photo={teacher.photo}
                maskSvg={teacher.mask}
                slug={teacher.slug}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Appointment */}
      <AppointmentSection />

      <Footer />
    </div>
  );
}