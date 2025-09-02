import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

/**
 * Single-file personal website for Lorenzo Renzi
 * Fix: Restored complete React component (previous version was truncated).
 * Added lightweight runtime checks as "test cases" to validate PROFILE shape.
 */

const PROFILE = {
  name: "Lorenzo Renzi",
  tagline:
    "Elementary Education student with youth coaching, customer service, and leadership experience.",
  location: "Yorktown Heights, NY",
  email: "lorenzodrenzi@gmail.com",
  phone: "+1-914-806-1810",
  linkedin: "https://www.linkedin.com/in/lorenzo-renzi-2a6569380/",
  statement:
    "Coaching youth football is what set me on the path to elementary education. Seeing kids gain confidence through clear instruction and encouragement made me want to bring that energy into the classroom.",
  education: [
    {
      school: "SUNY Westchester Community College",
      detail: "A.S. in Elementary Education (Starting Fall 2025)",
      location: "Valhalla, NY",
      dates: "2025 – Present",
    },
    {
      school: "Yorktown High School",
      detail: "High School Diploma (June 2025)",
      location: "Yorktown Heights, NY",
      dates: "2021 – 2025",
    },
  ],
  experience: [
    {
      role: "Independent Fragrance Brand (Vignette NYC)",
      org: "Project Description",
      dates: "June 2025 – Present",
      bullets: [
        "Vignette NYC is a small fragrance brand creating limited-batch perfumes focused on unique scents and personal storytelling.",
        "Each fragrance is designed to capture a mood, memory, or moment—modern, approachable, and crafted in small runs.",
      ],
    },
    {
      role: "Cashier / Customer Service",
      org: "Uncle Giuseppe’s Marketplace",
      dates: "Mar 2025 – Sep 2025",
      bullets: [
        "Supported customers in a busy retail environment; handled transactions accurately and kept front-end areas organized.",
        "Worked closely with teammates to keep lines moving and maintain a helpful, friendly atmosphere.",
      ],
    },
    {
      role: "Store Setup Team Member",
      org: "Michael’s (Store Setup Program)",
      dates: "Feb 2025 – Mar 2025",
      bullets: [
        "Helped merchandise a new store for grand opening; stocked, organized, and built displays during an 8-hour daily program.",
      ],
    },
    {
      role: "Crew Member",
      org: "Burger King",
      dates: "Apr 2022 – Jun 2023",
      bullets: [
        "Worked across prep and customer service; learned speed, accuracy, and teamwork during high-volume hours.",
      ],
    },
  ],
  volunteer: [
    {
      role: "Coach / Assistant",
      org: "First Down Youth Football Camp",
      dates: "Jul 4 – 11, 2022",
      bullets: [
        "Worked daily with 12U and 7U athletes, guiding them through football fundamentals while fostering confidence, discipline, and teamwork.",
        "Collaborated with fellow coaches to create engaging drills and ensure every child felt included and supported.",
      ],
    },
    {
      role: "Assistant Coach",
      org: "YAC Youth Football Team Practices",
      dates: "Aug 4 – 9, 2022",
      bullets: [
        "Supervised and trained 6U athletes, focusing on safe tackling, route running, and essential skills in a positive environment.",
        "Took leadership in organizing practice sessions, motivating players, and reinforcing sportsmanship and respect.",
      ],
    },
  ],
  athletics: [
    {
      role: "Varsity Football Player",
      org: "Yorktown High School",
      dates: "2022 – 2025",
      bullets: [
        "Served as a committed member of the varsity football team, demonstrating perseverance, discipline, and resilience both on and off the field.",
        "Strengthened leadership skills by supporting teammates, modeling dedication, and contributing to a positive team culture.",
        "Balanced rigorous athletic training with academic responsibilities, sharpening time management and organizational abilities.",
      ],
    },
  ],
  skills: {
    education: [
      "Youth Mentorship",
      "Lesson Planning (early concepts)",
      "Classroom Management (foundations)",
      "Differentiated Support",
      "Assessment & Progress Monitoring",
    ],
    business: [
      "Entrepreneurship",
      "Brand Strategy",
      "Product Development (fragrance)",
      "Marketing & Social Media",
      "Creative Direction",
    ],
    operations: [
      "Customer Service",
      "Retail Operations & Merchandising",
      "Time Management",
      "Team Collaboration",
      "Reliability",
    ],
  },
};

