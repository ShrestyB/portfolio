import Nav from "@/components/Nav";
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { site } from "@/content/site";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-16 sm:py-20">
      <h2 id={`${id}-title`} className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
      {children}
    </li>
  );
}

const card =
  "rounded-xl border border-line bg-surface p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md sm:p-6";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  const { links } = site;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Nav />

      <main id="main" className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Hero */}
        <section id="top" aria-labelledby="hero-title" className="pb-12 pt-16 sm:pb-16 sm:pt-28">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">{site.role}</p>
          <h1 id="hero-title" className="text-4xl font-bold tracking-tight sm:text-6xl">
            {site.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              View projects
            </a>
            <a
              href={site.resumeUrl}
              {...external}
              className="rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Résumé
            </a>
            <a
              href={links.github}
              {...external}
              aria-label="GitHub profile"
              className="ml-1 rounded-md p-2 text-muted transition-colors hover:text-accent"
            >
              <GitHubIcon className="h-6 w-6" />
            </a>
            <a
              href={links.linkedin}
              {...external}
              aria-label="LinkedIn profile"
              className="rounded-md p-2 text-muted transition-colors hover:text-accent"
            >
              <LinkedInIcon className="h-6 w-6" />
            </a>
          </div>
        </section>

        {/* About */}
        <Section id="about" title="About">
          <div className="grid gap-10 md:grid-cols-5">
            <div className="space-y-4 text-base leading-relaxed text-muted md:col-span-3 sm:text-lg">
              {site.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="md:col-span-2">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink">Skills</h3>
              <dl className="space-y-4">
                {site.skills.map((s) => (
                  <div key={s.group}>
                    <dt className="mb-2 text-sm font-medium text-ink">{s.group}</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {s.items.map((i) => (
                          <Tag key={i}>{i}</Tag>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Experience">
          <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-8">
            {site.experience.map((r) => (
              <li key={`${r.title}-${r.dates}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[39px]"
                />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-lg font-semibold">{r.title}</h3>
                  <p className="shrink-0 text-sm tabular-nums text-muted">{r.dates}</p>
                </div>
                <p className="mt-1 text-sm text-accent">
                  {r.company} · {r.location}
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent/70">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold">Design case studies</h3>
              <p className="mt-2 max-w-2xl text-muted">{site.caseStudiesIntro}</p>
            </div>
            <a
              href={site.caseStudiesRepo}
              {...external}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              Repository <ArrowIcon />
            </a>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {site.caseStudies.map((c) => (
              <article key={c.title} className={`${card} flex flex-col`}>
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-lg font-semibold">{c.title}</h4>
                  <span className="text-xs font-medium uppercase tracking-wider text-muted">{c.language}</span>
                </div>
                <p className="mt-2 leading-relaxed text-muted">{c.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Patterns">
                  {c.patterns.map((p) => (
                    <Tag key={p}>{p}</Tag>
                  ))}
                </ul>
                <div className="mt-5 rounded-lg border-l-4 border-accent bg-accent-soft px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">Change test</p>
                  <p className="mt-1 font-medium">{c.changeTest}</p>
                </div>
                <a
                  href={c.link}
                  {...external}
                  className="mt-auto inline-flex items-center gap-1 self-start pt-5 text-sm font-medium text-accent hover:underline"
                >
                  View code<span className="sr-only">: {c.title}</span> <ArrowIcon />
                </a>
              </article>
            ))}
          </div>

          <h3 className="mb-4 mt-14 text-sm font-semibold uppercase tracking-widest text-muted">College projects</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {site.earlierProjects.map((p) => (
              <article key={p.title} className={`${card} flex flex-col !p-5`}>
                <h4 className="font-semibold">
                  <a href={p.link} {...external} className="inline-flex items-center gap-1 hover:text-accent">
                    {p.title} <ArrowIcon className="h-3.5 w-3.5 text-muted" />
                  </a>
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        {/* Achievements & Education */}
        <Section id="achievements" title="Achievements & Education">
          <div className="grid gap-5 md:grid-cols-2">
            <div className={card}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">Achievements</h3>
              <ul className="space-y-3 leading-relaxed">
                {site.achievements.map((a) => (
                  <li key={a.text} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {a.link ? (
                      <a href={a.link} {...external} className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
                        {a.text}
                      </a>
                    ) : (
                      <span>{a.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className={card}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">Education</h3>
              <p className="font-semibold">{site.education.degree}</p>
              <p className="mt-1 text-muted">{site.education.school}</p>
              <p className="mt-3 text-sm text-muted">
                {site.education.dates} · {site.education.grade}
              </p>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact">
          <p className="mb-6 max-w-xl text-muted">{site.contactIntro}</p>
          <ul className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Email", value: links.email, href: `mailto:${links.email}`, Icon: MailIcon, ext: false },
              { label: "LinkedIn", value: links.linkedinLabel, href: links.linkedin, Icon: LinkedInIcon, ext: true },
              { label: "GitHub", value: links.githubLabel, href: links.github, Icon: GitHubIcon, ext: true },
            ].map(({ label, value, href, Icon, ext }) => (
              <li key={label}>
                <a href={href} {...(ext ? external : {})} className={`${card} flex items-center gap-4`}>
                  <span className="rounded-lg bg-accent-soft p-2.5 text-accent">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block break-all font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto max-w-5xl px-4 py-8 text-sm text-muted sm:px-6">{site.footer}</p>
      </footer>
    </>
  );
}
