import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router";
import { Navbar, Footer } from "./ZenShared";
import svgPaths from "../../imports/svg-zd947lh8yo";

import imgP2044 from "@/assets/8f3fc0c7a540306eb4da142d34ba86f2cb55b27d.png";
import imgP2045 from "@/assets/0b18606eae7233d296777bd1ad641bfc154ac597.png";
import imgP2046 from "@/assets/f365db4e23957fbc15c160c89d300bc0efba00b1.png";
import imgP2047 from "@/assets/724e294e520fb1950acfb7d2bb3850999c149a40.png";
import imgP2048 from "@/assets/9546d7e2b731983b0bec4ab2681253ab5aa318f4.png";
import imgTexture from "@/assets/35e46892457e99c63e18e383f342a45b912e12f7.png";

import imgTeacher1 from "@/assets/ecf732f9733c4705c842eceb2fcc4ad66340c396.png";
import imgTeacher2 from "@/assets/26916fe5af187f8122dde82f7d868a8ac2ddc326.png";
import imgTeacher3 from "@/assets/d30f2107be2c93764bb796ab9eb19b430b7e4782.png";
import imgTeacher4 from "@/assets/a62842b31a439c49b09f9a873811e11b15b6665a.png";
import imgTeacher5 from "@/assets/31eb5c5a26fd2accc8eb324d29a9e0edf2ff8ef9.png";
import imgTeacher6 from "@/assets/34981a5128e81fb6a6e41b209878ec5d9307f0a3.png";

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

// ─── TYPES ────────────────────────────────────────────────────────────────────

interface ProgramTeacher {
  name: string;
  title: string;
  photo: string;
  slug: string;
}

interface AccordionItem {
  title: string;
  body: string;
}

interface ProgramData {
  slug:          string;
  title:         string;
  badge:         string;
  tagline:       string;
  heroImg:       string;
  introTitle:    string;
  introPara1:    string;
  introPara2:    string;
  topicsHeading: string;
  topics:        AccordionItem[];
  teachers:      ProgramTeacher[];
}

// ─── PROGRAM DATA ─────────────────────────────────────────────────────────────

