# Zen Retreat — VS Code Developer Guide

A plain-language reference for making edits, additions, and changes to the
Zen Retreat website after transferring the code to your local VS Code setup.

---

## 1. Project Overview

| What                                    | Where                               |
| --------------------------------------- | ----------------------------------- |
| Framework                               | React + TypeScript (Vite)           |
| Styling                                 | Tailwind CSS v4                     |
| Routing                                 | `react-router` (Data mode)          |
| Entry point                             | `/src/app/App.tsx`                  |
| Route map                               | `/src/app/routes.ts`                |
| Shared UI (Navbar, Footer, buttons)     | `/src/app/components/ZenShared.tsx` |
| Fonts (Google Fonts import + overrides) | `/src/styles/fonts.css`             |
| Design tokens (colours, radius, etc.)   | `/src/styles/theme.css`             |
| Figma-exported raw components           | `/src/imports/` ← do NOT edit these |

---

## 2. File Map — Every Page

| URL               | Component file                               |
| ----------------- | -------------------------------------------- |
| `/`               | `/src/app/components/YogaLandingPage.tsx`    |
| `/about`          | `/src/app/components/AboutPage.tsx`          |
| `/programs`       | `/src/app/components/ProgramsPage.tsx`       |
| `/programs/:slug` | `/src/app/components/ProgramDetailPage.tsx`  |
| `/teachers`       | `/src/app/components/TeachersPage.tsx`       |
| `/teachers/:slug` | `/src/app/components/TeacherProfilePage.tsx` |
| `/contact`        | `/src/app/components/ContactPage.tsx`        |

---

## 3. How Routing Works

All routes are declared in one place: `/src/app/routes.ts`

```ts
// Example: adding a new page called "Blog"
import BlogPage from "./components/BlogPage";

export const router = createBrowserRouter([
  ...existing routes...
  { path: "/blog", Component: BlogPage },   // <-- add this line
]);
```

**To link to any page from inside a component, use `<Link>` not `<a>`:**

```tsx
import { Link } from "react-router";

<Link to="/blog">Go to Blog</Link>;
```

---

## 4. Design System — Colours

These are the main brand colours used everywhere. Search for them in any
component file when you want to change a colour.

| Role            | Hex value | Used for                               |
| --------------- | --------- | -------------------------------------- |
| Sage green      | `#c3dbc5` | Buttons, badges, cards, hover overlays |
| Dark teal       | `#074240` | Active nav link, headings, accents     |
| Off-white cream | `#f8f3ed` | Page background                        |
| Almost-black    | `#151515` | Body headings, primary text            |
| Mid-grey        | `#434a4a` | Body paragraphs                        |
| Light grey      | `#8b8a82` | Dividers, placeholder text             |

**Example — changing the page background colour:**
Open any page file (e.g. `ProgramsPage.tsx`) and find:

```tsx
<div className="min-h-screen bg-[#f8f3ed]">
```

Replace `#f8f3ed` with the new colour.

---

## 5. Design System — Typography

Fonts are loaded from Google Fonts in `/src/styles/fonts.css`.  
You never need to write a `@font-face` — just use the class syntax below.

| Font                    | Class syntax used in code                     | Use case                     |
| ----------------------- | --------------------------------------------- | ---------------------------- |
| Marcellus (serif)       | `font-['Marcellus:Regular',sans-serif]`       | Display headings, big titles |
| Playfair Display italic | `font-['Playfair_Display:Italic',sans-serif]` | Logo, decorative text        |
| Lato regular            | `font-['Lato:Regular',sans-serif]`            | Body paragraphs              |
| Lato medium             | `font-['Lato:Medium',sans-serif]`             | Buttons, UI labels           |
| Lato semi-bold          | `font-['Lato:SemiBold',sans-serif]`           | Badges, caps labels          |
| Urbanist                | `font-['Urbanist:Medium',sans-serif]`         | Optional UI labels           |

**Example — changing paragraph font size:**
Find `text-[18px]` in the component you want to edit and replace the number.

---

## 6. Design System — Responsive Breakpoints

The project uses standard Tailwind prefixes:

| Prefix        | Minimum width | Targets                             |
| ------------- | ------------- | ----------------------------------- |
| _(no prefix)_ | 0px           | Mobile — 375 to 390px               |
| `sm:`         | 640px         | Large mobile / small tablet — 768px |
| `lg:`         | 1024px        | Desktop — 1024px+                   |
| `xl:`         | 1280px        | Wide desktop — 1440px               |

**Pattern used in the code:**

```tsx
// Small on mobile, bigger on desktop
<h1 className="text-[36px] sm:text-[56px] lg:text-[80px] xl:text-[90px]">
```

**Hiding/showing elements by breakpoint:**

```tsx
<div className="hidden md:block">  {/* hidden on mobile, visible on tablet+ */}
<div className="block lg:hidden">  {/* visible on mobile/tablet, hidden on desktop */}
```

---

## 7. Shared Components (ZenShared.tsx)

These are pre-built pieces you can drop into any page:

