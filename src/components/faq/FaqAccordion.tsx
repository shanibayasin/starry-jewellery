'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Link2, Plus } from 'lucide-react';
import type { FaqQuestion, FaqAnswerLink } from '@/types/faq';

function renderAnswer(answer: string, links: FaqAnswerLink[]) {
  const sortedLinks = [...links].sort((left, right) => right.label.length - left.label.length);
  const matchingLinks = sortedLinks.filter((link) =>
    answer.toLocaleLowerCase().includes(link.label.toLocaleLowerCase())
  );
  const linkByLabel = new Map(
    matchingLinks.map((link) => [link.label.toLocaleLowerCase(), link])
  );
  const expression = matchingLinks.length
    ? new RegExp(
        `(${matchingLinks.map((link) => link.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
        'gi'
      )
    : null;
  const parts: ReactNode[] = [];
  let position = 0;
  let match: RegExpExecArray | null;

  if (expression) {
    while ((match = expression.exec(answer)) !== null) {
      if (match.index > position) parts.push(answer.slice(position, match.index));
      const link = linkByLabel.get(match[0].toLocaleLowerCase());
      parts.push(
        link ? (
          <Link
            key={`${link.href}-${match.index}`}
            href={link.href}
            className="font-semibold text-[#59412A] underline decoration-[#B58A4D] underline-offset-2 hover:text-[#3B2117]"
          >
            {match[0]}
          </Link>
        ) : match[0]
      );
      position = match.index + match[0].length;
    }
  }
  if (position < answer.length) parts.push(answer.slice(position));

  const unmatchedLinks = links.filter((link) => !matchingLinks.includes(link));
  if (unmatchedLinks.length > 0) {
    parts.push(' Related: ');
    unmatchedLinks.forEach((link, index) => {
      if (index > 0) parts.push(', ');
      parts.push(
        <Link
          key={link.href}
          href={link.href}
          className="font-semibold text-[#59412A] underline decoration-[#B58A4D] underline-offset-2 hover:text-[#3B2117]"
        >
          {link.label}
        </Link>
      );
    });
    parts.push('.');
  }

  return parts;
}

export function FaqAccordion({
  questions,
  showPermalinks = true,
}: {
  questions: FaqQuestion[];
  showPermalinks?: boolean;
}) {
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(null);

  useEffect(() => {
    const openLinkedQuestion = () => {
      const hash = window.location.hash.slice(1);
      const queryQuestion = new URLSearchParams(window.location.search).get('question');
      const targetId = hash.startsWith('faq-question-')
        ? hash.slice('faq-question-'.length)
        : queryQuestion;
      if (!targetId || !questions.some((question) => question.id === targetId)) return;

      setOpenQuestionId(targetId);
      window.requestAnimationFrame(() => {
        document.getElementById(`faq-question-${targetId}`)?.scrollIntoView({
          block: 'start',
          behavior: 'smooth',
        });
      });
    };

    openLinkedQuestion();
    window.addEventListener('hashchange', openLinkedQuestion);
    return () => window.removeEventListener('hashchange', openLinkedQuestion);
  }, [questions]);

  return (
    <div className="divide-y divide-[#E8DFC9] border-t border-[#E8DFC9]">
      {questions.map((question) => {
        const isOpen = openQuestionId === question.id;
        const questionId = `faq-question-${question.id}`;
        const answerId = `${questionId}-answer`;

        return (
          <article key={question.id} id={questionId} className="scroll-mt-28">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenQuestionId(isOpen ? null : question.id)}
                className="group flex min-h-[62px] min-w-0 flex-1 items-center justify-between gap-5 py-4 text-left font-sans text-[15px] font-medium text-[#29251F] transition-colors hover:text-[#80581E] sm:min-h-[78px] sm:text-[17px]"
              >
                <span>{question.question}</span>
                <Plus
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[#9A7138] transition-transform duration-300 ease-out ${
                    isOpen ? 'rotate-45' : 'group-hover:scale-110'
                  }`}
                />
              </button>
              {showPermalinks && (
                <Link
                  href={`/faq#${questionId}`}
                  aria-label={`Open a direct link to: ${question.question}`}
                  onClick={() => setOpenQuestionId(question.id)}
                  className="rounded-full p-2 text-[#9A7138] transition-colors hover:bg-[#F4EBDD] hover:text-[#5A2E1B]"
                >
                  <Link2 aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div
              id={answerId}
              role="region"
              aria-label={question.question}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="max-w-3xl pb-5 pr-8 text-sm leading-7 text-[#746D63] sm:pb-6 sm:text-[15px]">
                  <p>{renderAnswer(question.answer, question.links)}</p>
                  {question.needsConfiguration && (
                    <p className="mt-3 rounded-lg border border-[#D8B878]/50 bg-[#FBF4E6] px-3.5 py-2.5 text-xs leading-relaxed text-[#6A4D21]">
                      This store detail is awaiting confirmation. Please contact support before
                      relying on it for an order.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
