'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Minus, Plus } from 'lucide-react';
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
            className="font-semibold text-[#4C4C4C] underline decoration-[#5A5A5A] underline-offset-2"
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
          className="font-semibold text-[#4C4C4C] underline decoration-[#5A5A5A] underline-offset-2"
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
  showPermalinks = false,
}: {
  questions: FaqQuestion[];
  showPermalinks?: boolean;
}) {
  const [openQuestionIds, setOpenQuestionIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const openLinkedQuestion = () => {
      const hash = window.location.hash.slice(1);
      const queryQuestion = new URLSearchParams(window.location.search).get('question');
      const targetId = hash.startsWith('faq-question-')
        ? hash.slice('faq-question-'.length)
        : queryQuestion;
      if (!targetId || !questions.some((question) => question.id === targetId)) return;

      setOpenQuestionIds((current) => new Set(current).add(targetId));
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
    <div className="divide-y divide-[#E8DFC9] border-y border-[#E8DFC9]">
      {questions.map((question) => {
        const isOpen = openQuestionIds.has(question.id);
        const questionId = `faq-question-${question.id}`;
        const answerId = `${questionId}-answer`;

        return (
          <article key={question.id} id={questionId} className="scroll-mt-28">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() =>
                  setOpenQuestionIds((current) => {
                    const next = new Set(current);
                    if (next.has(question.id)) next.delete(question.id);
                    else next.add(question.id);
                    return next;
                  })
                }
                className="group flex h-[62px] min-h-[62px] min-w-0 flex-1 items-center justify-between gap-5 py-0 text-left font-sans text-[15px] font-medium text-[#292929] sm:h-[70px] sm:min-h-[70px] sm:text-[18px]"
              >
                <span>{question.question}</span>
                {isOpen ? (
                  <Minus aria-hidden="true" className="h-3 w-3 shrink-0 text-[#A87328]" />
                ) : (
                  <Plus aria-hidden="true" className="h-3 w-3 shrink-0 text-[#A87328]" />
                )}
              </button>
            </div>
            <div
              id={answerId}
              role="region"
              aria-label={question.question}
              aria-hidden={!isOpen}
              className={`${
                isOpen
                  ? 'grid grid-rows-[1fr] opacity-100'
                  : 'hidden'
              } transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="max-w-3xl pb-5 pr-8 text-sm leading-7 text-[#746D63] sm:pb-6 sm:text-[16px]">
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