// Lightweight runtime "test cases" to catch common data issues without breaking the UI
(function runDevChecks() {
  try {
    console.assert(!!PROFILE.name, "PROFILE.name is required");
    console.assert(!!PROFILE.email && PROFILE.email.includes("@"), "PROFILE.email must be valid");
    console.assert(Array.isArray(PROFILE.education) && PROFILE.education.length > 0, "education array missing");
    console.assert(Array.isArray(PROFILE.experience), "experience must be an array");
    console.assert(Array.isArray(PROFILE.volunteer), "volunteer must be an array");
    console.assert(Array.isArray(PROFILE.athletics), "athletics must be an array");
    console.assert(
      PROFILE.linkedin.startsWith("http"),
      "linkedin should be a full URL (e.g., https://...)"
    );
  } catch (e) {
    // Never throw in production; only warn to console
    // so the page still renders if something minor is off.
    // eslint-disable-next-line no-console
    console.warn("Dev checks warning:", e);
  }
})();

const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-24 py-12">
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6">{title}</h2>
      {children}
    </div>
  </section>
);

const Card = ({ children }) => (
  <div className="rounded-2xl border border-zinc-200/70 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-900/60 backdrop-blur p-5 shadow-sm">
    {children}
  </div>
);

const Bullet = ({ children }) => <li className="leading-relaxed pl-2">{children}</li>;

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full px-3 py-1 text-sm border border-zinc-300/70 dark:border-zinc-700 mr-2 mb-2">
    {children}
  </span>
);

function useLocalDark(defaultDark = false) {
  const [dark, setDark] = useState(defaultDark);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lorenzo.dark");
      if (saved !== null) setDark(saved === "1");
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("lorenzo.dark", dark ? "1" : "0");
    } catch {}
  }, [dark]);
  return [dark, setDark];
}

