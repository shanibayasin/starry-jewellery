import Link from 'next/link';

export interface HelpArticleSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
}

export function HelpArticlePage({
  title,
  description,
  sections,
  configurationNotice,
}: {
  title: string;
  description: string;
  sections: HelpArticleSection[];
  configurationNotice?: string;
}) {
  return (
    <main className="min-h-screen bg-[#FFFEFC] text-[#3B2117]">
      <header className="border-b border-[#E8DFC9] bg-gradient-to-b from-[#F9F0E6] to-[#FFFEFC]">
        <div className="mx-auto max-w-[1080px] px-5 pb-10 pt-7 sm:px-8 sm:pb-14 sm:pt-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#766C5E]">
            <Link href="/" className="hover:text-[#5A2E1B]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/help" className="hover:text-[#5A2E1B]">Help Center</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#5A2E1B]">{title}</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">
            Starry Jewellery Help Center
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-tight tracking-[-0.025em] text-[#30231B] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#746D63] sm:text-base">
            {description}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1080px] space-y-5 px-5 py-9 sm:px-8 sm:py-12">
        {configurationNotice && (
          <aside className="rounded-xl border border-[#D8B878]/55 bg-[#FBF4E6] px-5 py-4 text-sm leading-6 text-[#6A4D21]">
            <strong className="font-semibold">Store configuration required: </strong>
            {configurationNotice}
          </aside>
        )}

        {sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-2xl border border-[#E8DFC9] bg-white px-5 py-6 shadow-[0_12px_32px_-28px_rgba(59,33,23,0.28)] sm:px-8 sm:py-8"
          >
            <h2 className="font-serif text-2xl font-medium text-[#30231B] sm:text-[28px]">
              {section.heading}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-sm leading-7 text-[#665B4E] sm:text-[15px]">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#665B4E] sm:text-[15px]">
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
            {section.links && section.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {section.links.map((link) => (
                  <Link
                    key={`${section.heading}-${link.href}`}
                    href={link.href}
                    className="text-sm font-semibold text-[#80581E] underline decoration-[#D8B878]/70 underline-offset-4 hover:text-[#3B2117]"
                  >
                    {link.label} →
                  </Link>
                ))}
              </div>
            )}
          </section>
        ))}

        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#F7F0E5] px-5 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#30231B]">Need more help?</h2>
            <p className="mt-1 text-sm leading-6 text-[#746D63]">
              Browse the FAQs or send a question to Starry Jewellery support.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/faq" className="inline-flex min-h-11 items-center rounded-full border border-[#CDBB9E] px-5 text-sm font-semibold text-[#5A2E1B] hover:bg-white">
              Visit FAQs
            </Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full bg-[#5A2E1B] px-5 text-sm font-semibold text-[#FFF8F1] hover:bg-[#3B2117]">
              Contact Support
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
