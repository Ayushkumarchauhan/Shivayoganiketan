import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { Navbar, Footer, StarRating, LeafIcon } from "./ZenShared";
import svgPaths from "../../imports/svg-1w945ax3ss";
import { imgImage, imgImage2, imgImage4 } from "../../imports/svg-1xkxq";
import imgFrame    from "@/assets/35e46892457e99c63e18e383f342a45b912e12f7.png";
import imgHeroLeft from "@/assets/e593e63714c0357635fdefe4d6e7140dbb307f59.png";
import imgAbout    from "@/assets/5bb5cfa9ed56e4c5febe76cd81e7f97093315b0e.png";
import imgStory1   from "@/assets/2cf134a8906747ed4bac7652cdf1cc547efa38a1.png";
import imgStory2   from "@/assets/03e88f27206e6f69f99b8d3686874c4a2932492c.png";
import imgStory3   from "@/assets/e530a62cf96386339d4167c8c074406aef07d43b.png";
import imgTeacher1 from "@/assets/ecf732f9733c4705c842eceb2fcc4ad66340c396.png";
import imgTeacher2 from "@/assets/26916fe5af187f8122dde82f7d868a8ac2ddc326.png";
import imgTeacher3 from "@/assets/d30f2107be2c93764bb796ab9eb19b430b7e4782.png";
import imgRetreat1 from "@/assets/a24954574820dcbc43a9603f27576a448cf9090e.png";
import imgRetreat2 from "@/assets/9a4d4b09f152b08b42b16f7a0cd461a5d8c76672.png";
import imgRetreat3 from "@/assets/83fcf079f8e0ea22da37d50cd0ca91a1f7373663.png";
import imgRetreat4 from "@/assets/a32adc7199562f9582987609d390753c06a25c8e.png";
import imgRetreat5 from "@/assets/3b94e82cf065436918cd36fc21aa65510f1f6882.png";
import imgQuote1   from "@/assets/003b7ad5774b2beb35ba003783d16afe0b64b5da.png";
import imgQuote2   from "@/assets/20245e624263391acd8c8bdead7b05df4aca166a.png";
import imgQuote3   from "@/assets/a14b73df9cf10ca2706fe619af00fbca01e70fa4.png";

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

// ─── SHARED ICONS ─────────────────────────────────────────────────────────────

function ZenIcon({ color = "#C3DBC5" }: { color?: string }) {
  return (
    <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
      <path clipRule="evenodd" d={svgPaths.p5631b00} fill={color} fillRule="evenodd" />
    </svg>
  );
}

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

// ─── TEAM CARD ────────────────────────────────────────────────────────────────

