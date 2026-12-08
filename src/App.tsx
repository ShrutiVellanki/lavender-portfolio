import { useState, useEffect } from "react";

/* ─── Theme toggle icon: a lightbulb ───
   Light theme = bulb on (glass lit bright yellow). Dark theme = bulb off (gray glass). */

function Bulb({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`bulb w-[22px] h-[22px] ${on ? "is-on" : "is-off"}`} aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path className="bulb-glass" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5Z" />
      <path d="M9 18h6M10 22h4" />
    </svg>
  );
}

/* ─── Theme (black on white ⇄ white on black) ─── */

function readSavedTheme() {
  if (typeof window === "undefined") return false;
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved) return saved === "dark";
  } catch { /* storage unavailable */ }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function useTheme() {
  const [dark, setDark] = useState(readSavedTheme);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("portfolio-theme", dark ? "dark" : "light"); } catch { /* ignore */ }
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}

/* ─── Data ─── */

const EMAIL = "shvellanki@gmail.com";

const LINKS = [
  { href: "https://github.com/ShrutiVellanki", label: "GitHub" },
  { href: "https://www.linkedin.com/in/shruti-vellanki/", label: "LinkedIn" },
  { href: "https://x.com/ShrutiVellanki", label: "X" },
];

type Role = { title: string; company: string; period: string; description: string; tags: string[] };

const WORK: Role[] = [
  {
    title: "Product Engineer, AI Team",
    company: "Ascend",
    period: "2026–now",
    description: "Own an AI-native tax planning workflow in production, end to end. Run discovery with partner accounting firms and product leadership, and prototype to test ideas before they're built. Then design the AI system behind it: tool calls, system prompts, model selection and context management.",
    tags: ["Evals", "AI systems design", "Prompting", "Tool calling", "Product discovery"],
  },
  {
    title: "Software Engineer, Windows UI",
    company: "Gen",
    period: "2025–2026",
    description: "Owned Dark Web Monitoring for Norton 360 and Avast and shipped organic-upsell growth work with a global team. 50M+ users.",
    tags: ["Svelte", "TypeScript", "Claude", "Cursor", "AI-assisted development"],
  },
  {
    title: "Software Engineer, Digital Trust Services",
    company: "Gen",
    period: "2022–2025",
    description: "Built product features and internal tools for Interac Verified, an identity verification product later acquired by Interac. Led its design system.",
    tags: ["React", "TypeScript", "Design systems", "Figma"],
  },
  {
    title: "Software Developer",
    company: "Fiix by Rockwell Automation",
    period: "2021–2022",
    description: "Led engineering on the Calendar feature of Fiix's maintenance software, and represented the team in design reviews.",
    tags: ["Design systems", "Figma", "REST APIs"],
  },
  {
    title: "Frontend Engineer",
    company: "Veriday Inc",
    period: "2021",
    description: "Built features for Veriday's Digital Agent and ran its accessibility audits.",
    tags: ["WCAG", "ARIA", "Axe", "JAWS", "NVDA"],
  },
];

/* Live site, demo and code links are kept for the case studies to use. */
type Project = { slug: string; title: string; description: string; href: string; hrefLabel: string; github: string };

const PROJECTS: Project[] = [
  {
    slug: "brightside",
    title: "Brightside",
    description: "A personal finance dashboard with net-worth tracking, budgeting, transactions, and interactive charts. Internationalized, responsive, and themeable.",
    href: "https://lavender-finance.vercel.app",
    hrefLabel: "Live site",
    github: "https://github.com/ShrutiVellanki/lavender-finance",
  },
  {
    slug: "brightside-ui",
    title: "Brightside UI",
    description: "A copy-paste library of 20+ accessible, theme-aware React components on a full design-token system, documented in Storybook.",
    href: "https://lavender-storybook.vercel.app",
    hrefLabel: "Live site",
    github: "https://github.com/ShrutiVellanki/lavender-storybook",
  },
  {
    slug: "brightside-evals",
    title: "Brightside Evals",
    description: "Turns unstructured recipe PDFs into schema-validated JSON. PyMuPDF pulls the text, an LLM parses it through LangChain, and every result is checked against a JSON schema.",
    href: "https://www.loom.com/share/dada9955b1fa4f92a69dd31d77d56442",
    hrefLabel: "Demo video",
    github: "https://github.com/ShrutiVellanki/recipe-extraction-demo",
  },
];

const TALKS = [
  {
    title: "The Current State of Cognitive Accessibility",
    event: "Toronto JavaScript Meetup",
    date: "Apr 2024",
    link: "https://docs.google.com/presentation/d/1JY9PGEJFxRvTTRGSnXWxPeX7zwe-zKVvcjYojPiqGSU/edit?slide=id.g2cdf78d232d_0_593#slide=id.g2cdf78d232d_0_593",
  },
  {
    title: "How to Add Accessibility Checks to Your Workflow",
    event: "Toronto JavaScript Meetup",
    date: "Sep 2023",
    link: "https://docs.google.com/presentation/d/1fNus6C7VcLAzvOt0sP0vIMvvTH3_DRhFOT6VBsvqVAo/edit?slide=id.g282c81c7448_1_166#slide=id.g282c81c7448_1_166",
  },
];

