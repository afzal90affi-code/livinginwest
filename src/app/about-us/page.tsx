import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Living In West | US Cities, Cost of Living, Visas & Homes",
  description:
    "Learn about Living In West, founded by Muhammad Afzal — an independent informational website covering US cities and states, cost of living, housing, visa and immigration guides, and personal finance, based on official US data.",
  alternates: {
    canonical: "https://livinginwest.com/about-us",
  },
};

const topics = [
  {
    title: "Finance & Money",
    description:
      "US economy and national data, trade and imports, companies and industry, and practical personal finance for everyday decisions.",
    icon: "$",
  },
  {
    title: "USA Places",
    description:
      "City guides, cost of living breakdowns, city vs city comparisons, and state-level guides backed by housing data.",
    icon: "◎",
  },
  {
    title: "Visa & Immigration",
    description:
      "Clear guides to US visa types, work permits, and daily life for foreign-born residents, grounded in official statistics.",
    icon: "▣",
  },
  {
    title: "Homes & Housing",
    description:
      "Buying, selling, and renting guidance, mortgage basics, and homeownership data across all 50 states.",
    icon: "⌂",
  },
];

const dataSources = [
  "U.S. Census Bureau",
  "Bureau of Labor Statistics",
  "HUD",
  "U.S. Department of State",
  "Public Housing Datasets",
];

const roles = [
  "Founder",
  "Independent Research Writer",
  "Software Developer",
];

const focusAreas = [
  "US Cities",
  "US States",
  "Cost of Living",
  "Housing & Real Estate",
  "Visa Guides",
  "Immigration Data",
  "Personal Finance",
  "US Economy",
];