function TeamCard({ name, title, photo, mask, slug }: { name: string; title: string; photo: string; mask: string; slug: string }) {
  return (
    <div className="bg-white flex flex-col gap-6 lg:gap-[30px] items-start overflow-hidden p-5 sm:p-6 lg:p-[30px] rounded-[20px] w-full hover:shadow-lg transition-shadow duration-300">
      <div>
        <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[22px] lg:text-[32px] tracking-[-0.5px] lg:tracking-[-1px] leading-[1.35]">{name}</p>
        <p className="font-['Lato:Regular',sans-serif] text-[#074240] text-[14px] lg:text-[16px] leading-[24px]">{title}</p>
      </div>
      <div
        className="w-full aspect-square relative overflow-hidden rounded-[12px]"
        style={{
          maskImage: `url("${mask}")`,
          WebkitMaskImage: `url("${mask}")`,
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
          <SocialPill type="fb" /><SocialPill type="tw" /><SocialPill type="li" />
        </div>
        <Link
          to={`/teachers/${slug}`}
          className="flex items-center gap-2 px-5 lg:px-[30px] py-3 lg:py-4 rounded-full border border-[#151515] hover:bg-[#151515] hover:text-white transition-colors group shrink-0"
        >
          <span className="font-['Lato:Medium',sans-serif] text-[#1e1b1b] group-hover:text-white text-[13px] lg:text-[16px] whitespace-nowrap">Open Profile</span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d={svgPaths.p29f60cc0} fill="currentColor" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

// ─── RETREAT CARD ─────────────────────────────────────────────────────────────

function RetreatCard({ image, title, date, location, type }: { image: string; title: string; date: string; location: string; type: string }) {
  return (
    <div className="flex-none w-[280px] sm:w-[340px] lg:w-[434px] h-[400px] sm:h-[500px] lg:h-[600px] relative rounded-[20px] overflow-hidden group cursor-pointer" style={{ scrollSnapAlign: "start" }}>
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover rounded-[20px] will-change-transform group-hover:scale-105 transition-transform duration-700"
      />
      <div
        className="absolute inset-0 rounded-[20px]"
        style={{ backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0.3) 10%, rgba(0,0,0,0) 37%, rgba(0,0,0,0) 67%, rgba(0,0,0,0.3) 89%)" }}
      />
      <div className="relative z-10 flex flex-col items-start justify-between w-full h-full p-5 lg:p-[30px]">
        <div className="flex items-center gap-[7px]">
          <ZenIcon color="#FCFF91" />
          <p className="font-['Marcellus:Regular',sans-serif] text-[#fcff91] text-[22px] lg:text-[32px] tracking-[-1px] leading-[1.3]">{title}</p>
        </div>
        <div className="flex flex-col gap-[7px] items-end w-full">
          {[date, location, type].map((tag) => (
            <div key={tag} className="backdrop-blur-[2px] bg-[rgba(255,255,255,0.2)] flex items-center justify-center py-[5px] px-[15px] rounded-full border border-[#fcff91]">
              <p className="font-['Lato:SemiBold',sans-serif] text-[#fcff91] text-[11px] lg:text-[12px] tracking-[1px] uppercase">{tag}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── TESTIMONIAL CARD ─────────────────────────────────────────────────────────

function TestimonialCard({ quote, author, avatar }: { quote: string; author: string; avatar: string }) {
  return (
    <div className="bg-white flex-1 min-w-0 rounded-[20px] flex flex-col items-center gap-8 lg:gap-10 p-6 sm:p-8 lg:p-[40px]">
      <StarRating />
      <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[14px] sm:text-[16px] lg:text-[18px] leading-[1.7] text-center">{quote}</p>
      <div className="flex flex-col items-center gap-3">
        <div className="relative size-[100px]">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" fill="none">
            <path clipRule="evenodd" d={svgPaths.p29f5fb40} fill="white" fillRule="evenodd" />
          </svg>
          <img
            src={avatar}
            alt={author}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover rounded-full"
          />
        </div>
        <p className="font-['Marcellus:Regular',sans-serif] text-[#074240] text-[14px] lg:text-[16px] leading-[24px] text-center">{author}</p>
      </div>
    </div>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const aboutRef      = useFadeIn();
  const storyRef      = useFadeIn();
  const teamRef       = useFadeIn();
  const specialtyRef  = useFadeIn();
  const testimonialsRef = useFadeIn();
  const ctaRef        = useFadeIn();

  return (
    <div className="min-h-screen bg-[#f8f3ed]">
      <Navbar />

      {/* 1. Hero */}
      <section className="px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6">
        <div className="relative w-full min-h-[360px] sm:min-h-[500px] lg:min-h-[660px] rounded-[20px] overflow-hidden flex">
          <div className="flex-1 relative flex items-center">
            <div className="absolute inset-0 bg-[#fae1fb]" />
            <img
              src={imgFrame}
              alt=""
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none"
            />
            <div className="relative z-10 flex flex-col gap-6 lg:gap-10 px-6 sm:px-10 lg:px-[80px] xl:px-[120px] py-12 lg:py-0 max-w-[540px]">
              <div className="flex items-center gap-2">
                <LeafIcon color="#074240" />
                <span className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[13px] sm:text-[16px] lg:text-[18px] tracking-[1px] uppercase">About Us</span>
              </div>
              <div className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[36px] sm:text-[54px] lg:text-[72px] xl:text-[90px] tracking-[-2px] lg:tracking-[-4px] leading-[1.05]">
                Why We are the{" "}
                <span className="font-['Playfair_Display:Italic',sans-serif] italic text-[#074240]">Best Clinic</span>?
              </div>
              <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7] max-w-[400px]">
                World-class rehabilitation solutions and individualized recovery plans, from acute care to ongoing outpatient treatment and beyond.
              </p>
            </div>
          </div>
          <div className="hidden md:block flex-1 relative">
            <img
              src={imgHeroLeft}
              alt="Yoga hero"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <img
              src={imgFrame}
              alt=""
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover mix-blend-hard-light opacity-10 pointer-events-none"
            />
          </div>
        </div>
      </section>

      {/* 2. About Us */}
      <section ref={aboutRef} className={`py-12 sm:py-16 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-10 lg:gap-[100px] items-center">
          <div className="w-full lg:flex-none lg:w-[520px] xl:w-[600px] h-[360px] sm:h-[460px] lg:h-[580px] relative overflow-hidden rounded-tl-[300px] rounded-tr-[20px] rounded-bl-[20px] rounded-br-[20px] shrink-0">
            <img
              src={imgAbout}
              alt="About Us"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover will-change-transform hover:scale-105 transition-transform duration-700"
            />
            <img
              src={imgFrame}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover mix-blend-hard-light opacity-15 pointer-events-none"
            />
          </div>
          <div className="flex flex-col gap-5 lg:gap-[30px]">
            <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[36px] sm:text-[48px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] leading-[1.1]">About Us</h2>
            <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7]">
              Community is everything at Zen Retreat. It's who we are and how things get done. Everyone here is motivated by a deep commitment to making sure each person and family feels welcome and included. When everyone feels like they belong, we are stronger and smarter together. We're a community driven to make the world a better place—starting in our practice, our breath, and our stillness.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Our Story */}
      <section ref={storyRef} className={`py-0 pb-12 sm:pb-16 lg:pb-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-5 lg:gap-[20px] items-center lg:h-[680px]">
          <div className="flex flex-col gap-10 lg:gap-[80px] justify-end w-full lg:w-[520px] xl:w-[620px] shrink-0 lg:h-full">
            <div className="flex flex-col gap-4 lg:gap-[30px]">
              <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[32px] sm:text-[44px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] leading-[1.1]">Our Story</h2>
              <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7]">
                Our curriculum appeals to student diversity and interest, and is rigorous and challenging. We understand each person comes to us with different talents, learning styles, and identities. And we celebrate that difference because our diversity is our strength.
              </p>
            </div>
            <div className="flex gap-4 lg:gap-[20px] h-[180px] sm:h-[240px] lg:h-[330px]">
              <div className="flex-1 relative rounded-[20px] overflow-hidden group">
                <img src={imgStory2} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover will-change-transform group-hover:scale-105 transition-transform duration-700" />
                <img src={imgFrame} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover mix-blend-hard-light opacity-15 pointer-events-none" />
              </div>
              <div className="flex-1 relative rounded-[20px] overflow-hidden group">
                <img src={imgStory1} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover will-change-transform group-hover:scale-105 transition-transform duration-700" />
                <img src={imgFrame} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover mix-blend-hard-light opacity-15 pointer-events-none" />
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-0 h-[360px] sm:h-[460px] lg:h-full relative rounded-tl-[20px] rounded-tr-[20px] rounded-bl-[20px] rounded-br-[300px] overflow-hidden group">
            <img src={imgStory3} alt="Our story" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top will-change-transform group-hover:scale-105 transition-transform duration-700" />
            <img src={imgFrame} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover mix-blend-hard-light opacity-15 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* 4. Our Professional Team */}
      <section ref={teamRef} className={`py-12 sm:py-16 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10 lg:gap-[70px] items-center">
          <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[32px] sm:text-[44px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] text-center leading-[1.1]">
            Our Professional Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-[30px] w-full">
            <TeamCard name="Angela Carbone" title="Yoga Teacher & Therapist" photo={imgTeacher1} mask={imgImage}  slug="angela-carbone" />
            <TeamCard name="Meghan Conner"  title="Yoga Teacher & Therapist" photo={imgTeacher2} mask={imgImage2} slug="meghan-conner" />
            <TeamCard name="Sofia Renner"   title="Yoga Teacher & Therapist" photo={imgTeacher3} mask={imgImage4} slug="sofia-renner" />
          </div>
          <button className="bg-[#c3dbc5] rounded-full px-6 lg:px-8 py-3 lg:py-[18px] font-['Lato:Medium',sans-serif] text-[#151515] text-[14px] lg:text-[16px] hover:bg-[#a8d0ac] transition-colors">
            Meet the Team
          </button>
        </div>
      </section>

      {/* 5. Areas of Specialty */}
      <section ref={specialtyRef} className={`py-12 sm:py-16 lg:py-[80px] ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 mb-10 lg:mb-[70px] flex flex-col gap-4 lg:gap-[20px] items-center">
          <div className="flex items-center gap-2">
            <LeafIcon color="#C3DBC5" />
            <span className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[13px] lg:text-[18px] tracking-[1px] uppercase">Areas of Specialty</span>
          </div>
          <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] text-center leading-[1.15] max-w-[700px]">
            We can help you with the following conditions:
          </h2>
        </div>
        <div
          ref={carouselRef}
          className="flex gap-4 lg:gap-[40px] overflow-x-auto scroll-smooth px-4 sm:px-6 lg:px-10 pb-4"
          style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
        >
          <RetreatCard image={imgRetreat1} title="Roots of Stillness"  date="September 18–24, 2025" location="Tuscany, Italy"    type="Yoga & Meditation" />
          <RetreatCard image={imgRetreat2} title="Sacred Flow"         date="October 10–17, 2025"  location="Bali, Indonesia"  type="Intuitive Movement" />
          <RetreatCard image={imgRetreat3} title="Awaken in the Wild"  date="January 5–12, 2026"   location="Costa Rica"       type="Meditation & Clean Eating" />
          <RetreatCard image={imgRetreat4} title="Winter of Presence"  date="December 12–16, 2025" location="Lapland, Finland" type="Yin Yoga & Mindfulness" />
          <RetreatCard image={imgRetreat5} title="The Inner Horizon"   date="November 2–7, 2025"   location="Sedona, USA"      type="Spiritual Exploration" />
        </div>
        <div className="flex justify-center gap-3 mt-6 lg:mt-[60px]">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={`rounded-full w-[9px] h-[9px] ${i === 1 ? "bg-[#C3DBC5]" : "bg-white border border-[#ccc]"}`} />
          ))}
        </div>
      </section>

      {/* 6. Testimonials */}
      <section ref={testimonialsRef} className={`py-12 sm:py-16 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10 lg:gap-[70px]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] leading-[1.1]">
              Real People. Real Results
            </h2>
            <button className="self-start sm:self-auto bg-[#c3dbc5] rounded-full px-5 lg:px-7 py-2.5 lg:py-[18px] font-['Lato:Medium',sans-serif] text-[#151515] text-[13px] lg:text-[16px] hover:bg-[#a8d0ac] transition-colors shrink-0">
              More Reviews
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 lg:gap-[40px]">
            <TestimonialCard
              quote={`"I came to this retreat overwhelmed by life. Each practice, each meal, each moment of stillness helped me soften. I found a sense of peace I hadn't felt in years — it truly changed something deep inside."`}
              author="Emily R., Roots of Stillness – Tuscany"
              avatar={imgQuote1}
            />
            <TestimonialCard
              quote={`"Something about the silence, the land, and the guided reflections helped me peel back layers I didn't even know I was holding onto. This retreat helped me see myself clearly, and I carry that with me every day."`}
              author="Alina K., The Inner Horizon – Sedona"
              avatar={imgQuote2}
            />
            <TestimonialCard
              quote={`"I had been living in my head for too long. The quiet mornings, the slow yoga, the nourishing food — they all helped me soften back into my body. I left feeling radiant and real again."`}
              author="Sofia G., Roots of Stillness – Tuscany"
              avatar={imgQuote3}
            />
          </div>
        </div>
      </section>

      {/* 7. Appointment CTA */}
      <section ref={ctaRef} className={`py-12 sm:py-16 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto bg-[#c3dbc5] rounded-[30px] overflow-hidden relative">
          <img
            src={imgFrame}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          />
          <div className="relative z-10 flex flex-col gap-8 lg:gap-[50px] items-center px-6 sm:px-10 lg:px-[80px] py-12 lg:py-[70px]">
            <div className="flex flex-col gap-4 items-center text-center max-w-[680px]">
              <div className="flex items-center gap-2">
                <LeafIcon color="white" />
                <span className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[12px] lg:text-[18px] tracking-[1px] uppercase">Schedule your visit online</span>
              </div>
              <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] leading-[1.1]">
                Take the next step and schedule an appointment today
              </h2>
            </div>
            <div className="flex flex-col gap-3 w-full max-w-[860px]">
              <input type="text" placeholder="Your Name" className="w-full bg-white rounded-full px-6 py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[15px] outline-none placeholder:text-[#8b8a82] focus:ring-2 focus:ring-white/60" />
              <div className="flex flex-col sm:flex-row gap-3">
                <input type="tel" placeholder="Your Phone" className="flex-1 bg-white rounded-full px-6 py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[15px] outline-none placeholder:text-[#8b8a82] focus:ring-2 focus:ring-white/60" />
                <input type="email" placeholder="Your Email" className="flex-1 bg-white rounded-full px-6 py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[15px] outline-none placeholder:text-[#8b8a82] focus:ring-2 focus:ring-white/60" />
              </div>
              <div className="relative">
                <select className="w-full bg-white rounded-full px-6 py-4 font-['Lato:Regular',sans-serif] text-[#8b8a82] text-[15px] outline-none appearance-none focus:ring-2 focus:ring-white/60 cursor-pointer">
                  <option value="">Choose a Retreat</option>
                  <option>Roots of Stillness</option>
                  <option>Sacred Flow</option>
                  <option>Awaken in the Wild</option>
                  <option>Winter of Presence</option>
                  <option>The Inner Horizon</option>
                </select>
                <svg className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none" width="12" height="7" viewBox="0 0 12 7" fill="none">
                  <path d="M11 1L6 6L1 1" stroke="#8b8a82" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input type="date" className="flex-1 bg-white rounded-full px-6 py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[15px] outline-none focus:ring-2 focus:ring-white/60" />
                <input type="time" className="flex-1 bg-white rounded-full px-6 py-4 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[15px] outline-none focus:ring-2 focus:ring-white/60" />
              </div>
              <button className="w-full bg-[#074240] rounded-full py-4 lg:py-[18px] font-['Lato:Medium',sans-serif] text-white text-[15px] lg:text-[16px] hover:bg-[#0a5a57] transition-colors mt-1">
                Book an Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}