/* ─── Page: one column, read top to bottom ─── */

const link = "underline decoration-1 underline-offset-[5px] decoration-ink/40 hover:decoration-ink transition-[text-decoration-color] duration-200";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
      {children}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/* ─── Section icons ───
   Drawn to match the lightbulb: 24-unit grid, 2px round ink stroke, one shape
   filled with the same yellow as the lit bulb's glass. */

const ICONS = {
  work: (
    <>
      <rect className="glass" x="2.5" y="7" width="19" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2.5 13h19" />
    </>
  ),
  projects: (
    <>
      <rect className="glass" x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9.5 13l-2 2 2 2M14.5 13l2 2-2 2" />
    </>
  ),
  talks: (
    <>
      <rect className="glass" x="9" y="2.5" width="6" height="12" rx="3" />
      <path d="M18.5 10.5v.5a6.5 6.5 0 0 1-13 0v-.5M12 17.5v4" />
    </>
  ),
  coffee: (
    <>
      <path className="glass" d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" />
      <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 2.5v3M12 2.5v3" />
    </>
  ),
};

function SectionIcon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" className="section-icon w-[28px] h-[28px] shrink-0" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

function Section({ title, icon, children }: { title: string; icon: keyof typeof ICONS; children: React.ReactNode }) {
  const id = title.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <section aria-labelledby={id} className="mt-16 pt-12 border-t border-ink/15">
      <h2 id={id} className="flex items-center gap-3 text-[1.5rem] font-bold tracking-[-0.015em]">
        <SectionIcon name={icon} />
        {title}
      </h2>
      <div className="mt-7">{children}</div>
    </section>
  );
}

/* ─── Case study placeholder, served at /case-studies/<slug> ─── */

function ComingSoon({ project }: { project?: Project }) {
  const title = project ? project.title : "Case study";
  useEffect(() => { document.title = `${title}: case study coming soon · Shruti Vellanki`; }, [title]);
  return (
    <main>
      <header className="mt-8">
        <h1 className="text-[clamp(2.25rem,6vw,3rem)] font-extrabold leading-[1] tracking-[-0.03em]">{title}</h1>
        <p className="mt-4 text-[1.25rem] leading-[1.5]">The case study is coming soon.</p>
        <p className="mt-5"><a href="/" className={link}>Back to home</a></p>
      </header>
    </main>
  );
}

export default function App() {
  const { dark, toggle } = useTheme();
  const caseStudy = window.location.pathname.match(/^\/case-studies\/([^/]+)\/?$/);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="max-w-[40rem] mx-auto px-6 pt-10 pb-16 sm:pt-16">
        <div className="flex justify-end">
          <button
            onClick={toggle}
            aria-label="Dark theme"
            aria-pressed={dark}
            title={dark ? "Turn the lights on" : "Turn the lights off"}
            className="toon"
          >
            <Bulb on={!dark} />
          </button>
        </div>

        {caseStudy ? <ComingSoon project={PROJECTS.find((p) => p.slug === caseStudy[1])} /> : (
        <main>
          <header className="mt-8">
            <h1 className="text-[clamp(2.25rem,6vw,3rem)] font-extrabold leading-[1] tracking-[-0.03em]">Shruti Vellanki</h1>
            <p className="mt-4 text-[1.25rem] leading-[1.5]">
              Product engineer in Toronto. Currently building an AI platform for accounting firms.
            </p>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              <a href={`mailto:${EMAIL}`} className={link}>Email</a>
              {LINKS.map((l) => <Ext key={l.label} href={l.href}>{l.label}</Ext>)}
            </p>
          </header>

          <Section title="Projects" icon="projects">
            <ul className="space-y-8">
              {PROJECTS.map((p) => (
                <li key={p.title}>
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="mt-1.5 text-muted leading-relaxed">{p.description}</p>
                  <p className="mt-2">
                    <a href={`/case-studies/${p.slug}`} className={link}>
                      Case study<span className="sr-only">: {p.title}</span>
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Work" icon="work">
            <ol className="space-y-8">
              {WORK.map((r) => (
                <li key={r.title} className="grid sm:grid-cols-[6.5rem_1fr] gap-x-6 gap-y-1">
                  <span className="text-muted tabular-nums">{r.period}</span>
                  <div>
                    <h3 className="font-bold">{r.title}, <span className="font-normal">{r.company}</span></h3>
                    <p className="mt-1.5 text-muted leading-relaxed">{r.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Talks" icon="talks">
            <ul className="space-y-8">
              {TALKS.map((t) => (
                <li key={t.title}>
                  <h3 className="font-bold">{t.title}</h3>
                  <p className="mt-1.5 text-muted">{t.event}, {t.date}</p>
                  <p className="mt-2"><Ext href={t.link}>Slides</Ext></p>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Let’s talk" icon="coffee">
            <p className="leading-relaxed">
              Happy to chat with AI builders, product people, or anyone who knows a good coffee shop:{" "}
              <a href={`mailto:${EMAIL}`} className={`font-semibold ${link}`}>{EMAIL}</a>
            </p>
          </Section>
        </main>
        )}

        <footer className="mt-20 text-[15px] text-muted">© {new Date().getFullYear()} Shruti Vellanki</footer>
      </div>
    </div>
  );
}
