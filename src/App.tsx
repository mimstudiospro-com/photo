import { heroPlate, workPlates } from "./data/plates";
import { photographyGroups } from "./data/photography";
import AccountControl from "./components/AccountControl";
import Reveal from "./components/Reveal";

/**
 * Photography — Hiram's photography portfolio, ported verbatim from the
 * main site's /photography page: one dark page — hero, About, Skills,
 * Work, Education, Writing, Speaking, Contact — with a thin vertical
 * nav down the right edge. The 49 new photographs render in color on
 * the dark page; the Atomic Catastrophe plates stay grayscale.
 *
 * The page is deliberately a coming-soon page: Hiram has photographed
 * in Rome, Paris and other destinations, and he builds photo
 * collections — complete series around one idea, like Atomic
 * Catastrophe — for people who want one of their own. No biography,
 * career, education or speaking history is invented here; those
 * sections say "coming soon" until Hiram fills them in.
 *
 * Two adaptations for this standalone site (no invented content):
 * - "See Atomic Catastrophe" links point at the Fine Art store on the
 *   main site (https://mimstudiospro.com/fine-art).
 * - "Book a consultation" is a link to the studio's contact page on
 *   the main site — the booking dialog itself lives there.
 */

const FINE_ART_URL = "https://mimstudiospro.com/fine-art";
const CONTACT_URL = "https://mimstudiospro.com/contact";
const MAIN_SITE_URL = "https://mimstudiospro.com";

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "writing", label: "Writing" },
  { id: "speaking", label: "Speaking" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header — slim dark bar, like the main site's nav, with the
          section anchors and a link back to the main site. */}
      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="text-sm font-semibold tracking-tight">
            Photography
          </a>
          <nav className="flex items-center gap-5 text-sm text-white/70">
            <a href="#about" className="hidden hover:text-white sm:inline">
              About
            </a>
            <a href="#work" className="hover:text-white">
              Work
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
            <a href={MAIN_SITE_URL} className="hidden hover:text-white md:inline">
              mimstudiospro.com ↗
            </a>
            <AccountControl />
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Right-edge vertical nav, like the reference page. */}
        <nav
          aria-label="Photography sections"
          className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 min-[1400px]:flex"
        >
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Hero */}
        <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-16 md:grid-cols-2 md:px-8 md:pt-24">
          <Reveal className="flex flex-col justify-center">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-400">
              Hiram — Photography
            </p>
            <h1 className="headline mt-6 text-5xl leading-[1.05] md:text-7xl">
              Photography from around the world.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-400">
              Rome. Paris. Destinations around the world. New photographs below — white sand
              dunes, Valencia, and portraits. The full portfolio is still on its way.
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-neutral-500">
              New work below
            </p>
          </div>
          </Reveal>
          <Reveal delayMs={90}>
          <figure>
            <img
              src={heroPlate.image}
              alt={heroPlate.title}
              width={1080}
              height={1350}
              className="aspect-[4/5] w-full object-cover grayscale"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
              {heroPlate.title} — Atomic Catastrophe
            </figcaption>
          </figure>
          </Reveal>
        </section>

        {/* About */}
        <section id="about" className="border-t border-neutral-800">
          <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
              About
            </p>
            <blockquote className="mt-8 max-w-3xl text-3xl leading-snug md:text-5xl md:leading-tight">
              “I photograph places the way they stay with you — Rome, Paris, and everywhere the
              light asks you to stop.”
            </blockquote>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-400">
              Hiram photographs in Rome, Paris and destinations around the world. This page is
              coming soon — the full story, and the full portfolio, will live here.
            </p>
          </div>
          </Reveal>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-neutral-800">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
              Skills
            </p>
            <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {[
                {
                  title: "Destination photography",
                  body: "Rome, Paris, and destinations around the world.",
                },
                {
                  title: "Photo collections",
                  body: "A complete series built around one idea — like Atomic Catastrophe, 59 photographs, one irreversible moment.",
                },
                {
                  title: "Portraits",
                  body: "People, in the places that made them.",
                },
                {
                  title: "More coming soon",
                  body: "The full list of skills and services will live here.",
                },
              ].map((skill, skillIndex) => (
                <li key={skill.title} className="border-t border-neutral-800 pt-6">
                  <Reveal delayMs={skillIndex * 60}>
                    <h3 className="text-xl font-medium">{skill.title}</h3>
                    <p className="mt-2 leading-relaxed text-neutral-400">{skill.body}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="border-t border-neutral-800">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
              Work
            </p>
            <h2 className="mt-8 max-w-3xl text-3xl leading-snug md:text-5xl md:leading-tight">
              Selected work.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">
              For now, see Atomic Catastrophe — a complete collection of 59 original photographs.
            </p>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {workPlates.map((plate, plateIndex) => (
                <Reveal key={plate.n} delayMs={plateIndex * 70}>
                <figure>
                  <img
                    src={plate.image}
                    alt={plate.title}
                    width={800}
                    height={1000}
                    className="aspect-[4/5] w-full object-cover grayscale"
                    loading="lazy"
                  />
                  <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
                    No. {plate.n} — {plate.title}
                  </figcaption>
                </figure>
                </Reveal>
              ))}
            </div>
            <div className="mt-10">
              <a
                href={FINE_ART_URL}
                className="inline-block border border-white px-6 py-3 text-sm uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black"
              >
                See Atomic Catastrophe
              </a>
            </div>

            {/* New work — 49 photographs, in color on the dark page. No
                captions: nothing is titled, dated, or attributed to anyone. */}
            <Reveal>
            <div className="mt-20">
              <h3 className="text-2xl font-medium md:text-3xl">New work</h3>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-400">
                White sand dunes, Valencia, and portraits — new photographs, shown as they were
                taken.
              </p>
            </div>
            </Reveal>
            {photographyGroups.map((group) => (
              <div key={group.id} className="mt-16">
                <Reveal>
                  <h3 className="text-xl font-medium">{group.title}</h3>
                  <p className="mt-2 text-neutral-400">
                    {group.intro}{" "}
                    <span className="text-neutral-500">{group.photos.length} photographs</span>
                  </p>
                </Reveal>
                <div className="mt-8 columns-2 gap-6 md:columns-3">
                  {group.photos.map((photo, index) => (
                    <figure key={`${group.id}-${index}`} className="mb-6 break-inside-avoid">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        className="h-auto w-full"
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education / Writing / Speaking — coming soon, nothing invented. */}
        {[
          { id: "education", title: "Education" },
          { id: "writing", title: "Writing" },
          { id: "speaking", title: "Speaking" },
        ].map((section) => (
          <section key={section.id} id={section.id} className="border-t border-neutral-800">
            <Reveal>
            <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
                {section.title}
              </p>
              <p className="mt-8 max-w-2xl text-2xl leading-snug text-neutral-400 md:text-3xl">
                Coming soon.
              </p>
            </div>
            </Reveal>
          </section>
        ))}

        {/* Contact — your own photo collection. */}
        <section id="contact" className="border-t border-neutral-800">
          <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
              Contact
            </p>
            <h2 className="mt-8 max-w-3xl text-3xl leading-snug md:text-5xl md:leading-tight">
              Want a photo collection of your own?
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">
              A complete series built around one idea — your place, your people, your story — the
              way Atomic Catastrophe was built. Talk it through with the studio.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={CONTACT_URL}
                className="w-full border border-white bg-white px-6 py-3 text-center text-sm uppercase tracking-[0.2em] text-black hover:opacity-90 sm:w-auto"
              >
                Book a consultation
              </a>
              <a
                href={FINE_ART_URL}
                className="inline-block w-full border border-white px-6 py-3 text-center text-sm uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black sm:w-auto"
              >
                See Atomic Catastrophe
              </a>
            </div>
          </div>
          </Reveal>
        </section>
        {/* Privacy */}
        <section id="privacy" className="border-t border-neutral-800">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
              Privacy
            </p>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-neutral-400">
              <p>
                This is a photography portfolio by mimstudiospro. Viewing it needs no
                account and there is nothing to buy on this site. Sign-in is optional:
                if you sign in with Google or email, the authentication provider
                (Supabase, using the main mimstudiospro.com account system) processes
                your account details to keep you signed in; this site stores only the
                session in your browser.
              </p>
              <p>
                The companies that host and deliver the site may process technical data, such
                as IP addresses and request logs, to serve the pages and keep them secure. If
                you follow a link to mimstudiospro.com — for the Fine Art store or to book a
                consultation — that site&apos;s own privacy terms apply there.
              </p>
              <p>
                Questions? Email{" "}
                <a
                  href="mailto:hello@mimstudiospro.com"
                  className="text-white underline underline-offset-4"
                >
                  hello@mimstudiospro.com
                </a>
                .
              </p>
              <p className="text-sm text-neutral-500">Last updated December 10, 2026.</p>
            </div>
          </div>
        </section>

        {/* Terms */}
        <section id="terms" className="border-t border-neutral-800">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
              Terms
            </p>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-neutral-400">
              <p>
                The photographs and writing on this portfolio belong to mimstudiospro or their
                respective owners. Viewing the work here does not grant a licence to copy,
                download for reuse, sell, or republish it; prints, downloads, and licences are
                arranged through the Fine Art store or by contacting the studio.
              </p>
              <p>
                You may link to this page. Do not use the site unlawfully or interfere with
                its operation. Sections marked &ldquo;coming soon&rdquo; are placeholders, not
                claims about education, writing, or speaking history.
              </p>
              <p>
                The portfolio is provided as-is, without warranties. To the extent allowed by
                law, mimstudiospro is not liable for losses arising from use of the site or
                from it being unavailable. These terms may be updated; the date below will
                change when they are.
              </p>
              <p>
                Questions? Email{" "}
                <a
                  href="mailto:hello@mimstudiospro.com"
                  className="text-white underline underline-offset-4"
                >
                  hello@mimstudiospro.com
                </a>
                .
              </p>
              <p className="text-sm text-neutral-500">Last updated December 10, 2026.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-800 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 md:px-8">
          <p className="text-sm text-white">
            <span className="font-semibold">Photography</span>
            <span className="text-neutral-400">
              {" "}
              — Photography from around the world.
            </span>
          </p>
          <nav className="flex items-center gap-4 text-sm text-neutral-400">
            <a href="#privacy" className="hover:text-white">
              Privacy
            </a>
            <a href="#terms" className="hover:text-white">
              Terms
            </a>
            <span>© {new Date().getFullYear()} mimstudiospro</span>
          </nav>
        </div>
      </footer>
    </div>
  );
}