const ALL_PROGRAMS: ProgramData[] = [
  {
    slug:    "morning-ritual-flow",
    title:   "Morning Ritual Flow",
    badge:   "Yoga & Movement",
    tagline: "Begin each day with intentional movement, breath, and mindfulness to cultivate presence and lasting inner peace.",
    heroImg: imgP2044,
    introTitle: "Morning Rituals for a Fresh Start",
    introPara1: "A morning yoga practice is one of the most powerful ways to set the tone for your entire day. Through gentle yet invigorating sequences, you will awaken your body, quiet your mind, and arrive fully present before the world asks anything of you. Our Morning Ritual Flow is designed to meet you exactly where you are — whether you are an early riser or still learning to love mornings.",
    introPara2: "Each session blends dynamic movement with intentional breathwork, giving you tools you can carry well beyond the mat. Over time you will notice greater clarity, sustained energy, and a deep sense of groundedness that follows you through every hour of your day.",
    topicsHeading: "What You Will Experience",
    topics: [
      { title: "Sun Salutations",          body: "We open every session with flowing sun salutations to warm the spine, activate circulation, and synchronise breath with movement — the perfect gateway into a conscious morning practice." },
      { title: "Pranayama Breathwork",     body: "Guided breathing techniques including Nadi Shodhana and Kapalabhati help you clear mental fog, balance your nervous system, and arrive in a state of calm alertness." },
      { title: "Mindful Journaling",       body: "A short, guided journaling practice after class helps you anchor intentions and reflect on insights that arise during movement — bridging inner awareness with daily life." },
      { title: "Setting Daily Intentions", body: "Before closing each session you will set a single, clear intention for the day — a simple yet transformative practice that cultivates purposeful living over time." },
    ],
    teachers: [
      { name: "Angela Carbone", title: "Yoga Teacher & Therapist", photo: imgTeacher1, slug: "angela-carbone" },
      { name: "Meghan Conner",  title: "Yoga Teacher & Therapist", photo: imgTeacher2, slug: "meghan-conner"  },
      { name: "Sofia Renner",   title: "Yoga Teacher & Therapist", photo: imgTeacher3, slug: "sofia-renner"   },
    ],
  },
  {
    slug:    "deep-rest-yin-yoga",
    title:   "Deep Rest Yin Yoga",
    badge:   "Yin & Restoration",
    tagline: "Restore your body and mind through long-held postures that release deep tissue tension and invite profound stillness.",
    heroImg: imgP2045,
    introTitle: "Restore and Renew with Deep Rest",
    introPara1: "In a world that prizes constant motion, Yin Yoga is a radical act of self-care. By holding postures for three to five minutes, you allow gravity and time to do the work — gently melting tension from the deepest layers of connective tissue while inviting the nervous system into a state of deep rest. Deep Rest Yin Yoga is suitable for all levels, especially those who feel over-stimulated or chronically fatigued.",
    introPara2: "Each session is accompanied by soft ambient sound, guided breath cues, and moments of complete silence. You will leave feeling longer, lighter, and profoundly at ease — as though you have had a full night's sleep compressed into ninety minutes.",
    topicsHeading: "What You Will Experience",
    topics: [
      { title: "Long-Held Postures",     body: "Carefully sequenced yin postures target the hips, spine, and shoulders — the areas where most people carry chronic tension — allowing layers of holding to gently unwind." },
      { title: "Fascia Release",         body: "Sustained gentle pressure on the connective tissue network promotes hydration, flexibility, and the release of stored physical and emotional patterns held in the body." },
      { title: "Yoga Nidra",             body: "We close each session with a Yoga Nidra, or yogic sleep practice, which brings you to the threshold between waking and sleeping — one of the most deeply restorative states available to humans." },
      { title: "Restorative Breathwork", body: "Extended exhales and parasympathetic breathing techniques guide your nervous system into its rest-and-digest mode, countering the effects of chronic stress on the body and mind." },
    ],
    teachers: [
      { name: "Meghan Conner",  title: "Yoga Teacher & Therapist", photo: imgTeacher2, slug: "meghan-conner"  },
      { name: "Lena Hart",      title: "Yoga Teacher & Therapist", photo: imgTeacher4, slug: "lena-hart"      },
      { name: "Angela Carbone", title: "Yoga Teacher & Therapist", photo: imgTeacher1, slug: "angela-carbone" },
    ],
  },
  {
    slug:    "inner-fire-breathwork",
    title:   "Inner Fire Breathwork",
    badge:   "Breathwork & Energy",
    tagline: "Activate your inner energy through guided breathwork sessions that clear emotional blocks, reduce stress, and restore vitality.",
    heroImg: imgTexture,
    introTitle: "Ignite Your Inner Vitality",
    introPara1: "Breath is the single most powerful lever we have for shifting our state of being — and most of us have never been taught how to use it consciously. Inner Fire Breathwork draws on ancient pranayama traditions alongside modern somatic research to guide you through powerful techniques that clear the body's energy pathways, dissolve emotional blockages, and awaken a profound sense of aliveness.",
    introPara2: "Sessions are held in a safe, supported environment with a maximum of twelve participants. You will be guided step by step through each technique, with integration time built into every session so that insights can settle before you return to your day. Many participants describe a shift in perspective that lasts for days or even weeks after a single class.",
    topicsHeading: "What You Will Experience",
    topics: [
      { title: "Holotropic Breathing", body: "This powerful circular breathing technique accelerates the breath to induce expanded states of consciousness, helping you access and release deep-seated emotional and psychological patterns." },
      { title: "Emotional Release",    body: "A safe, facilitated space for emotions that have been held in the body to be expressed and integrated — often accompanied by spontaneous laughter, tears, or profound insight." },
      { title: "Box Breathing",        body: "The technique favoured by elite athletes and special forces, box breathing uses precise breath-holds to build focus, regulate the nervous system, and strengthen stress tolerance over time." },
      { title: "Breath & Movement",    body: "We close sessions with gentle somatic movement that helps the body integrate the shifts initiated during breathwork, leaving you grounded, clear, and refreshed." },
    ],
    teachers: [
      { name: "Maya Tran",      title: "Yoga Teacher & Therapist", photo: imgTeacher5, slug: "maya-tran"      },
      { name: "Angela Carbone", title: "Yoga Teacher & Therapist", photo: imgTeacher1, slug: "angela-carbone" },
      { name: "Priya Sharma",   title: "Yoga Teacher & Therapist", photo: imgTeacher6, slug: "priya-sharma"   },
    ],
  },
  {
    slug:    "full-moon-ceremony",
    title:   "Full Moon Ceremony",
    badge:   "Ritual & Community",
    tagline: "Gather under the full moon for sacred rituals of release, intention-setting, and collective healing energy.",
    heroImg: imgP2046,
    introTitle: "The Power of Gathering Under the Moon",
    introPara1: "For thousands of years, cultures around the world have honoured the full moon as a time of heightened energy, clarity, and collective power. Our Full Moon Ceremony brings that ancient wisdom into the present — creating a container where community, ritual, and intention converge to amplify personal transformation. Each ceremony is unique, shaped by the astrological sign and season of the moon.",
    introPara2: "Held outdoors whenever possible, the ceremony typically runs for two to three hours and includes guided meditation, chanting, cacao, journaling, and group sharing. You do not need any prior experience. All that is required is a willingness to show up, open your heart, and release what is no longer serving you.",
    topicsHeading: "What You Will Experience",
    topics: [
      { title: "Sacred Intentions", body: "We open the circle by naming what each person wishes to release and what they wish to call in — a powerful act of clarity that aligns personal will with the heightened energy of the full moon." },
      { title: "Moon Circle",       body: "Seated in a circle, participants share, witness, and support one another in a space of radical acceptance. The circle format dissolves hierarchy and reminds us of the healing power of being truly seen." },
      { title: "Chanting & Mantra", body: "Sacred sound frequencies, delivered through group chanting of Sanskrit mantras or native songs, create a vibrational field that elevates mood, reduces cortisol, and fosters a profound sense of unity." },
      { title: "Cacao Ceremony",    body: "We honour the heart-opening medicine of ceremonial cacao — prepared traditionally and offered with intention — to deepen presence, soften emotional armour, and amplify the effects of the ritual." },
    ],
    teachers: [
      { name: "Priya Sharma", title: "Yoga Teacher & Therapist", photo: imgTeacher6, slug: "priya-sharma" },
      { name: "Sofia Renner", title: "Yoga Teacher & Therapist", photo: imgTeacher3, slug: "sofia-renner" },
      { name: "Meghan Conner",title: "Yoga Teacher & Therapist", photo: imgTeacher2, slug: "meghan-conner"},
    ],
  },
  {
    slug:    "healing-sound-energy",
    title:   "Healing Sound & Energy",
    badge:   "Sound & Frequency",
    tagline: "Immerse in healing frequencies through crystal bowls and sound baths that harmonise body, mind, and spirit.",
    heroImg: imgP2047,
    introTitle: "Let Sound Do the Healing Work",
    introPara1: "Modern science confirms what ancient healers always knew — sound is medicine. Every cell in the body has a natural resonant frequency, and when illness, stress, or trauma disrupts that harmony, targeted sound frequencies can help restore it. Our Healing Sound & Energy sessions combine crystal singing bowls, Tibetan instruments, tuning forks, and voice to create a full-body sonic experience that reaches places words and movement cannot.",
    introPara2: "You will spend the session lying down in savasana while our practitioners move around the room, allowing the sounds to wash over and through you. Many participants report vivid imagery, emotional release, deep sleep during the session, and a lasting sense of peace that extends for days. Sound baths are suitable for everyone, including those with no meditation experience.",
    topicsHeading: "What You Will Experience",
    topics: [
      { title: "Crystal Bowl Immersion", body: "Quartz crystal singing bowls tuned to specific frequencies corresponding to the chakras are played in sequence, bathing every cell of your body in pure, resonant sound." },
      { title: "Tuning Fork Therapy",    body: "Precision-calibrated tuning forks are placed at specific meridian points on and around the body, delivering targeted frequency medicine that releases tension and restores energetic flow." },
      { title: "Group Resonance",        body: "When multiple people receive sound healing together, the collective field amplifies the healing effect for each individual — making group sound baths uniquely powerful compared to solo sessions." },
      { title: "Sound Meditation",       body: "Guided vocal toning exercises invite you to add your own voice to the healing soundscape — an accessible and profoundly moving practice that connects you to your own vibrational essence." },
    ],
    teachers: [
      { name: "Angela Carbone", title: "Yoga Teacher & Therapist", photo: imgTeacher1, slug: "angela-carbone" },
      { name: "Maya Tran",      title: "Yoga Teacher & Therapist", photo: imgTeacher5, slug: "maya-tran"      },
      { name: "Lena Hart",      title: "Yoga Teacher & Therapist", photo: imgTeacher4, slug: "lena-hart"      },
    ],
  },
  {
    slug:    "mindful-nature-walks",
    title:   "Mindful Nature Walks",
    badge:   "Nature & Grounding",
    tagline: "Reconnect with the natural world through guided walks that awaken your senses and deeply ground your being.",
    heroImg: imgP2048,
    introTitle: "Grounding Through Nature Presence",
    introPara1: "There is a growing body of research confirming that time spent in nature — particularly when combined with mindful attention — dramatically reduces cortisol levels, lowers blood pressure, improves immune function, and restores cognitive capacity. Our Mindful Nature Walks take this science and pair it with ancient wisdom traditions to create experiences that are both deeply healing and profoundly joyful.",
    introPara2: "Each walk is led by a trained guide who facilitates a series of sensory invitations — moments of pausing to truly see, hear, smell, and feel the natural world around you. Walks range from one to three hours and are suitable for all fitness levels. What matters is not the distance covered but the depth of presence you bring to each step.",
    topicsHeading: "What You Will Experience",
    topics: [
      { title: "Sensory Awareness",    body: "Guided sensory invitations slow your walk to a near-meditative pace, training your attention to rest fully in each sound, scent, texture, and visual detail the natural world offers." },
      { title: "Forest Bathing",       body: "Rooted in the Japanese practice of Shinrin-yoku, our forest bathing sections are unstructured immersion periods where you simply rest in the presence of trees — absorbing phytoncides that measurably boost immune function." },
      { title: "Grounding Meditation", body: "We practise barefoot walking on earth, grass, or moss whenever conditions allow — a practice shown to reduce inflammation, improve sleep quality, and regulate the autonomic nervous system." },
      { title: "Nature Journaling",    body: "A short drawing or writing practice at a chosen sit-spot deepens your connection to the landscape and helps integrate the felt-sense experience into lasting personal insight." },
    ],
    teachers: [
      { name: "Lena Hart",      title: "Yoga Teacher & Therapist", photo: imgTeacher4, slug: "lena-hart"      },
      { name: "Sofia Renner",   title: "Yoga Teacher & Therapist", photo: imgTeacher3, slug: "sofia-renner"   },
      { name: "Angela Carbone", title: "Yoga Teacher & Therapist", photo: imgTeacher1, slug: "angela-carbone" },
    ],
  },
];

