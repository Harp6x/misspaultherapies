import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  ChevronRight,
  Compass,
  FileText,
  Flame,
  Globe,
  HeartHandshake,
  HelpCircle,
  Lock,
  Mail,
  MessageCircle,
  NotebookPen,
  Package,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  UserRound,
  Users,
  Video,
} from "lucide-react";
import {
  getAboutPage,
  getAllServices,
  getSiteConfig,
  getTestimonials,
} from "@/lib/data";
import { getAllProducts, getAllWorkshops } from "@/sanity/fetch";
import { breadcrumbJsonLd, buildMetadata, personJsonLd } from "@/lib/seo";
import { urlFor } from "@/sanity/image";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { SocialIcon } from "@/components/SocialIcon";
import { BioTrackedLink } from "@/components/go/BioTrackedLink";
import { BioStickyBar } from "@/components/go/BioStickyBar";

export const revalidate = false;

export const metadata = buildMetadata({
  title: "Book a Free Discovery Call & Quick Links",
  description:
    "Connect with Aishani Paul, RCI-licensed clinical psychologist (M.Phil). Book your free 15-minute online therapy discovery call, message on WhatsApp, explore free self-help tools, and read client stories.",
  path: "/go",
});

const SERVICE_HINTS: Record<string, string> = {
  "individual-therapy": "Anxiety, burnout, stress, overthinking & personal growth",
  "couples-therapy": "Communication, conflict repair & rebuilding emotional closeness",
  "adolescent-therapy": "Academic pressure, identity, mood & teen emotional support",
  "family-therapy": "Healthy boundaries, generational dynamics & conflict resolution",
  "psychological-assessments": "Standardized clinical assessments & diagnostic clarity",
  "nri-abroad": "Culturally attuned online therapy for Indians living abroad",
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "individual-therapy": <UserRound className="text-sage-dark h-4 w-4" />,
  "couples-therapy": <HeartHandshake className="text-terracotta h-4 w-4" />,
  "adolescent-therapy": <Smile className="text-sage-dark h-4 w-4" />,
  "family-therapy": <Users className="text-terracotta h-4 w-4" />,
  "psychological-assessments": <FileText className="text-sage-dark h-4 w-4" />,
  "nri-abroad": <Globe className="text-terracotta h-4 w-4" />,
};

