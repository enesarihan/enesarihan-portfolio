import Image from "next/image";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassButtonGroup, GlassButtonGroupItem } from "@/components/liquid-glass/glass-button-group";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import Clock from "@/components/Clock";
import CopyEmail from "@/components/CopyEmail";
import Logo, { TechList } from "@/components/Logo";
import { apps, channels, earlierWork, education, experience, profile, skills, type App } from "@/lib/content";

const storeName = { "app-store": "App Store", "google-play": "Google Play" } as const;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <About />
        <Apps />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <header id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink px-4 pb-6 pt-4 sm:px-6">
      <div className="meta relative z-20 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="font-medium">Enes Sarıhan/</span>
        <span className="hidden text-paper/70 sm:inline">{profile.location}</span>
        <nav aria-label="Sections" className="flex gap-4 md:mx-auto">
          <a href="#apps" className="hover:text-paper/70">Apps/</a>
          <a href="#experience" className="hover:text-paper/70">Experience/</a>
          <a href="#contact" className="hover:text-paper/70">Contact/</a>
        </nav>
        <span className="hidden text-paper/70 md:inline">
          <Clock />
        </span>
        <GlassButton asChild material="tinted" size="sm" className="ml-auto bg-paper text-ink md:ml-0">
          <a href="#contact">Let&apos;s talk</a>
        </GlassButton>
      </div>

      <h1 className="display relative z-0 mt-[9svh] text-center text-[21vw] md:mt-[14svh] md:whitespace-nowrap md:text-[13.2vw]">
        <span className="block md:inline">Enes</span> <span className="block md:inline">Sarıhan</span>
      </h1>

      {/* The cutout stands in front of the name, feet on the bottom edge, like a poster. */}
      <div className="relative z-10 -mt-[12vw] h-[64svh] md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:h-[78svh]">
        <Image
          src="/img/enes.png"
          alt="Enes Sarıhan, standing with his hands in his pockets"
          width={702}
          height={1100}
          priority
          sizes="(min-width: 768px) 50vh, 80vw"
          className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2"
        />
        <GlassButtonGroup
          aria-label="Profiles"
          material="clear"
          className="absolute bottom-[22%] left-1/2 -translate-x-1/2"
        >
          <GlassButtonGroupItem asChild>
            <a href={profile.github} {...ext}>GitHub</a>
          </GlassButtonGroupItem>
          <GlassButtonGroupItem asChild>
            <a href={profile.linkedin} {...ext}>LinkedIn</a>
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>

      <div className="relative z-20 mt-6 grid gap-4 text-sm sm:grid-cols-2 sm:items-end md:mt-auto">
        <p className="max-w-[17rem] text-paper/80">
          {profile.role}. I build web and mobile products from the database to the app store.
        </p>
        <p className="meta text-paper/70 sm:text-right">
          {profile.location} / on-site, hybrid or remote
          <br />
          <a href={`mailto:${profile.email}`} className="text-paper hover:text-paper/70">{profile.email}</a>
        </p>
      </div>
    </header>
  );
}

function About() {
  return (
    <section aria-labelledby="about" className="bg-paper px-4 py-24 text-ink sm:px-6 md:py-36">
      <h2 id="about" className="sr-only">About</h2>
      <div className="mx-auto max-w-5xl">
        <p className="text-[clamp(1.6rem,3.6vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.035em]">
          {profile.intro}
        </p>
        <div className="mt-12 grid gap-8 text-lg leading-relaxed text-ink/75 md:grid-cols-2">
          <p>{profile.agentic}</p>
          <p>{profile.availability} Turkish is my first language; I work in English every day (C1).</p>
        </div>
      </div>
    </section>
  );
}

function Apps() {
  return (
    <section id="apps" aria-labelledby="apps-title" className="bg-ink px-4 py-24 sm:px-6 md:py-32">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <h2 id="apps-title" className="display text-[15vw] md:text-[9vw]">Apps/</h2>
        <p className="max-w-sm text-paper/75">
          Two consumer apps I designed, built and shipped on my own, both live in the stores today.
        </p>
      </div>
      <div className="grid gap-32">
        {apps.map((app) => (
          <AppShowcase key={app.slug} app={app} />
        ))}
      </div>
    </section>
  );
}

