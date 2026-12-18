import { FaqAccordion } from '@/components/faq/FaqAccordion';
import { DEFAULT_FAQ_CONTENT } from '@/data/defaultFaq';

export function HomeFaqSection() {
  const questions = DEFAULT_FAQ_CONTENT.questions
    .filter((question) => question.isActive)
    .sort((left, right) => left.displayOrder - right.displayOrder)
    .slice(0, 10);

  return (
    <section
      aria-labelledby="homepage-faq-heading"
      className="border-t border-[#E8DFC9] bg-[#FFFEFC]"
    >
      <div className="mx-auto grid w-[calc(100%-2.5rem)] max-w-[1398px] gap-8 py-12 sm:py-16 lg:grid-cols-[500px_minmax(0,854px)] lg:gap-[34px] lg:py-0 lg:pb-[58px]">
        <div className="lg:pt-[9px]">
          <h2
            id="homepage-faq-heading"
            className="font-sans text-[30px] font-normal tracking-[-0.035em] text-[#292929] sm:text-[36px]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-[14px] max-w-sm text-[15px] leading-relaxed text-[#777777] sm:text-[18px]">
            {DEFAULT_FAQ_CONTENT.subtitle}
          </p>
        </div>

        <div className="min-w-0 lg:pt-[7px]">
          <FaqAccordion questions={questions} showPermalinks={false} />
        </div>
      </div>
    </section>
  );
}