function shortenQuote(text: string, maxLen = 175): string {
  const clean = text.trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}...`;
}

export default async function GoLandingPage() {
  const [config, about, services, testimonials, products, workshops] = await Promise.all([
    getSiteConfig(),
    getAboutPage(),
    getAllServices(),
    getTestimonials(),
    getAllProducts().catch(() => []),
    getAllWorkshops().catch(() => []),
  ]);

  const photoUrl = about.photo
    ? urlFor(about.photo).width(320).height(320).fit("crop").url()
    : null;

  const rawWaDigits = (config.whatsappNumber || "").replace(/\D/g, "");
  const normalizedWaNumber = rawWaDigits.length === 10 ? `91${rawWaDigits}` : rawWaDigits;
  const waUrl = `https://wa.me/${normalizedWaNumber}?text=${encodeURIComponent(
    `Hi Aishani, I came from your bio link and would like to book a free 15-minute discovery call with ${config.name}.`
  )}`;

  const hasDiscovery = config.discoveryCallUrl && !config.discoveryCallUrl.startsWith("[");
  const primaryCallUrl = hasDiscovery ? config.discoveryCallUrl : waUrl;

  const hasPhoneOrWa = Boolean(normalizedWaNumber && !config.whatsappNumber.startsWith("["));
  const hasEmail = Boolean(config.email && !config.email.startsWith("["));

  const socialItems = [
    {
      key: "instagram",
      label: "Instagram",
      sub: `@${config.handle}`,
      href: config.socials.instagram,
    },
    {
      key: "youtube",
      label: "YouTube",
      sub: `@${config.handle}`,
      href: config.socials.youtube,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      sub: config.author,
      href: config.socials.linkedin,
    },
  ].filter((item) => item.href && !item.href.startsWith("["));

  const visibleTestimonials = testimonials.slice(0, 4);
  const freeProductsCount = products.filter((p) => p.priceType === "free").length;
  const featuredServices = services.slice(0, 6);

  const quickTools = [
    {
      href: "/tools/burnout-quiz",
      title: "Burnout Quiz",
      sub: "2-min check",
      icon: <Flame className="text-terracotta h-4 w-4" />,
    },
    {
      href: "/tools/check-in",
      title: "Mood Check-In",
      sub: "Daily clarity",
      icon: <Sparkles className="text-sage-dark h-4 w-4" />,
    },
    {
      href: "/tools/relationship-reflect",
      title: "Relationship Check",
      sub: "Guided prompts",
      icon: <HeartHandshake className="text-terracotta h-4 w-4" />,
    },
    {
      href: "/tools/journal",
      title: "Guided Journal",
      sub: "Private space",
      icon: <NotebookPen className="text-sage-dark h-4 w-4" />,
    },
  ];

  const importantLinks = [
    {
      href: "/guide",
      label: "First Session Guide",
      sub: "Know exactly what happens before you book",
      icon: <Compass className="text-sage-dark h-4 w-4" />,
      show: true,
    },
    {
      href: "/book",
      label: "How to Book a Session",
      sub: "Simple steps for new & returning clients",
      icon: <CalendarCheck className="text-sage-dark h-4 w-4" />,
      show: true,
    },
    {
      href: "/products",
      label: "Digital Guides & Toolkits",
      sub:
        freeProductsCount > 0
          ? `Self-paced worksheets, including ${freeProductsCount} free guides`
          : "Self-paced therapy worksheets & toolkits",
      icon: <Package className="text-terracotta h-4 w-4" />,
      show: config.pageVisibility.products,
    },
    {
      href: "/workshops",
      label: "Live Workshops",
      sub: "Upcoming group sessions & learning events",
      icon: <Video className="text-terracotta h-4 w-4" />,
      show: config.pageVisibility.workshops && workshops.length > 0,
    },
    {
      href: "/blog",
      label: "Mental Health Blog",
      sub: "Evidence-based reads on anxiety, burnout & relationships",
      icon: <BookOpen className="text-sage-dark h-4 w-4" />,
      show: config.pageVisibility.blog,
    },
    {
      href: "/resources",
      label: "Free Therapy Resources",
      sub: "Checklists, worksheets & reading lists",
      icon: <FileText className="text-sage-dark h-4 w-4" />,
      show: config.pageVisibility.resources,
    },
    {
      href: "/about",
      label: `About ${config.author}`,
      sub: "Qualifications, approach & clinical values",
      icon: <ShieldCheck className="text-sage-dark h-4 w-4" />,
      show: true,
    },
    {
      href: "/faq",
      label: "Frequently Asked Questions",
      sub: "Confidentiality, online sessions & how therapy works",
      icon: <HelpCircle className="text-sage-dark h-4 w-4" />,
      show: true,
    },
    {
      href: "/contact",
      label: "Contact & Enquiry Form",
      sub: "Send a private message directly",
      icon: <Mail className="text-terracotta h-4 w-4" />,
      show: true,
    },
    {
      href: "/",
      label: "Visit Full Website",
      sub: "Explore mspaultherapies.in",
      icon: <Globe className="text-sage-dark h-4 w-4" />,
      show: true,
    },
  ].filter((item) => item.show);

  return (
    <div className="bg-cream-dark/60 min-h-screen">
      <SEOJsonLd data={personJsonLd(config)} />
      <SEOJsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Quick Links", href: "/go" },
        ])}
      />

      <div className="bg-cream relative mx-auto min-h-screen max-w-[440px] shadow-[0_0_50px_rgba(62,39,35,0.06)]">
        {/* Warm top ambient wash matching main website palette */}
        <div
          aria-hidden="true"
          className="from-sage/15 via-cream-dark/50 pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b to-transparent"
        />

        <div className="relative px-4 pt-8 pb-24 sm:px-5">
          {/* 1. HERO: Instant Trust Above the Fold */}
          <section className="text-center">
            <div className="relative mx-auto h-24 w-24">
              {photoUrl ? (
                <Image
                  src={photoUrl}
                  alt={`${config.author}, RCI-licensed clinical psychologist`}
                  width={192}
                  height={192}
                  priority
                  className="ring-cream h-24 w-24 rounded-full object-cover object-top shadow-md ring-4"
                />
              ) : (
                <div className="bg-sage ring-cream flex h-24 w-24 items-center justify-center rounded-full font-serif text-3xl font-bold text-white shadow-md ring-4">
                  AP
                </div>
              )}
              <span
                title="Accepting new clients"
                className="ring-cream bg-sage-dark absolute right-0.5 bottom-0.5 flex h-5 w-5 items-center justify-center rounded-full ring-2"
              >
                <ShieldCheck className="h-3 w-3 text-white" />
              </span>
            </div>

            <div className="bg-sage/15 text-sage-dark mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide">
              <span className="bg-sage-dark h-1.5 w-1.5 animate-pulse rounded-full" />
              Online Therapy · Accepting New Clients
            </div>

            <h1 className="text-brown mt-3 font-serif text-3xl font-bold tracking-tight">
              {config.author}
            </h1>
            <p className="text-brown-light mt-1 text-xs font-medium">
              M.Phil Clinical Psychology · RCI Licensed ({config.rciNumber})
            </p>
            <p className="text-muted-foreground mx-auto mt-2.5 max-w-[340px] text-sm leading-relaxed">
              Compassionate, evidence-based online therapy for anxiety, burnout, relationships &amp;
              NRIs. {config.languages.join(" · ")}.
            </p>

            {/* Quick Social Icons in Hero */}
            {socialItems.length > 0 && (
              <div className="mt-4 flex items-center justify-center gap-2.5">
                {socialItems.map((social) => (
                  <BioTrackedLink
                    key={social.key}
                    href={social.href}
                    label={`Hero ${social.label}`}
                    group="hero_socials"
                    external
                    ariaLabel={`Follow ${config.name} on ${social.label}`}
                    className="border-beige-dark text-brown-light hover:border-sage hover:text-sage-dark flex h-9 w-9 items-center justify-center rounded-full border bg-white shadow-xs transition-colors"
                  >
                    <SocialIcon name={social.key} className="h-4 w-4" />
                  </BioTrackedLink>
                ))}
                {hasEmail && (
                  <BioTrackedLink
                    href={`mailto:${config.email}`}
                    label="Hero Email"
                    group="hero_socials"
                    metaEvent="Contact"
                    external
                    ariaLabel={`Email ${config.name}`}
                    className="border-beige-dark text-brown-light hover:border-sage hover:text-sage-dark flex h-9 w-9 items-center justify-center rounded-full border bg-white shadow-xs transition-colors"
                  >
                    <SocialIcon name="email" className="h-4 w-4" />
                  </BioTrackedLink>
                )}
              </div>
            )}

            {/* Primary & Secondary CTAs */}
            <div id="go-hero-ctas" className="mt-6 space-y-2.5">
              <BioTrackedLink
                href={primaryCallUrl}
                label="Hero Free 15-Min Discovery Call"
                group="hero_cta"
                metaEvent="Schedule"
                external
                className="from-sage to-sage-dark flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-5 py-3.5 text-base font-semibold text-white shadow-[0_8px_24px_rgba(107,143,91,0.28)] transition-transform active:scale-[0.99]"
              >
                <CalendarCheck className="h-5 w-5 flex-shrink-0" />
                <span>Book Free 15-Min Discovery Call</span>
                <ArrowRight className="h-4 w-4 flex-shrink-0" />
              </BioTrackedLink>

              {hasPhoneOrWa && (
                <BioTrackedLink
                  href={waUrl}
                  label="Hero WhatsApp Enquiry"
                  group="hero_cta"
                  metaEvent="Contact"
                  external
                  className="border-sage/35 text-brown hover:bg-cream-dark flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border bg-white px-5 py-3 text-sm font-semibold shadow-xs transition-colors active:scale-[0.99]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Ask a Question on WhatsApp
                </BioTrackedLink>
              )}

              <p className="text-muted-foreground flex items-center justify-center gap-1.5 pt-1 text-[11px]">
                <Lock className="text-sage-dark h-3 w-3" />
                100% confidential · No commitment · Next steps discussed on the call
              </p>
            </div>
          </section>

          {/* 2. HOW IT WORKS (3-step friction reducer) */}
          <section className="mt-7 rounded-2xl border border-beige-dark/80 bg-white p-4 shadow-xs">
            <h2 className="text-brown text-center font-serif text-base font-semibold">
              How Starting Therapy Works
            </h2>
            <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="bg-sage/15 text-sage-dark mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold">
                  1
                </div>
                <p className="text-brown mt-1.5 text-xs font-semibold">Free 15-min call</p>
                <p className="text-muted-foreground mt-0.5 text-[10px] leading-snug">
                  Quick chat to see if we fit
                </p>
              </div>
              <div>
                <div className="bg-sage/15 text-sage-dark mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold">
                  2
                </div>
                <p className="text-brown mt-1.5 text-xs font-semibold">Discuss plan</p>
                <p className="text-muted-foreground mt-0.5 text-[10px] leading-snug">
                  Goals, schedule &amp; options
                </p>
              </div>
              <div>
                <div className="bg-terracotta/15 text-terracotta-dark mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold">
                  3
                </div>
                <p className="text-brown mt-1.5 text-xs font-semibold">Begin sessions</p>
                <p className="text-muted-foreground mt-0.5 text-[10px] leading-snug">
                  Private 1-on-1 video calls
                </p>
              </div>
            </div>
          </section>

          {/* 3. SERVICES (NO fees shown, outcome-focused) */}
          {featuredServices.length > 0 && (
            <section className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-brown font-serif text-lg font-bold">How I Can Help</h2>
                <BioTrackedLink
                  href="/services"
                  label="All Services Link"
                  group="services"
                  className="text-sage-dark text-xs font-semibold hover:underline"
                >
                  View all
                </BioTrackedLink>
              </div>
              <div className="space-y-2">
                {featuredServices.map((service) => (
                  <BioTrackedLink
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    label={service.title}
                    group="services"
                    className="border-beige-dark/80 hover:border-sage group flex min-h-[56px] items-center gap-3 rounded-2xl border bg-white px-3.5 py-3 shadow-xs transition-colors"
                  >
                    <div className="bg-cream flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl">
                      {SERVICE_ICONS[service.slug] ?? (
                        <Sparkles className="text-sage-dark h-4 w-4" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-brown text-sm font-semibold">{service.title}</p>
                      <p className="text-muted-foreground line-clamp-1 text-xs">
                        {SERVICE_HINTS[service.slug] ?? service.description}
                      </p>
                    </div>
                    <ChevronRight className="text-muted-foreground group-hover:text-sage-dark h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </BioTrackedLink>
                ))}
              </div>
            </section>
          )}

          {/* 4. REAL CLIENT STORIES (Horizontal Swipe Carousel) */}
          {visibleTestimonials.length > 0 && (
            <section className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-brown font-serif text-lg font-bold">What Clients Say</h2>
                <span className="text-muted-foreground text-[11px]">Swipe &rarr;</span>
              </div>
              <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-5 sm:px-5">
                {visibleTestimonials.map((item, idx) => (
                  <figure
                    key={`${item.name}-${idx}`}
                    className="border-beige-dark/80 flex w-[82%] flex-shrink-0 snap-start flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs"
                  >
                    <div>
                      <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                        {Array.from({ length: item.rating ?? 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="fill-terracotta text-terracotta h-3.5 w-3.5"
                          />
                        ))}
                      </div>
                      <blockquote className="text-brown-light mt-2.5 text-xs leading-relaxed">
                        &ldquo;{shortenQuote(item.quote)}&rdquo;
                      </blockquote>
                    </div>
                    <figcaption className="mt-3 border-t border-beige pt-2.5">
                      <p className="text-brown text-xs font-semibold">{item.name}</p>
                      <p className="text-muted-foreground line-clamp-1 text-[11px]">
                        {item.context}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* 5. FREE SELF-HELP TOOLS (Warmth ladder for hesitant followers) */}
          <section className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-brown font-serif text-lg font-bold">
                Not Ready to Talk Yet?
              </h2>
              <BioTrackedLink
                href="/tools"
                label="All Free Tools"
                group="tools"
                className="text-sage-dark text-xs font-semibold hover:underline"
              >
                All tools
              </BioTrackedLink>
            </div>
            <p className="text-muted-foreground mb-3 text-xs">
              Try these free, private self-help tools right on your phone:
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {quickTools.map((tool) => (
                <BioTrackedLink
                  key={tool.href}
                  href={tool.href}
                  label={tool.title}
                  group="tools"
                  className="border-beige-dark/80 hover:border-sage flex min-h-[76px] flex-col justify-between rounded-2xl border bg-white p-3.5 shadow-xs transition-colors"
                >
                  <div className="bg-cream flex h-8 w-8 items-center justify-center rounded-lg">
                    {tool.icon}
                  </div>
                  <div className="mt-2">
                    <p className="text-brown text-xs font-semibold">{tool.title}</p>
                    <p className="text-muted-foreground text-[11px]">{tool.sub}</p>
                  </div>
                </BioTrackedLink>
              ))}
            </div>
          </section>

          {/* 6. ALL IMPORTANT LINKS */}
          <section className="mt-8">
            <h2 className="text-brown mb-3 font-serif text-lg font-bold">Important Links</h2>
            <div className="space-y-2">
              {importantLinks.map((item) => (
                <BioTrackedLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  group="important_links"
                  className="border-beige-dark/80 hover:border-sage group flex min-h-[54px] items-center gap-3 rounded-2xl border bg-white px-3.5 py-3 shadow-xs transition-colors"
                >
                  <div className="bg-cream flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-brown text-sm font-semibold">{item.label}</p>
                    <p className="text-muted-foreground line-clamp-1 text-xs">{item.sub}</p>
                  </div>
                  <ChevronRight className="text-muted-foreground group-hover:text-sage-dark h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
                </BioTrackedLink>
              ))}
            </div>
          </section>

          {/* 7. PROMINENT SOCIALS */}
          {socialItems.length > 0 && (
            <section className="mt-8">
              <h2 className="text-brown mb-3 font-serif text-lg font-bold">
                Follow {config.name}
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {socialItems.map((social) => (
                  <BioTrackedLink
                    key={social.key}
                    href={social.href}
                    label={`Follow ${social.label}`}
                    group="footer_socials"
                    external
                    className="border-beige-dark/80 hover:border-sage flex min-h-[78px] flex-col items-center justify-center rounded-2xl border bg-white px-2 py-3 text-center shadow-xs transition-colors"
                  >
                    <div className="bg-cream text-brown flex h-8 w-8 items-center justify-center rounded-full">
                      <SocialIcon name={social.key} className="h-4 w-4" />
                    </div>
                    <span className="text-brown mt-1.5 text-xs font-semibold">{social.label}</span>
                    <span className="text-muted-foreground line-clamp-1 text-[10px]">
                      {social.sub}
                    </span>
                  </BioTrackedLink>
                ))}
              </div>
            </section>
          )}

          {/* 8. BOTTOM CONVERSION CARD */}
          <section className="bg-cream-dark border-beige-dark/80 mt-8 rounded-2xl border p-5 text-center">
            <p className="text-terracotta-dark text-[11px] font-semibold tracking-wider uppercase">
              Ready when you are
            </p>
            <h2 className="text-brown mt-1 font-serif text-xl font-bold">
              Take the first step privately.
            </h2>
            <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
              Book a free 15-minute discovery call to talk through what you&apos;re carrying, ask
              any questions, and explore working together.
            </p>
            <BioTrackedLink
              href={primaryCallUrl}
              label="Bottom Free 15-Min Discovery Call"
              group="bottom_cta"
              metaEvent="Schedule"
              external
              className="from-sage to-sage-dark mt-4 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Free 15-Min Discovery Call
            </BioTrackedLink>
          </section>

          {/* 9. CRISIS & MINIMAL LEGAL FOOTER */}
          <footer className="mt-7 text-center">
            <BioTrackedLink
              href="/emergency-resources"
              label="Emergency Helplines"
              group="footer_legal"
              className="text-terracotta-dark inline-block text-xs font-medium underline underline-offset-2"
            >
              In crisis right now? View emergency helplines
            </BioTrackedLink>
            <div className="text-muted-foreground mt-3 flex items-center justify-center gap-3 text-[11px]">
              <BioTrackedLink href="/privacy-policy" label="Privacy Policy" group="footer_legal">
                Privacy
              </BioTrackedLink>
              <span>·</span>
              <BioTrackedLink
                href="/terms-consent-cancellation"
                label="Terms & Consent"
                group="footer_legal"
              >
                Terms &amp; Consent
              </BioTrackedLink>
            </div>
            <p className="text-muted-foreground/80 mt-2 text-[11px]">
              &copy; {new Date().getFullYear()} {config.name}
            </p>
          </footer>
        </div>

        {/* Scroll-triggered bottom CTA bar */}
        <BioStickyBar discoveryCallUrl={primaryCallUrl} whatsappUrl={waUrl} />
      </div>
    </div>
  );
}