// ─── SMALL COMPONENTS ─────────────────────────────────────────────────────────

function ArrowSmall() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0">
      <path d={svgPaths.p7c7a380} fill="#151515" />
    </svg>
  );
}

function AccordionRow({ item, isOpen, onToggle }: { item: AccordionItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="flex flex-col w-full">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left py-2"
      >
        <span className={`font-['Marcellus:Regular',sans-serif] text-[20px] sm:text-[24px] lg:text-[32px] tracking-[-0.5px] lg:tracking-[-1px] leading-[1.3] transition-colors duration-200 ${isOpen ? "text-[#074240]" : "text-[#151515]"}`}>
          {item.title}
        </span>
        <div className={`w-[18px] h-[10px] relative shrink-0 transition-transform duration-300 ${isOpen ? "" : "rotate-180"}`}>
          <svg className="block w-full h-full" fill="none" viewBox="0 0 18.2426 10.6213">
            <path d={svgPaths.p22282f80} stroke="#074240" strokeLinecap="square" strokeLinejoin="round" strokeWidth="3" />
          </svg>
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7] pb-4">
          {item.body}
        </p>
      </div>
      <div className="w-full h-px bg-[#8b8a82] opacity-40" />
    </div>
  );
}

function TeacherCard({ teacher }: { teacher: ProgramTeacher }) {
  return (
    <Link to={`/teachers/${teacher.slug}`} className="flex flex-col rounded-[20px] overflow-hidden bg-white flex-1 min-w-[160px] group hover:shadow-lg transition-shadow duration-300">
      <div className="h-[200px] sm:h-[240px] relative overflow-hidden">
        <img
          src={teacher.photo}
          alt={teacher.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-top will-change-transform transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5 lg:p-[30px] flex flex-col gap-1">
        <p className="font-['Lato:Regular',sans-serif] text-[#151515] text-[16px] lg:text-[18px] leading-[1.6]">{teacher.name}</p>
        <p className="font-['Marcellus:Regular',sans-serif] text-[#434a4a] text-[13px] lg:text-[16px] leading-[1.5]">{teacher.title}</p>
      </div>
    </Link>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function ProgramDetailPage() {
  const params    = useParams();
  const slugParam = params.slug ?? "";

  const idx  = ALL_PROGRAMS.findIndex((p) => p.slug === slugParam);
  const prog = ALL_PROGRAMS[idx >= 0 ? idx : 0];
  const prev = idx > 0 ? ALL_PROGRAMS[idx - 1] : null;
  const next = idx < ALL_PROGRAMS.length - 1 ? ALL_PROGRAMS[idx + 1] : null;

  const [openIdx, setOpenIdx] = useState<number>(0);

  const mainRef     = useFadeIn();
  const teachersRef = useFadeIn();
  const navRef      = useFadeIn();

  return (
    <div className="min-h-screen bg-[#f8f3ed]">
      <Navbar />

      {/* Hero card */}
      <section className="px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6">
        <div className="bg-white rounded-[20px] overflow-hidden flex flex-col md:flex-row">
          <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-[80px] xl:px-[100px] py-10 lg:py-[80px] gap-6 lg:gap-[50px]">
            <div className="flex flex-col gap-4 lg:gap-5">
              <span className="inline-flex self-start bg-[#c3dbc5] rounded-full px-3 py-1 font-['Lato:SemiBold',sans-serif] text-[#151515] text-[11px] lg:text-[12px] tracking-[1px] uppercase">
                {prog.badge}
              </span>
              <h1 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[36px] sm:text-[56px] lg:text-[70px] xl:text-[90px] tracking-[-2px] lg:tracking-[-4px] leading-[1.05]">
                {prog.title}
              </h1>
            </div>
            <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.7] max-w-[520px]">
              {prog.tagline}
            </p>
          </div>
          <div className="hidden md:block relative w-[44%] shrink-0 min-h-[340px] lg:min-h-[520px] overflow-hidden group">
            <img
              src={prog.heroImg}
              alt={prog.title}
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover object-top will-change-transform group-hover:scale-105 transition-transform duration-700"
            />
            <img
              src={imgTexture}
              alt=""
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-10 pointer-events-none"
            />
          </div>
        </div>
      </section>

      {/* Main 2-col layout */}
      <section ref={mainRef} className={`py-10 sm:py-14 lg:py-[80px] px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-8 lg:gap-[60px] xl:gap-[100px] items-start">

          {/* Sidebar */}
          <div className="w-full lg:w-[280px] xl:w-[320px] shrink-0 flex flex-col gap-5 lg:gap-[40px]">
            <div className="bg-[#c3dbc5] rounded-[20px] p-7 lg:p-[40px] flex flex-col gap-6 lg:gap-[30px]">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[16px] lg:text-[18px] tracking-[1px] uppercase text-center">
                Our Programs
              </p>
              <div className="flex flex-col gap-4 lg:gap-5">
                {ALL_PROGRAMS.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/programs/${p.slug}`}
                    className="flex items-center justify-between group"
                  >
                    <span className={`font-['Lato:Regular',sans-serif] text-[14px] lg:text-[16px] leading-[1.6] transition-colors ${p.slug === prog.slug ? "text-[#074240]" : "text-[#151515] group-hover:text-[#074240]"}`}>
                      {p.title}
                    </span>
                    <ArrowSmall />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[20px] p-6 lg:p-[40px] flex flex-col gap-4">
              <p className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[16px] lg:text-[18px] tracking-[1px] uppercase text-center">
                Book a Consultation:
              </p>
              <div className="flex flex-col gap-[5px]">
                <input type="text" placeholder="Your Full Name" className="w-full bg-[#f8f3ed] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none placeholder:text-[#8b8a82] focus:ring-2 focus:ring-[#c3dbc5] transition-all" />
                <input type="tel" placeholder="Your Phone" className="w-full bg-[#f8f3ed] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none placeholder:text-[#8b8a82] focus:ring-2 focus:ring-[#c3dbc5] transition-all" />
                <input type="date" className="w-full bg-[#f8f3ed] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5] transition-all" />
                <input type="time" className="w-full bg-[#f8f3ed] rounded-full px-5 py-3.5 font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[16px] outline-none focus:ring-2 focus:ring-[#c3dbc5] transition-all" />
                <button className="w-full bg-[#c3dbc5] rounded-full py-4 font-['Lato:Medium',sans-serif] text-[#151515] text-[14px] lg:text-[16px] hover:bg-[#a8d0ac] transition-colors mt-1">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0 flex flex-col gap-12 lg:gap-[80px]">

            {/* Intro */}
            <div className="flex flex-col gap-5 lg:gap-[40px]">
              <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[28px] sm:text-[40px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] leading-[1.1]">
                {prog.introTitle}
              </h2>
              <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.8]">
                {prog.introPara1}
              </p>
              <p className="font-['Lato:Regular',sans-serif] text-[#434a4a] text-[14px] lg:text-[18px] leading-[1.8]">
                {prog.introPara2}
              </p>
            </div>

            {/* Accordion */}
            <div className="flex flex-col gap-5 lg:gap-[40px]">
              <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[24px] sm:text-[36px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] leading-[1.1]">
                {prog.topicsHeading}
              </h2>
              <div className="flex flex-col gap-4">
                {prog.topics.map((item, i) => (
                  <AccordionRow
                    key={item.title}
                    item={item}
                    isOpen={openIdx === i}
                    onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
                  />
                ))}
              </div>
            </div>

            {/* Teachers */}
            <div ref={teachersRef} className={`flex flex-col gap-5 lg:gap-[50px] ${fadeClass}`}>
              <h2 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[24px] sm:text-[36px] lg:text-[60px] tracking-[-1px] lg:tracking-[-2px] leading-[1.1]">
                Program Teachers
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-[20px]">
                {prog.teachers.map((t) => (
                  <TeacherCard key={t.slug} teacher={t} />
                ))}
              </div>
              <Link
                to="/teachers"
                className="flex items-center gap-2 self-start group"
              >
                <span className="font-['Lato:Medium',sans-serif] text-[#1e1b1b] text-[14px] lg:text-[16px] group-hover:text-[#074240] transition-colors">View More</span>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="group-hover:translate-x-0.5 transition-transform duration-200">
                  <path d={svgPaths.p29f60cc0} fill="#151515" />
                </svg>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Prev / Next */}
      <section ref={navRef} className={`pb-12 lg:pb-16 px-4 sm:px-6 lg:px-10 ${fadeClass}`}>
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-6">
          {prev ? (
            <Link to={`/programs/${prev.slug}`} className="flex items-center gap-4 group">
              <div className="w-[50px] h-[50px] rounded-full bg-[#C3DBC5] flex items-center justify-center shrink-0 group-hover:bg-[#074240] transition-colors rotate-180">
                <svg width="16" height="16" viewBox="0 0 50 50" fill="none">
                  <path d={svgPaths.pb429800} fill="#074240" />
                </svg>
              </div>
              <span className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[16px] lg:text-[24px] group-hover:text-[#074240] transition-colors">
                {prev.title}
              </span>
            </Link>
          ) : <div />}
          {next ? (
            <Link to={`/programs/${next.slug}`} className="flex items-center gap-4 group">
              <span className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[16px] lg:text-[24px] group-hover:text-[#074240] transition-colors text-right">
                {next.title}
              </span>
              <div className="w-[50px] h-[50px] rounded-full bg-[#C3DBC5] flex items-center justify-center shrink-0 group-hover:bg-[#074240] transition-colors">
                <svg width="16" height="16" viewBox="0 0 50 50" fill="none">
                  <path d={svgPaths.pb429800} fill="#074240" />
                </svg>
              </div>
            </Link>
          ) : <div />}
        </div>
      </section>

      <Footer />
    </div>
  );
}