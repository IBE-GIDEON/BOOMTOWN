import Image from "next/image";

import { requestReservation } from "@/app/actions";
import { FeatureCard } from "@/components/feature-card";
import { IphoneFrame } from "@/components/iphone-frame";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceWorkerRegister } from "@/components/service-worker-register";
import { SiteNavbar } from "@/components/site-navbar";
import { StatCard } from "@/components/stat-card";
import { SubmitButton } from "@/components/submit-button";
import { TrustCard } from "@/components/trust-card";

const phoneNumber = "+234 809 400 0060";
const normalizedPhoneNumber = "2348094000060";
const emailAddress = "boomtownphc@gmail.com";

const whatsappUrl = `https://wa.me/${normalizedPhoneNumber}?text=${encodeURIComponent(
  "Hello BoomTown, I would like to place an order or reserve a table.",
)}`;

const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=15c+Omerelu+Street+Phase+1+New+GRA+Port+Harcourt";

const navItems = [
  { label: "Overview", href: "#overview" },
  { label: "Spaces", href: "#spaces" },
  { label: "Proof", href: "#proof" },
  { label: "Reserve", href: "#reserve" },
];

const heroStats = [
  {
    label: "Public rating",
    value: "4.3/5",
    note: "560+ public reviews",
  },
  {
    label: "Open daily",
    value: "7AM - 12AM",
    note: "From coffee to late dinner",
  },
  {
    label: "Built for",
    value: "Dates, groups, meetings",
    note: "One venue, multiple moods",
  },
];

const modeCards = [
  {
    index: "01",
    title: "Day mode",
    body: "Start with coffee, pastries, and a calmer room for early meetings, solo work, and slow breakfasts.",
  },
  {
    index: "02",
    title: "Dinner mode",
    body: "Shift into fuller plates, richer lighting, and a stronger social energy once the evening starts landing.",
  },
  {
    index: "03",
    title: "After-hours mode",
    body: "Cocktails, lounge seating, and a late-night feel that makes BoomTown more than a one-purpose stop.",
  },
];

const proofStats = [
  {
    label: "Customer rating",
    value: "4.3",
    suffix: "/5",
    note: "Public review signal",
  },
  {
    label: "Review volume",
    value: "560+",
    note: "Across listing platforms",
  },
  {
    label: "Operating window",
    value: "17",
    suffix: "hrs",
    note: "Open every day",
  },
  {
    label: "Action speed",
    value: "1",
    suffix: "tap",
    note: "Call, map, reserve, chat",
  },
];

const trustSignals = [
  {
    title: "Guests notice the atmosphere first",
    body: "Public feedback consistently leans toward ambiance, low-light comfort, and the feeling that the space works for more than one kind of outing.",
  },
  {
    title: "The all-day story is a real advantage",
    body: "Coffee, lunch, dinner, and late drinks make the venue easier to choose because people do not need a second location to continue the day.",
  },
  {
    title: "Mobile intent should convert faster",
    body: "Most discovery is already happening on phones. The site now treats booking, WhatsApp, and directions as first-class actions instead of side links.",
  },
];

const contactCards = [
  {
    label: "Call",
    value: phoneNumber,
    href: "tel:+2348094000060",
  },
  {
    label: "Email",
    value: emailAddress,
    href: `mailto:${emailAddress}`,
  },
  {
    label: "Instagram",
    value: "@boomtownphc",
    href: "https://www.instagram.com/boomtownphc/",
  },
];

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "BoomTown Restaurant & Coffee Shop",
  description:
    "BoomTown is a restaurant, lounge, and coffee house in New GRA, Port Harcourt, serving all-day dining, coffee, cocktails, and group-friendly experiences.",
  telephone: phoneNumber,
  email: emailAddress,
  url: "https://boomtownphc.com",
  priceRange: "$$",
  servesCuisine: [
    "Mediterranean",
    "African",
    "American",
    "Italian",
    "Mexican",
    "Coffee",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "15c Omerelu Street, Phase 1, New GRA",
    addressLocality: "Port Harcourt",
    addressRegion: "Rivers",
    postalCode: "500271",
    addressCountry: "NG",
  },
  sameAs: ["https://www.instagram.com/boomtownphc/"],
};