const Nav = ({ sections }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-zinc-950/50 border-b border-zinc-200/70 dark:border-zinc-800/80">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="font-semibold tracking-tight">
          {PROFILE.name}
        </a>
        <button
          onClick={() => setOpen((v) => !v)}
          className="sm:hidden inline-flex items-center gap-2 border px-3 py-1 rounded-lg text-sm"
          aria-label="Toggle Menu"
        >
          Menu
        </button>
        <nav className="hidden sm:flex gap-4 text-sm">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="hover:underline">
              {s.label}
            </a>
          ))}
        </nav>
      </div>
      {open && (
        <div className="sm:hidden border-t border-zinc-200/70 dark:border-zinc-800/80">
          <div className="max-w-5xl mx-auto px-4 py-2 flex flex-col gap-2">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="py-2" onClick={() => setOpen(false)}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default function LorenzoSite() {
  const [dark, setDark] = useLocalDark(false);

  const sections = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "education", label: "Education" },
      { id: "experience", label: "Experience" },
      { id: "volunteer", label: "Volunteer" },
      { id: "athletics", label: "Athletics" },
      { id: "skills", label: "Skills" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.12),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(16,185,129,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.18),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(16,185,129,0.18),transparent_55%)] text-zinc-900 dark:text-zinc-100">
        <Nav sections={sections} />

        {/* Hero */}
        <section id="home" className="pt-16 pb-12">
          <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-5 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="md:col-span-3"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
                {PROFILE.name}
              </h1>
              <p className="mt-3 text-lg text-zinc-700 dark:text-zinc-300">
                {PROFILE.tagline}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="border px-4 py-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="border px-4 py-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900"
                >
                  Email
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/[^\d+]/g, "")}`}
                  className="border px-4 py-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900"
                >
                  Call
                </a>
                <button
                  onClick={() => window.print()}
                  className="border px-4 py-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900"
                >
                  Print / Save as PDF
                </button>
                <button
                  onClick={() => setDark((v) => !v)}
                  className="border px-4 py-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900"
                >
                  {dark ? "Light Mode" : "Dark Mode"}
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="md:col-span-2"
            >
              <Card>
                <div className="text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Based in</span>
                    <span className="text-zinc-600 dark:text-zinc-400">{PROFILE.location}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-medium">Email</span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-zinc-600 dark:text-zinc-400 hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-medium">Phone</span>
                    <a
                      href={`tel:${PROFILE.phone.replace(/[^\d+]/g, "")}`}
                      className="text-zinc-600 dark:text-zinc-400 hover:underline"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-medium">LinkedIn</span>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-600 dark:text-zinc-400 hover:underline"
                    >
                      /in/lorenzo-renzi-2a6569380
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <Section id="about" title="About">
          <Card>
            <p className="text-base leading-relaxed">{PROFILE.statement}</p>
            <p className="text-base leading-relaxed mt-4">
              My early roles at Uncle Giuseppe’s Marketplace, Michael’s, and Burger King taught clear communication,
              reliability, and teamwork in fast-moving environments. As a varsity football player, I built discipline and
              time management while balancing training and academics.
            </p>
          </Card>
        </Section>

        {/* Education */}
        <Section id="education" title="Education">
          <div className="grid md:grid-cols-2 gap-5">
            {PROFILE.education.map((e) => (
              <Card key={e.school}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-lg">{e.school}</h3>
                    <p className="text-zinc-700 dark:text-zinc-300">{e.detail}</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{e.location}</p>
                  </div>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">{e.dates}</span>
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Experience & Projects">
          <div className="space-y-5">
            {PROFILE.experience.map((x, i) => (
              <Card key={`${x.org}-${i}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-lg">{x.role}</h3>
                    <p className="text-zinc-700 dark:text-zinc-300">{x.org}</p>
                  </div>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 whitespace-nowrap">{x.dates}</span>
                </div>
                <ul className="mt-3 list-disc list-inside space-y-1">
                  {x.bullets.map((b, idx) => (
                    <Bullet key={idx}>{b}</Bullet>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        {/* Volunteer */}
        <Section id="volunteer" title="Leadership & Volunteer">
          <div className="space-y-5">
            {PROFILE.volunteer.map((v, i) => (
              <Card key={`${v.org}-${i}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-lg">{v.role}</h3>
                    <p className="text-zinc-700 dark:text-zinc-300">{v.org}</p>
                  </div>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 whitespace-nowrap">{v.dates}</span>
                </div>
                <ul className="mt-3 list-disc list-inside space-y-1">
                  {v.bullets.map((b, idx) => (
                    <Bullet key={idx}>{b}</Bullet>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        {/* Athletics */}
        <Section id="athletics" title="Athletics">
          {PROFILE.athletics.map((a, i) => (
            <Card key={`${a.org}-${i}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-medium text-lg">{a.role}</h3>
                  <p className="text-zinc-700 dark:text-zinc-300">{a.org}</p>
                </div>
                <span className="text-sm text-zinc-500 dark:text-zinc-400 whitespace-nowrap">{a.dates}</span>
              </div>
              <ul className="mt-3 list-disc list-inside space-y-1">
                {a.bullets.map((b, idx) => (
                  <Bullet key={idx}>{b}</Bullet>
                ))}
              </ul>
            </Card>
          ))}
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills">
          <div className="grid md:grid-cols-3 gap-5">
            <Card>
              <h3 className="font-medium mb-3">Education & Youth</h3>
              {PROFILE.skills.education.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </Card>
            <Card>
              <h3 className="font-medium mb-3">Business & Brand</h3>
              {PROFILE.skills.business.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </Card>
            <Card>
              <h3 className="font-medium mb-3">Operations & Core</h3>
              {PROFILE.skills.operations.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </Card>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact">
          <Card>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="font-medium">Email</div>
                <a href={`mailto:${PROFILE.email}`} className="hover:underline text-zinc-600 dark:text-zinc-300">
                  {PROFILE.email}
                </a>
              </div>
              <div>
                <div className="font-medium">Phone</div>
                <a href={`tel:${PROFILE.phone.replace(/[^\d+]/g, "")}`} className="hover:underline text-zinc-600 dark:text-zinc-300">
                  {PROFILE.phone}
                </a>
              </div>
              <div>
                <div className="font-medium">LinkedIn</div>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:underline text-zinc-600 dark:text-zinc-300">
                  {PROFILE.linkedin}
                </a>
              </div>
            </div>
          </Card>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
        </Section>
      </div>
    </div>
  );
}