export default function AboutUs() {
  return (
    <main className="min-h-screen bg-white text-gray-800 transition-colors dark:bg-gray-950 dark:text-gray-200">
      {/* Founder Schema (SEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Muhammad Afzal",
            jobTitle: "Founder & Research Writer",
            description:
              "Independent research writer and software developer. Founder of Living In West, covering US cities, housing, immigration, and personal finance.",
            image: "https://livinginwest.com/afzal.jpeg",
            url: "https://livinginwest.com/about-us",
            worksFor: {
              "@type": "Organization",
              name: "Living In West",
              url: "https://livinginwest.com",
            },
            knowsAbout: [
              "US Cities",
              "US Housing Market",
              "Cost of Living",
              "US Immigration and Visas",
              "Personal Finance",
              "US Economy",
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl dark:bg-violet-800/20" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-800/10" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-violet-700 dark:text-violet-400">
            About Living In West
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-gray-950 dark:text-white md:text-6xl">
            Explore US cities. Understand the costs. Make informed decisions.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
            Living In West is an independent informational website focused on
            the four things that matter most when building a life in the
            United States: where to live, what it costs, how the visa process
            works, and how to manage your money.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-full bg-violet-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-800"
            >
              Explore Articles →
            </Link>

            <Link
              href="/contact-us"
              className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:bg-white dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-20">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700 dark:text-violet-400">
            Who We Are
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-950 dark:text-white md:text-4xl">
            One place for the numbers behind US life.
          </h2>
        </div>

        <div className="space-y-5 text-base leading-8 text-gray-600 dark:text-gray-300">
          <p>
            Moving to a new city, renting or buying a home, applying for a
            visa, or planning a monthly budget in the US all involve the same
            problem: the information you need is scattered across government
            portals, news reports, and outdated articles.
          </p>
          <p>
            Living In West brings these questions together in one place
            through practical, research-based articles that start with
            official data and end in plain language, so readers can identify
            the numbers that matter to their decision.
          </p>
          <p>
            Our coverage is focused on the United States: the cities people
            move to, the money decisions they face, the visa routes they use,
            and the homes they live in.
          </p>
        </div>
      </section>

      {/* Topics */}
      <section className="border-y border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700 dark:text-violet-400">
              Our Coverage
            </p>
            <h2 className="mt-4 text-3xl font-bold text-gray-950 dark:text-white md:text-4xl">
              What We Cover
            </h2>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
              Living In West is organized around four core categories, so every
              article belongs to a clear and useful place.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic, index) => (
              <article
                key={topic.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-950 dark:hover:border-violet-700"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                  {topic.icon}
                </div>

                <p className="mt-5 text-xs font-bold tracking-widest text-gray-400">
                  TOPIC {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-2 text-xl font-bold text-gray-900 dark:text-white">
                  {topic.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                  {topic.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission and editorial approach */}
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-2 md:px-10 md:py-20">
        <div className="rounded-3xl bg-gray-900 p-8 text-white md:p-10 dark:bg-gray-800">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-300">
            Our Mission
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight">
            Turn official data into decisions people can actually use.
          </h2>
          <p className="mt-5 leading-8 text-gray-300">
            We publish focused, research-driven articles on US cities, housing,
            visas, and money — so a reader comparing two cities, planning a
            move, or budgeting for a visa can find the key numbers in one
            clear place.
          </p>
        </div>

        <div className="py-2">
          <h2 className="text-3xl font-bold text-gray-950 dark:text-white">
            Our Editorial Approach
          </h2>

          <div className="mt-6 space-y-5 leading-8 text-gray-600 dark:text-gray-300">
            <p>
              Our articles draw on official government resources and public
              datasets — such as the U.S. Census Bureau, the Bureau of Labor
              Statistics, HUD, and the U.S. Department of State — along with
              research publications and other identifiable sources.
            </p>
            <p>
              Prices, regulations, statistics, and policies change. We date
              every article, update the key figures, and link to the original
              sources so readers can verify important details themselves.
            </p>
            <p>
              Every article goes through the same process before publication:
              research from official sources, a careful review for factual
              accuracy, and a final edit for clarity and usefulness.
            </p>
          </div>
        </div>
      </section>

      {/* Founder & Writer */}
      <section className="border-y border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
          {/* Section heading */}
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700 dark:text-violet-400">
              Our Team
            </p>
            <h2 className="mt-4 text-3xl font-bold text-gray-950 dark:text-white md:text-4xl">
              Meet the Founder &amp; Writer
            </h2>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            {/* ===== Photo column ===== */}
            <div>
              <div className="relative mx-auto w-full max-w-sm lg:mx-0">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-violet-200/60 via-transparent to-blue-200/60 blur-xl dark:from-violet-900/40 dark:to-blue-900/30" />

                <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-950">
                  <Image
                    src="/afzal.jpeg"
                    alt="Muhammad Afzal — Founder and Research Writer of Living In West"
                    width={640}
                    height={640}
                    className="aspect-square w-full object-cover"
                  />

                  <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-800">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-bold text-gray-950 dark:text-white">
                        Muhammad Afzal
                      </p>

                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950 dark:text-green-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                        Founder
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {roles.map((role) => (
                        <span
                          key={role}
                          className="rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Focus areas */}
              <div className="mx-auto mt-6 w-full max-w-sm lg:mx-0">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Focus Areas
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ===== Bio column ===== */}
            <div>
              <div className="space-y-5 text-base leading-8 text-gray-600 dark:text-gray-300">
                <p>
                  <strong className="text-gray-900 dark:text-white">
                    Muhammad Afzal
                  </strong>{" "}
                  is an independent research writer and software developer
                  focused on life in the United States — how much it costs,
                  where people live, and how newcomers settle in.
                </p>

                <p>
                  He founded Living In West to bring scattered public data into
                  one place: city living costs, state housing numbers, visa
                  rules, and the everyday money decisions behind moving to and
                  living in the US. Each article starts with official
                  statistics and ends in plain language.
                </p>

                <p>
                  With a background in web development and data-heavy digital
                  projects, Afzal approaches every topic the same way: gather
                  the numbers, check them against the original source, and
                  explain what they actually mean for a reader making a real
                  decision.
                </p>

                <p>
                  Through Living In West, his goal is simple: make reliable US
                  data easier to understand, so readers can compare cities,
                  plan a move, understand a visa process, or manage their
                  money with confidence.
                </p>
              </div>

              {/* Data sources card */}
              <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-500 dark:bg-blue-950">
                    ▦
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-950 dark:text-white">
                      Where our data comes from
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-400">
                      Articles on Living In West are built on primary,
                      publicly available sources, including:
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {dataSources.map((source) => (
                        <span
                          key={source}
                          className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                        >
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Editorial approach */}
              <div className="mt-6 rounded-2xl bg-violet-50 p-6 dark:bg-violet-950/40">
                <p className="text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-violet-300">
                  Editorial Approach
                </p>

                <p className="mt-3 text-sm leading-7 text-gray-700 dark:text-gray-300">
                  Articles are developed through independent research, with an
                  emphasis on factual accuracy, clear explanations, and
                  relevant sources. Living In West provides informational
                  content and does not replace professional legal, financial,
                  real estate, or immigration advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reader transparency */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="rounded-3xl border border-gray-200 p-8 md:p-10 dark:border-gray-800">
          <h2 className="text-2xl font-bold text-gray-950 dark:text-white">
            Information for Our Readers
          </h2>

          <p className="mt-4 max-w-4xl leading-8 text-gray-600 dark:text-gray-300">
            Living In West provides general informational and educational
            content. Our articles do not replace professional legal,
            immigration, financial, medical, or real estate advice. Prices,
            policies, and requirements may change, so readers should verify
            important information and consult qualified professionals when
            appropriate.
          </p>

          <Link
            href="/disclaimer"
            className="mt-5 inline-flex font-semibold text-violet-700 underline underline-offset-4 dark:text-violet-400"
          >
            Read our Disclaimer →
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:px-10 md:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700 dark:text-violet-400">
              Get in Touch
            </p>

            <h2 className="mt-4 text-3xl font-bold text-gray-950 dark:text-white md:text-4xl">
              We welcome your feedback.
            </h2>

            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
              Spotted an outdated number or a correction we should make? Visit
              our Contact page to get in touch.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-violet-700 px-7 py-4 font-semibold text-white transition hover:bg-violet-800"
          >
            Contact Living In West →
          </Link>
        </div>
      </section>
    </main>
  );
}