```tsx
import {
  Navbar,
  Footer,
  GreenButton,
  OutlinedButton,
  ArrowCircleButton,
  SectionBadge,
  StarRating,
  LeafIcon,
  LogoSymbol,
} from "./ZenShared";
```

| Component                           | What it renders                             | Props                  |
| ----------------------------------- | ------------------------------------------- | ---------------------- |
| `<Navbar />`                        | Full navigation bar with dropdowns + search | none                   |
| `<Footer />`                        | Full footer with newsletter form            | none                   |
| `<GreenButton label="..." />`       | Sage-green pill button                      | `label`, `sm` (bool)   |
| `<OutlinedButton label="..." />`    | Outlined pill button with arrow             | `label`                |
| `<ArrowCircleButton label="..." />` | White pill with arrow circle                | `label`, `bg`          |
| `<SectionBadge text="..." />`       | Small leaf icon + uppercase label           | `text`, `light` (bool) |
| `<StarRating />`                    | 5 green stars SVG                           | none                   |
| `<LeafIcon />`                      | Small leaf SVG                              | `size`, `color`        |
| `<LogoSymbol />`                    | Zen Retreat logo mark                       | `size`, `color`        |

**Every page should start exactly like this:**

```tsx
import { Navbar, Footer } from "./ZenShared";

export default function MyNewPage() {
  return (
    <div className="min-h-screen bg-[#f8f3ed]">
      <Navbar />

      {/* your page content here */}

      <Footer />
    </div>
  );
}
```

---

## 8. Adding a Brand-New Page

**Step 1 — Create the file:**
Create `/src/app/components/BlogPage.tsx`

```tsx
import { Navbar, Footer } from "./ZenShared";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#f8f3ed]">
      <Navbar />
      <section className="px-4 sm:px-6 lg:px-10 py-16">
        <h1 className="font-['Marcellus:Regular',sans-serif] text-[#151515] text-[60px] tracking-[-2px]">
          Blog
        </h1>
      </section>
      <Footer />
    </div>
  );
}
```

**Step 2 — Register the route in `/src/app/routes.ts`:**

```ts
import BlogPage from "./components/BlogPage";

// Inside the array:
{ path: "/blog", Component: BlogPage },
```

**Step 3 — Add to the Navbar (optional):**
Open `/src/app/components/ZenShared.tsx`, find the `navLinks` array (~line 126)
and add your page:

```ts
const navLinks = [
  { label: "Home",     to: "/",       hasDropdown: false },
  { label: "Blog",     to: "/blog",   hasDropdown: false },  // <-- add here
  ...
];
```

---

## 9. Editing Content on Existing Pages

### Changing text

Open the page file. Find the text with Cmd/Ctrl+F and edit the string directly.

### Changing a hero image

Each page imports images at the top. Example from `ProgramsPage.tsx`:

```tsx
import imgHeroPhoto from "figma:asset/a5ce45d8...png";
```

`figma:asset/...` is a virtual import (Vite resolves it). When running locally
outside Figma Make, **replace these with regular local image imports:**

```tsx
// 1. Put your image in /@/assets/images/
// 2. Import it:
import imgHeroPhoto from "../../assets/images/my-hero.jpg";
// 3. Use it the same way in JSX:
<img src={imgHeroPhoto} alt="Hero" />;
```

### Changing a section's background colour

Find the `bg-[#...]` class on the section's wrapper `<div>` and replace the
hex value.

---

## 10. Teacher Profiles — How to Edit

All teacher data lives in a single array inside:
`/src/app/components/TeacherProfilePage.tsx`

Find the `TEACHERS` array (near the top of the file). Each teacher is an
object like this:

```ts
{
  slug:       "angela-carbone",    // must match the URL: /teachers/angela-carbone
  name:       "Angela Carbone",
  title:      "Yoga Teacher & Therapist",
  photo:      imgTeacher1,         // swap the import at the top for a new photo
  email:      "angela@zenretreat.com",
  bio1:       "First paragraph...",
  bio2:       "Second paragraph...",
  education:  "University of...",
  expertise:  "Vinyasa Flow...",
  experience: "25 years",
  shifts:     [
    { day: "Monday", time: "09:00 – 14:00" },
    ...
  ],
}
```

**To add a new teacher:**

1. Add their photo to `/@/assets/images/` and import it at the top of the file.
2. Copy one of the existing objects, paste it at the end of the `TEACHERS` array.
3. Fill in all fields. Make sure `slug` matches their URL (all lowercase, hyphens).
4. Add a `<Link to="/teachers/new-slug">` button anywhere you want to link to them
   (TeachersPage.tsx, AboutPage.tsx, etc.).

**To remove a teacher:**
Delete their object from the array. Their URL will return a "not found" fallback.

---

## 11. Program Detail Pages — How to Edit

All program content lives in the `ALL_PROGRAMS` array inside:
`/src/app/components/ProgramDetailPage.tsx`

Each program object looks like this:

