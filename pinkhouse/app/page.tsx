import { SITE, formatTime } from "@/config/site";
import { SERVICES } from "@/data/services";
import { REVIEWS } from "@/data/reviews";
import { GALLERY } from "@/data/gallery";
import { en as t } from "@/content/en";
import { Badge } from "@/components/Badge";
import { Photo, TbdBadge } from "@/components/Placeholder";
import { JsonLd } from "@/components/JsonLd";
import { RequestForm } from "@/components/RequestForm";
import { Hero } from "@/components/HeroPicker";
import { ServiceMenu } from "@/components/ServiceMenu";
import { MobileMenu } from "@/components/MobileMenu";
import {
  ArrowIcon, CalendarIcon, CarIcon, InstagramIcon, PhoneIcon, PinIcon, StarIcon, ThreadsIcon,
} from "@/components/Icons";

const BASE = "/pinkhouse";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const bookIsExternal = SITE.BOOKING_URL.startsWith("http");
const bookExt = bookIsExternal ? ext : {};

/* Section header: rule, mono number on the left, big title, link on the right */
function Head({ label, title, link }: { label: string; title: string; link?: { href: string; text: string; external?: boolean; desktopOnly?: boolean } }) {
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div>
          <p className="mono text-pink-700">{label}</p>
          <h2 className="mt-3 font-serif text-[2.4rem] font-medium leading-[1] tracking-tight sm:text-6xl">{title}</h2>
        </div>
        {link && (
          <a href={link.href} {...(link.external ? ext : {})} className={`mono items-center gap-1.5 self-start border-b border-ink pb-0.5 hover:text-pink-700 sm:mb-2 sm:inline-flex sm:self-end ${link.desktopOnly ? "hidden" : "inline-flex"}`}>
            {link.text} <ArrowIcon className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

function Price({ price }: { price: number | null }) {
  return price === null ? <TbdBadge>{t.services.from} {t.services.tbd}</TbdBadge> : <>{t.services.from} ${price}</>;
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <JsonLd />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-cream focus:px-4 focus:py-2">
        Skip to content
      </a>

      {/* ───── Top bar ───── */}
      <header className="sticky top-0 z-40 border-b border-pink-200/70 bg-pink-50/85 backdrop-blur-md">
        <div className="relative mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5" aria-label={`${SITE.name}, back to top`}>
            <Badge size={44} />
            <span className="font-serif text-lg font-medium leading-none tracking-[0.14em] text-pink-700">PINK HOUSE</span>
          </a>
          <nav aria-label="Main" className="mono hidden items-center gap-8 lg:flex">
            <a href="#services" className="hover:text-pink-700">Services</a>
            <a href="#find-us" className="hover:text-pink-700">Find us</a>
            <a href="#gallery" className="hover:text-pink-700">Gallery</a>
            <a href="#visit" className="hover:text-pink-700">Hours</a>
          </nav>
          <MobileMenu links={[{ href: "#services", label: "Services" }, { href: "#find-us", label: "Find us" }, { href: "#gallery", label: "Gallery" }, { href: "#visit", label: "Hours" }]} />
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ───── Hero ───── */}
        <section id="top" className="pb-20 pt-8 sm:pb-28 sm:pt-12">
          <Hero sets={GALLERY} prefix={BASE}>
            <h1 className="font-serif text-[2.6rem] font-medium leading-[0.98] tracking-tight sm:text-6xl">
              {t.hero.line1}
            </h1>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={SITE.BOOKING_URL} {...bookExt} className="mono flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 text-paper hover:bg-pink-700">
                <CalendarIcon className="h-4 w-4" /> {t.hero.book}
              </a>
              <a href={SITE.phoneHref} className="mono flex h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink px-7 hover:border-pink-700 hover:text-pink-700">
                <PhoneIcon className="h-4 w-4" /> {SITE.phone}
              </a>
            </div>
            <p className="mono mt-5 flex flex-wrap items-center gap-x-2 text-ink-soft">
              <StarIcon className="h-3.5 w-3.5 text-pink-500" /> {SITE.rating.value} {t.hero.trust} ({SITE.rating.count}) · {t.hero.walkins}
            </p>
          </Hero>
        </section>

        {/* ───── Menu ───── */}
        <section id="services" className="band-soft py-20 sm:py-28">
          <Head label={t.services.label} title={t.services.title} link={{ href: SITE.BOOKING_URL, text: t.nav.book, external: bookIsExternal, desktopOnly: true }} />
          <ServiceMenu groups={SERVICES} prefix={BASE} from={t.services.from} tbd={t.services.tbd} />
          <a href={SITE.BOOKING_URL} {...bookExt} className="mono mt-10 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-7 text-paper hover:bg-pink-700 sm:hidden">
            <CalendarIcon className="h-4 w-4" /> {t.hero.book}
          </a>
        </section>

        {/* ───── Find us ───── */}
        <section id="find-us" className="py-20 sm:py-28">
          <Head label={t.findUs.label} title={t.findUs.title} />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href={SITE.mapsUrl} {...ext} className="flex items-start gap-4 rounded-3xl bg-cream p-5 ring-1 ring-pink-200 transition hover:ring-pink-500">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-pink-700 text-white"><PinIcon className="h-6 w-6" /></span>
              <span>
                <span className="block text-lg font-semibold leading-snug">{t.findUs.where}</span>
                <span className="mt-1 block text-sm text-ink-soft">{SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}</span>
              </span>
            </a>
            <div className="flex items-start gap-4 rounded-3xl bg-cream p-5 ring-1 ring-pink-200">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-pink-700 text-white"><CarIcon className="h-6 w-6" /></span>
              <span>
                <span className="block text-lg font-semibold leading-snug">{t.findUs.parkingTitle}</span>
                <span className="mt-1 block text-sm text-ink-soft">In the CityCenter Mall garage</span>
              </span>
            </div>
          </div>

          <h3 className="mt-14 font-serif text-3xl font-medium">{t.findUs.stepsTitle}</h3>
          <ol className="mt-6 grid gap-5 sm:grid-cols-3">
            {t.findUs.steps.map((s, i) => (
              <li key={s.title} className="overflow-hidden rounded-3xl bg-cream ring-1 ring-pink-200">
                <Photo src={s.photo} alt={s.alt} label={`find-us-${i + 1}.jpg`} className="aspect-[4/3] w-full object-top" />
                <div className="flex gap-4 p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-dotted border-pink-500 text-base font-semibold text-pink-700">{i + 1}</span>
                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 overflow-hidden rounded-3xl ring-1 ring-pink-200">
            <iframe
              title="Map to Pink House Nail Spa at CityCenter Mall"
              src={SITE.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-72 w-full border-0 sm:h-96"
            />
          </div>
          <a href={SITE.mapsUrl} {...ext} className="mono mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-7 text-paper hover:bg-pink-700 sm:inline-flex sm:w-auto">
            <PinIcon className="h-4 w-4" /> {t.findUs.cta}
          </a>
        </section>

        {/* ───── Gallery ───── */}
        <section id="gallery" className="band-soft py-20 sm:py-28">
          <Head label={t.gallery.label} title={t.gallery.title} />
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 sm:gap-4">
            {GALLERY.map((p, i) => (
              <li key={p.src} className={i >= 6 ? "hidden sm:block" : ""}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${BASE}${p.src}`} alt={p.alt} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-xl object-cover" />
                <div className="rule mt-3 flex items-baseline justify-between gap-2 pt-2">
                  <span className="truncate font-semibold">{p.name}</span>
                </div>
              </li>
            ))}
          </ul>
          <a href={SITE.socials.instagram.url} {...ext} className="mono mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-ink px-7 hover:border-pink-700 hover:text-pink-700 sm:w-auto sm:inline-flex">
            <InstagramIcon className="h-4 w-4" /> {t.gallery.more}
          </a>
        </section>

        {/* ───── Why: three tall cards ───── */}
        <section className="py-20 sm:py-28">
          <Head label={t.why.label} title={t.why.title} />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="relative flex min-h-[26rem] flex-col overflow-hidden rounded-2xl bg-pink-300 p-6">
              <Photo src="/images/salon-interior.webp" alt="Pink manicure station inside the Pink House studio" label="salon-interior.jpg" className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-b from-pink-800/90 via-pink-700/40 to-transparent" />
              <div className="relative text-white">
                <p className="mono">{t.why.cards[0].kicker}</p>
                <h3 className="mt-3 font-serif text-4xl font-medium leading-[0.95]">{t.why.cards[0].title}</h3>
                <p className="mt-3 max-w-[16rem] text-sm">{t.why.cards[0].body}</p>
              </div>
            </article>
            <article className="flex min-h-[26rem] flex-col rounded-2xl bg-ink p-6 text-paper">
              <p className="mono text-pink-300">{t.why.cards[1].kicker}</p>
              <h3 className="mt-3 font-serif text-4xl font-medium leading-[0.95]">{t.why.cards[1].title}</h3>
              <p className="mt-3 text-sm text-paper/80">{t.why.cards[1].body}</p>
              <ol className="mb-6 mt-6 space-y-2">
                {SERVICES[0].items.map((s, i) => (
                  <li key={s.name} className="flex items-center gap-3 rounded-lg border border-paper/15 px-3 py-2.5">
                    <span className="mono text-paper/60">0{i + 1}</span>
                    <span className="font-semibold">{s.name}</span>
                  </li>
                ))}
              </ol>
              <a href={SITE.BOOKING_URL} {...bookExt} className="mono mt-auto self-start rounded-full bg-paper px-5 py-3 text-ink hover:bg-pink-100">{t.nav.book}</a>
            </article>
            <article className="relative flex min-h-[26rem] flex-col overflow-hidden rounded-2xl bg-pink-100 p-6">
              <Photo src="/images/find-us-1.webp" alt="CityCenter on 6th parking garage entrance" label="parking.jpg" className="absolute inset-x-0 bottom-0 h-1/2 w-full" />
              <div className="relative">
                <p className="mono text-pink-700">{t.why.cards[2].kicker}</p>
                <h3 className="mt-3 font-serif text-4xl font-medium leading-[0.95]">{t.why.cards[2].title}</h3>
                <p className="mt-3 text-sm text-ink-soft">{t.why.cards[2].body}</p>
              </div>
            </article>
          </div>
        </section>

        {/* ───── Reviews ───── */}
        <section id="reviews" className="band-soft py-20 sm:py-28">
          <Head label={t.reviews.label} title={t.reviews.title} link={{ href: SITE.reviewsUrl, text: t.reviews.all, external: true }} />
          <ul className="mt-6">
            {REVIEWS.map((r, i) => (
              <li key={i} className="hair grid gap-2 py-5 sm:grid-cols-[10rem_1fr_12rem] sm:gap-6">
                <span className="flex pt-2 text-pink-500" aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, k) => <StarIcon key={k} className="h-3.5 w-3.5" />)}
                </span>
                <blockquote className="text-lg leading-relaxed">“{r.quote}”</blockquote>
                <span className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="mono text-ink-soft">{r.name}</span>
                  {r.placeholder && <TbdBadge>{t.reviews.placeholder}</TbdBadge>}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* ───── Visit ───── */}
        <section id="visit" className="py-20 sm:py-28">
          <Head label={t.visit.label} title={t.visit.title} />
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <div className="flex items-center justify-between pb-2">
                <span className="mono text-ink-soft">Hours</span>
                {SITE.hours.tbd && <TbdBadge>{t.visit.hoursTbd}</TbdBadge>}
              </div>
              <table className="w-full text-left">
                <caption className="sr-only">Weekly hours</caption>
                <tbody>
                  {SITE.hours.days.map((d) => (
                    <tr key={d.day} className="hair">
                      <th scope="row" className="py-3 font-semibold">{d.day}</th>
                      <td className="mono py-3 text-right text-ink-soft">{formatTime(d.open)} – {formatTime(d.close)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col">
              {[
                { k: "Phone", v: SITE.phone, href: SITE.phoneHref, icon: <PhoneIcon className="h-5 w-5" />, external: false, sub: "" },
                { k: "Address", v: `${SITE.address.street}, ${SITE.address.city}`, sub: `${SITE.address.mall}, ${SITE.address.floor}`, href: SITE.mapsUrl, icon: <PinIcon className="h-5 w-5" />, external: true },
                { k: "Instagram", v: SITE.socials.instagram.handle, href: SITE.socials.instagram.url, icon: <InstagramIcon className="h-5 w-5" />, external: true, sub: "" },
                { k: "Threads", v: SITE.socials.threads.handle, href: SITE.socials.threads.url, icon: <ThreadsIcon className="h-5 w-5" />, external: true, sub: "" },
              ].map((r) => (
                <a key={r.k} href={r.href} {...(r.external ? ext : {})} className="hair group grid grid-cols-[6rem_1fr_auto] items-center gap-3 py-4 hover:text-pink-700">
                  <span className="mono text-ink-soft">{r.k}</span>
                  <span>
                    <span className="block text-lg font-semibold">{r.v}</span>
                    {r.sub && <span className="block text-sm text-ink-soft">{r.sub}</span>}
                  </span>
                  <span className="text-ink-soft group-hover:text-pink-700">{r.icon}</span>
                </a>
              ))}
              <p className="hair flex flex-wrap gap-2 pt-4">
                {SITE.attributes.map((a) => (
                  <span key={a} className="mono rounded-full border border-ink/20 px-3 py-1.5">{a}</span>
                ))}
              </p>
            </div>
          </div>
          {SITE.ENABLE_REQUEST_FORM && <RequestForm />}
        </section>
      </main>

      {/* ───── Footer: big wordmark ───── */}
      <footer className="mx-auto max-w-6xl px-4 pb-28 sm:px-6 lg:pb-10">
        <div className="rule pt-8">
          <p className="whitespace-nowrap font-serif text-[19vw] font-medium leading-[0.85] tracking-tighter text-pink-700 lg:text-[12.5rem]" aria-hidden="true">
            Pink House
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="mono text-ink-soft">© {year} {SITE.name} · {SITE.address.neighborhood}, LA</p>
            {SITE.credit && (
              <p className="mono text-ink-soft">
                {t.footer.websiteBy} <a href={SITE.credit.url} {...ext} className="border-b border-ink/40 hover:text-pink-700">{SITE.credit.name}</a>
              </p>
            )}
          </div>
        </div>
      </footer>

      {/* ───── Mobile action bar ───── */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 px-4 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a href={SITE.phoneHref} className="mono flex h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink"><PhoneIcon className="h-4 w-4" /> {t.nav.call}</a>
          <a href={SITE.BOOKING_URL} {...bookExt} className="mono flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-paper"><CalendarIcon className="h-4 w-4" /> {t.nav.book}</a>
        </div>
      </div>
    </>
  );
}