function AppShowcase({ app }: { app: App }) {
  return (
    <article aria-labelledby={`${app.slug}-name`} className="min-w-0 border-t border-paper/20 pt-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h3 id={`${app.slug}-name`} className="display text-[18vw] md:text-[8vw]">{app.name}</h3>
        <p className="meta text-paper/70 sm:text-right">
          Founder &amp; developer
          <br />
          {app.status}
        </p>
      </div>

      <ul
        aria-label={`${app.name} screenshots`}
        tabIndex={0}
        className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
      >
        {app.screenshots.map((s) => (
          <li key={s.src} className="w-[46vw] shrink-0 snap-start sm:w-[30vw] lg:w-auto">
            <Image
              src={s.src}
              alt={s.alt}
              width={720}
              height={1560}
              sizes="(min-width: 1024px) 19vw, (min-width: 640px) 30vw, 46vw"
              className="h-auto w-full rounded-[22px]"
            />
          </li>
        ))}
      </ul>

      <GlassCard
        live
        role="group"
        aria-label={`${app.name} summary`}
        className="relative z-10 mx-2 -mt-28 flex max-w-md items-start gap-4 p-5 sm:mx-6 sm:-mt-36"
      >
        <Image src={app.icon} alt="" width={64} height={64} className="size-14 shrink-0 rounded-[14px]" />
        <div>
          <p className="text-2xl font-bold tracking-tight">{app.name}</p>
          <p className="mt-1 leading-snug">{app.tagline}</p>
        </div>
      </GlassCard>

      <div className="mt-12 grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xl leading-snug text-paper/90 md:text-2xl">{app.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {app.stores.map((s) => (
              <GlassButton
                key={s.store}
                asChild
                material="tinted"
                size="lg"
                className="bg-paper text-ink"
              >
                <a href={s.href} {...ext} aria-label={`${app.name} on ${storeName[s.store]}`}>
                  {/* ponytail: logo inside the link; GlassButton's icon prop breaks asChild (Slot wants one child). */}
                  <Logo name={storeName[s.store]} />
                  {storeName[s.store]}
                </a>
              </GlassButton>
            ))}
          </div>
        </div>
        <div>
          <h4 className="meta mb-4 text-paper/70">Under the hood</h4>
          <ul className="grid gap-3 text-paper/85">
            {app.highlights.map((h) => (
              <li key={h} className="border-t border-paper/15 pt-3 leading-snug">{h}</li>
            ))}
          </ul>
          <TechList items={app.stack} className="meta mt-6 text-paper/70" logoClassName="size-3.5" />
        </div>
      </div>
    </article>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="bg-paper px-4 py-24 text-ink sm:px-6 md:py-32">
      <h2 id="exp-title" className="display mb-14 text-[15vw] md:text-[9vw]">Experience/</h2>
      <ol>
        {experience.map((job) => (
          <li key={job.company} className="grid gap-3 border-t border-ink/20 py-8 md:grid-cols-[1fr_1.2fr_2fr] md:gap-8">
            <p className="meta pt-1 text-ink/70">{job.period}</p>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">{job.company}</h3>
              <p className="text-ink/75">{job.role}</p>
            </div>
            <ul className="grid gap-2 text-lg leading-snug text-ink/85">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h2 className="display mb-10 mt-28 text-[15vw] md:text-[9vw]">Toolbox/</h2>
      <dl>
        {skills.map((s) => (
          <div key={s.group} className="grid gap-2 border-t border-ink/20 py-5 md:grid-cols-[1fr_3.2fr] md:gap-8">
            <dt className="meta pt-1 text-ink/70">{s.group}</dt>
            <dd>
              <TechList items={s.items} className="gap-x-7 text-xl font-medium tracking-tight md:text-2xl" />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-28 grid gap-16 md:grid-cols-2">
        <div>
          <h2 className="mb-6 text-3xl font-bold tracking-tight">Earlier work</h2>
          <ul>
            {earlierWork.map((p) => (
              <li key={p.name} className="border-t border-ink/20 py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-bold tracking-tight">{p.name}</h3>
                  <span className="meta text-ink/70">{p.year}</span>
                </div>
                <p className="mt-1 text-ink/80">{p.description}</p>
                <p className="meta mt-3 flex gap-4">
                  {"href" in p && p.href && (
                    <a href={p.href} {...ext} className="underline underline-offset-4 hover:text-ink/70" aria-label={`${p.name} live site`}>Live site</a>
                  )}
                  <a href={p.repo} {...ext} className="underline underline-offset-4 hover:text-ink/70" aria-label={`${p.name} source on GitHub`}>Source</a>
                  <span className="text-ink/70">{p.stack.join(" / ")}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-6 text-3xl font-bold tracking-tight">Education</h2>
          <ul>
            {education.map((e) => (
              <li key={e.school} className="border-t border-ink/20 py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-bold tracking-tight">{e.school}</h3>
                  <span className="meta shrink-0 text-ink/70">{e.period}</span>
                </div>
                <p className="mt-1 text-ink/80">{e.degree}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="overflow-hidden bg-ink px-4 py-24 sm:px-6 md:py-32">
      <h2 id="contact-title" className="display select-none whitespace-nowrap text-[19vw]">
        Let&apos;s talk
      </h2>
      <div className="mt-14 flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-xl text-lg text-paper/85">
          Hiring for React Native, mobile or full-stack work, or building something and want a second pair of hands?
          Reach me wherever suits you; I answer on all of them.
        </p>
        <CopyEmail />
      </div>
      <ul className="mt-14 border-b border-paper/20">
        {channels.map((c) => (
          <li key={c.name}>
            <a
              href={c.href}
              {...(c.href.startsWith("mailto:") ? {} : ext)}
              className="group -mx-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-1 border-t border-paper/20 px-3 py-5 transition-colors hover:bg-paper hover:text-ink focus-visible:bg-paper focus-visible:text-ink sm:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-6 md:py-7"
            >
              <Logo name={c.name} className="size-7 md:size-11" />
              <span className="display text-[11vw] leading-none sm:text-[8vw] md:text-[6.5vw]">{c.name}</span>
              <span className="meta col-start-2 text-paper/70 group-hover:text-ink/70 group-focus-visible:text-ink/70 sm:col-start-auto sm:text-right">
                {c.handle}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer className="meta flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-paper/15 bg-ink px-4 py-6 text-paper/70 sm:px-6">
      <span>© {new Date().getFullYear()} Enes Sarıhan</span>
      <a href="#top" className="ml-auto hover:text-paper">Back to top</a>
    </footer>
  );
}