```ts
{
  slug:          "morning-ritual-flow",   // URL: /programs/morning-ritual-flow
  title:         "Morning Ritual Flow",
  badge:         "Yoga & Movement",       // small pill label in the hero
  tagline:       "Short description...",  // shown in hero card
  heroImg:       imgP2044,               // swap import for a different photo
  introTitle:    "Morning Rituals for a Fresh Start",
  introPara1:    "First paragraph...",
  introPara2:    "Second paragraph...",
  topicsHeading: "What You Will Experience",
  topics: [
    { title: "Sun Salutations", body: "Explanation..." },
    ...                                   // max 4 items for clean layout
  ],
  teachers: [
    { name: "Angela Carbone", title: "Yoga Teacher & Therapist",
      photo: imgTeacher1, slug: "angela-carbone" },
    ...                                   // 3 teachers recommended
  ],
}
```

**To add a new program:**

1. Add a new object to the `ALL_PROGRAMS` array.
2. Import a hero image and reference it in `heroImg`.
3. Register it in `ProgramsPage.tsx` by adding a new card component with the
   matching slug.

---

## 12. Navbar — Adding / Removing Links

Open `/src/app/components/ZenShared.tsx`.

**Main nav links** (~line 126):

```ts
const navLinks = [
  { label: "Home", to: "/", hasDropdown: false },
  { label: "Retreats", to: "/#retreats", hasDropdown: false },
  { label: "Programs", to: "/programs", hasDropdown: false },
  { label: "Pages", to: "#", hasDropdown: true }, // opens dropdown
  { label: "Contacts", to: "/contact", hasDropdown: false },
];
```

**"Pages" dropdown items** (~line 134):

```ts
const pagesDropdownItems = [
  { label: "About Us", to: "/about" },
  { label: "Our Teachers", to: "/teachers" },
  { label: "Fees & Registration", to: "#" },
  { label: "Blog", to: "#" }, // change "#" to real route
];
```

Change `to: "#"` to a real path when that page exists.

---

## 13. Footer — Editing Content

Open `/src/app/components/ZenShared.tsx` and scroll to the `Footer` function.

Things you can edit directly in the JSX:

- Company address and contact details
- Footer navigation columns (just change the `<span>` text and `<Link to="">` paths)
- Newsletter placeholder text
- Social-media icon links
- Copyright year

---

## 14. Fonts — Adding or Swapping a Font

**Step 1 — Add to Google Fonts import in `/src/styles/fonts.css`:**

```css
@import url("https://fonts.googleapis.com/css2?family=Your+Font:wght@400;700&display=swap");
```

**Step 2 — Add an override rule in the same file:**

```css
[class*="'YourFont:Regular'"] {
  font-family: "Your Font", sans-serif !important;
  font-weight: 400 !important;
}
```

**Step 3 — Use it in any component:**

```tsx
<p className="font-['YourFont:Regular',sans-serif]">Hello</p>
```

---

## 15. Images — Replacing Figma Assets in VS Code

`figma:asset/...` imports work inside Figma Make but are **not supported in a
standard Vite project**. When you run locally, replace every occurrence:

1. Save your images in `/@/assets/images/`
2. Find all occurrences of `figma:asset/` with VS Code global search
   (Cmd/Ctrl + Shift + F)
3. Replace each import:

```tsx
// Before (Figma Make):
import imgHero from "figma:asset/abc123.png";

// After (local VS Code):
import imgHero from "../../assets/images/hero.jpg";
```

The rest of the JSX (`src={imgHero}`) stays exactly the same.

---

## 16. SVG Paths — What Are Those `svgPaths` Files?

Files like `svg-cgj6lsvvva.ts` in `/src/imports/` are auto-generated by
Figma Make. They are just exported objects of SVG path string data:

```ts
export default {
  p29f60cc0: "M9.1605 0H0.849...", // an SVG <path d="..."> string
};
```

**You do not need to edit these.** They are used by the icon components.
If you want to add a new icon, use an SVG file directly or a library like
`lucide-react` instead.

---

## 17. VS Code Setup Checklist

Run these commands after cloning the project:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

**Recommended VS Code extensions:**

- **ESLint** — catches code errors
- **Prettier** — auto-formats code
- **Tailwind CSS IntelliSense** — autocomplete for Tailwind classes
- **TypeScript Vue Plugin** or **TypeScript** (built-in) — type checking

---

## 18. Quick-Reference Cheat Sheet

| Task                   | File to open                                               |
| ---------------------- | ---------------------------------------------------------- |
| Change any page text   | The page's `.tsx` file in `/src/app/components/`           |
| Add a new page         | Create `.tsx` + add to `routes.ts`                         |
| Edit navbar links      | `ZenShared.tsx` → `navLinks` array                         |
| Edit footer content    | `ZenShared.tsx` → `Footer` function                        |
| Add/edit a teacher     | `TeacherProfilePage.tsx` → `TEACHERS` array                |
| Add/edit a program     | `ProgramDetailPage.tsx` → `ALL_PROGRAMS` array             |
| Change brand colours   | Find `#c3dbc5`, `#074240`, `#f8f3ed`, etc. in any file     |
| Change fonts           | `fonts.css`                                                |
| Replace images locally | Change `figma:asset/...` imports to local paths            |
| Add a button           | Use `<GreenButton>` or `<OutlinedButton>` from `ZenShared` |
| Link between pages     | Use `<Link to="/path">` from `react-router`                |