export default function Home() {
  return (
    <div className="relative overflow-x-clip bg-background pb-24 text-foreground md:pb-0">
      <ServiceWorkerRegister />
      <ScrollReveal />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />



      <SiteNavbar items={navItems} />

      <main>
        <section
          id="overview"
          className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16"
        >
          <div className="grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-center lg:gap-12">
            <div className="reveal-up">


              <h1 className="hero-headline mt-6 max-w-[9ch] sm:max-w-4xl relative z-10 -rotate-1">
                <span className="hero-headline__main relative inline-block">
                  Engineered for breakfast.
                  <svg className="absolute -bottom-4 left-0 w-full text-[var(--color-accent)] opacity-80" viewBox="0 0 400 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 15C85 5 210 -5 395 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.5))' }}/>
                  </svg>
                </span>
                <span className="hero-headline__rule mt-8" aria-hidden="true" />
                <span className="hero-headline__sub mt-2 inline-block rotate-1">
                  Tuned for midnight.
                </span>
              </h1>

              <p className="mt-5 max-w-[20rem] text-[0.96rem] leading-8 text-[var(--color-muted)] sm:mt-6 sm:max-w-2xl sm:text-lg">
                Coffee, dining, and lounge experiences seamlessly blended into one premium destination in New GRA.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#reserve"
                  className="btn-shine group relative inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[var(--color-cream)] px-6 py-4 text-sm font-semibold text-[#0a0a0a] shadow-[0_0_24px_rgba(255,255,255,0.15)] transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_32px_rgba(255,255,255,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:scale-110">
                    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                    <line x1="16" x2="16" y1="2" y2="6"/>
                    <line x1="8" x2="8" y1="2" y2="6"/>
                    <line x1="3" x2="21" y1="10" y2="10"/>
                    <path d="M8 14h.01"/>
                    <path d="M12 14h.01"/>
                    <path d="M16 14h.01"/>
                    <path d="M8 18h.01"/>
                    <path d="M12 18h.01"/>
                    <path d="M16 18h.01"/>
                  </svg>
                  Reserve a table
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08] hover:shadow-[0_8px_32px_rgba(255,255,255,0.05)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-rotate-12 group-hover:scale-110 group-hover:text-green-400">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  Order on WhatsApp
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2.5 rounded-2xl border border-transparent px-6 py-4 text-sm font-semibold text-[var(--color-muted)] transition-all hover:-translate-y-0.5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--color-accent)]">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                  Get directions
                </a>
              </div>

              <div className="mt-6 hidden gap-2 overflow-x-auto pb-1 sm:flex md:hidden">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="shrink-0 rounded-full border border-white/8 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>


            </div>

            <div className="reveal-up reveal-delay-2">
              <IphoneFrame
                src="/images/hero.jpg"
                alt="BoomTown signature seafood dish"
                eyebrow="BoomTown on mobile"
                title="One flow for booking, ordering, and finding your next table."
              />
            </div>
          </div>


        </section>

        <section className="mx-auto hidden max-w-7xl px-4 pb-12 sm:px-6 md:block lg:px-8">
          <div className="grid grid-cols-4 gap-4 rounded-[2rem] border border-white/[0.06] bg-white/[0.01] p-3 shadow-[0_8px_32px_rgba(0,0,0,0.2)] backdrop-blur-md">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative rounded-[1.2rem] border border-transparent px-4 py-5 text-center text-[0.95rem] font-medium text-[var(--color-muted)] transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
              >
                <span className="relative z-10">{item.label}</span>
                <span className="absolute inset-0 z-0 scale-95 rounded-[1.2rem] bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </section>

        <section
          id="spaces"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <SectionHeading
            eyebrow="Why it works"
            title="A premium venue should feel distinct at every hour."
            body="Instead of one generic dining pitch, the page now sells BoomTown in modes: early, social, late, and fast-to-book."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {modeCards.map((card, index) => (
              <FeatureCard
                key={card.index}
                className={`scroll-reveal sr-delay-${index + 1}`}
                index={card.index}
                title={card.title}
                body={card.body}
              />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid gap-4 lg:grid-cols-[1.06fr_0.94fr]">
            <article className="scroll-reveal overflow-hidden rounded-sm border border-white/8 bg-[var(--color-panel)] -rotate-1 shadow-[0_12px_40px_rgba(0,0,0,0.4)]">
              <div className="relative aspect-[16/11]">
                <Image
                  src="/images/web/lounge.jpg"
                  alt="Low-lit lounge interior"
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover transition duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.08),rgba(5,5,5,0.72))]" />
              </div>

              <div className="grid gap-5 px-5 py-6 sm:grid-cols-[0.88fr_1.12fr] sm:px-6 lg:px-8">
                <div>
                  <p className="section-chip">Signature lounge</p>
                  <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
                    A darker room, built for longer evenings.
                  </h3>
                </div>
                <p className="text-sm leading-7 text-[var(--color-muted)]">
                  This is the venue highlight with the most visual pull: low
                  light, richer contrast, and enough atmosphere to make the
                  place feel chosen rather than random. It deserves main-stage
                  treatment in the site flow.
                </p>
              </div>
            </article>

            <div className="grid gap-4 sm:grid-cols-2">
              <article className="scroll-reveal sr-delay-1 overflow-hidden rounded-sm border border-white/8 bg-[var(--color-panel)] rotate-1 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/web/interior.jpg"
                    alt="Warm restaurant table and lamps"
                    fill
                    sizes="(min-width: 640px) 24vw, 100vw"
                    className="object-cover transition duration-700 hover:scale-[1.04]"
                  />
                </div>
                <div className="px-5 py-4">
                  <p className="section-chip">Quiet tables</p>
                </div>
              </article>

              <article className="scroll-reveal sr-delay-2 overflow-hidden rounded-sm border border-white/8 bg-[var(--color-panel)] -rotate-2 shadow-[0_8px_30px_rgba(0,0,0,0.3)] mt-4">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/web/cafe-bar.jpg"
                    alt="Cafe bar at night"
                    fill
                    sizes="(min-width: 640px) 24vw, 100vw"
                    className="object-cover transition duration-700 hover:scale-[1.04]"
                  />
                </div>
                <div className="px-5 py-4">
                  <p className="section-chip">Bar counter</p>
                </div>
              </article>

              <article className="scroll-reveal sr-delay-3 overflow-hidden rounded-sm border border-white/8 bg-[var(--color-panel)] sm:col-span-2 rotate-1 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
                <div className="relative aspect-[16/9]">
                  <Image
                    src="/images/web/seafood.jpg"
                    alt="Seafood plate on a dark platter"
                    fill
                    sizes="(min-width: 640px) 48vw, 100vw"
                    className="object-cover transition duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="grid gap-4 px-5 py-5 sm:grid-cols-[0.84fr_1.16fr] sm:px-6">
                  <div>
                    <p className="section-chip">Menu moment</p>
                    <h3 className="mt-4 text-2xl font-semibold text-white">
                      Big plates should feel as premium as the room.
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-[var(--color-muted)]">
                    The updated visual flow gives food its own spotlight instead
                    of treating it like a supporting detail under the hero.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section aria-label="BoomTown cinematic highlight" className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/web/cafe-bar.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.92),rgba(5,5,5,0.68),rgba(5,5,5,0.82))]" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-28">
            <div className="scroll-reveal">
              <p className="section-label">Night shift</p>
              <h2 className="mt-6 max-w-2xl text-5xl font-semibold leading-[0.92] tracking-[-0.06em] text-white sm:text-6xl">
                The strongest version of BoomTown starts after dark.
              </h2>
            </div>

            <div className="grid gap-4 self-end sm:grid-cols-2">
              <div className="scroll-reveal sr-delay-1 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                <p className="section-chip">Operating window</p>
                <p className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
                  7:00 AM - 12:00 AM
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                  One venue that covers first coffee, late dinner, and after-hours energy.
                </p>
              </div>
              <div className="scroll-reveal sr-delay-2 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                <p className="section-chip">Conversion path</p>
                <p className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
                  Book. Chat. Arrive.
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                  The UX now treats WhatsApp and directions like premium product actions, not buried utilities.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="proof"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <SectionHeading
            eyebrow="Proof in public"
            title="The trust layer is no longer an afterthought."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {proofStats.map((item, index) => (
              <StatCard
                key={item.label}
                className={`scroll-reveal sr-delay-${index + 1}`}
                label={item.label}
                value={item.value}
                suffix={item.suffix}
                note={item.note}
                emphasis
              />
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {trustSignals.map((item, index) => (
              <TrustCard
                key={item.title}
                className={`scroll-reveal sr-delay-${index + 1}`}
                title={item.title}
                body={item.body}
              />
            ))}
          </div>
        </section>

        <section
          id="reserve"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
            <div className="scroll-reveal relative overflow-hidden rounded-sm border border-white/10 p-8 sm:p-10 shadow-[inset_0_0_40px_rgba(0,0,0,0.8),0_20px_50px_rgba(0,0,0,0.6)] min-h-[600px] flex flex-col justify-center">
              <div className="absolute inset-0 z-0">
                <Image
                  src="/images/web/interior.jpg"
                  alt="Restaurant interior"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
              </div>
              <div className="relative z-10">
              <SectionHeading
                eyebrow="Reserve"
                title="Claim your table."
                compact
              />

              <form
                action={requestReservation}
                className="mt-8 grid gap-4 sm:grid-cols-2"
              >
                <label className="sm:col-span-1">
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Full name
                  </span>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="field"
                  />
                </label>

                <label className="sm:col-span-1">
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Phone number
                  </span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    inputMode="tel"
                    placeholder="+234..."
                    className="field"
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Date
                  </span>
                  <input name="date" type="date" required className="field" />
                </label>

                <label>
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Time
                  </span>
                  <input name="time" type="time" required className="field" />
                </label>

                <label>
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Guests
                  </span>
                  <select name="guests" defaultValue="2" className="field">
                    {["1", "2", "3", "4", "5", "6", "8", "10+"].map((guest) => (
                      <option key={guest} value={guest}>
                        {guest}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Occasion
                  </span>
                  <input
                    name="occasion"
                    type="text"
                    placeholder="Date night, birthday, meeting..."
                    className="field"
                  />
                </label>

                <label className="sm:col-span-2">
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Special note
                  </span>
                  <textarea
                    name="note"
                    rows={4}
                    placeholder="Anything the team should know?"
                    className="field min-h-32 rounded-[1.25rem]"
                  />
                </label>

                <div className="sm:col-span-2 pt-2">
                  <SubmitButton />
                </div>
              </form>
              </div>
            </div>

            <div className="scroll-reveal relative overflow-hidden rounded-sm border border-white/10 shadow-[inset_0_0_40px_rgba(0,0,0,0.8),0_20px_50px_rgba(0,0,0,0.6)] flex flex-col">
              <div className="absolute inset-0 z-0">
                <Image
                  src="/images/web/cafe-bar.jpg"
                  alt="BoomTown Bar"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/40 backdrop-blur-[2px]" />
              </div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="p-8 sm:p-10 flex-grow">
                  <SectionHeading
                    eyebrow="Visit & Contact"
                    title="Find us in Port Harcourt."
                    compact
                  />

                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)] mb-3">
                        Channels
                      </p>
                      <div className="space-y-4">
                        {contactCards.map((card) => (
                          <a
                            key={card.label}
                            href={card.href}
                            target={card.href.startsWith("http") ? "_blank" : undefined}
                            rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                            className="group flex flex-col"
                          >
                            <span className="text-sm font-medium text-white transition-colors group-hover:text-[var(--color-accent)]">
                              {card.value}
                            </span>
                            <span className="text-xs text-[var(--color-muted)]">
                              {card.label}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)] mb-3">
                        Details
                      </p>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium text-white">7:00 AM - 12:00 AM</p>
                          <p className="text-xs text-[var(--color-muted)]">Daily hours</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">15c Omerelu Street, Phase 1</p>
                          <p className="text-xs text-[var(--color-muted)]">New GRA, Port Harcourt</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-sm bg-white px-5 py-3 text-sm font-semibold text-[#0a0a0a] transition-all hover:bg-[var(--color-cream)] hover:-translate-y-0.5"
                    >
                      Open in Maps
                    </a>
                    <a
                      href="tel:+2348094000060"
                      className="inline-flex items-center justify-center rounded-sm border border-white/20 bg-black/40 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-white/40 hover:-translate-y-0.5"
                    >
                      Call us
                    </a>
                  </div>
                </div>

                <div className="h-[200px] sm:h-[280px] w-full mt-auto relative z-10 border-t border-white/10">
                  <iframe
                    title="BoomTown Restaurant map"
                    src="https://www.google.com/maps?q=15c%20Omerelu%20Street%20Phase%201%20New%20GRA%20Port%20Harcourt&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0 filter grayscale opacity-70 mix-blend-screen"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="scroll-reveal relative overflow-hidden rounded-sm border border-white/10 bg-[#070707] p-8 sm:p-12 lg:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-center">
            {/* Subtle background glow */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--color-accent)]/10 via-transparent to-transparent opacity-50"></div>

            <div className="relative z-10 mx-auto max-w-3xl flex flex-col items-center">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
                The night is moving
              </p>
              <h2 className="mt-6 text-5xl sm:text-6xl text-white leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Don't leave your evening to chance.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[var(--color-muted)] max-w-xl">
                Tables move fast, especially after 6 PM. Secure your spot now and let us handle the atmosphere, the plates, and the pour.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row justify-center w-full sm:w-auto">
                <a
                  href="#reserve"
                  className="group relative inline-flex items-center justify-center gap-2.5 rounded-sm bg-[var(--color-cream)] px-8 py-4 text-[0.95rem] font-semibold tracking-wide text-[#0a0a0a] transition-all hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,255,255,0.2)]"
                >
                  <span className="relative z-10">Reserve your table</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 transition-transform group-hover:translate-x-1">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2.5 rounded-sm border border-white/10 bg-white/[0.02] px-8 py-4 text-[0.95rem] font-medium tracking-wide text-white transition-all hover:border-white/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-rotate-12 group-hover:text-green-400">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <p className="text-xl font-semibold tracking-[-0.02em] text-white">
                BoomTown
              </p>
              <p className="mt-5 text-sm leading-7 text-[var(--color-muted)]">
                15c Omerelu Street, Phase 1,
                <br />
                New GRA, Port Harcourt,
                <br />
                Rivers State, Nigeria.
              </p>
              <p className="mt-4 text-sm text-[var(--color-muted)]">
                Open daily: 7:00 AM - 12:00 AM
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Navigate
              </p>
              <ul className="mt-5 space-y-3 text-sm text-[var(--color-muted)]">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="transition hover:text-white">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#visit" className="transition hover:text-white">
                    Visit
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Contact
              </p>
              <ul className="mt-5 space-y-3 text-sm text-[var(--color-muted)]">
                <li>
                  <a href="tel:+2348094000060" className="transition hover:text-white">
                    +234 809 400 0060
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${emailAddress}`}
                    className="transition hover:text-white"
                  >
                    boomtownphc@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/boomtownphc/"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    @boomtownphc
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    WhatsApp order
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Ready to go
              </p>
              <p className="mt-5 text-sm leading-7 text-[var(--color-muted)]">
                Get directions, reserve fast, and keep BoomTown on your home screen.
              </p>
              <a
                href="#reserve"
                className="btn-shine mt-5 inline-flex items-center justify-center rounded-2xl bg-[var(--color-cream)] px-5 py-3.5 text-sm font-semibold text-[#101010] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                Book a table
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[var(--color-muted)]">
              © 2026 BoomTown Restaurant and Coffee Shop. All rights reserved.
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[var(--color-muted)] transition hover:text-white"
            >
              15c Omerelu Street, New GRA, Port Harcourt
            </a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-4 bottom-4 z-50 md:hidden">
        <div className="grid grid-cols-4 gap-2 rounded-[1.35rem] border border-white/10 bg-black/82 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          <a
            href="#reserve"
            className="rounded-[1rem] bg-white px-3 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#101010]"
          >
            Book
          </a>
          <a
            href="tel:+2348094000060"
            className="rounded-[1rem] border border-white/8 px-3 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-white"
          >
            Call
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-[1rem] border border-white/8 px-3 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-white"
          >
            Chat
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-[1rem] border border-white/8 px-3 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-white"
          >
            Map
          </a>
        </div>
      </div>
    </div>
  );
}
