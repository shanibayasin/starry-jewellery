'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminUi';
import { FAQ_LINK_OPTIONS } from '@/data/faqLinkOptions';
import type { FaqAnswerLink, FaqContent, FaqQuestion } from '@/types/faq';

interface AdminFaqResponse {
  faq?: FaqContent;
  databaseConfigured?: boolean;
  error?: string | { issues?: Array<{ message?: string }> };
}

function getErrorMessage(error: AdminFaqResponse['error'], fallback: string): string {
  if (typeof error === 'string') return error;
  return error?.issues?.[0]?.message || fallback;
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function AdminFaqsPage() {
  const [faq, setFaq] = useState<FaqContent | null>(null);
  const [databaseConfigured, setDatabaseConfigured] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [questionSearch, setQuestionSearch] = useState('');

  const loadFaq = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/admin/faq', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      const result = (await response.json()) as AdminFaqResponse;
      if (!response.ok || !result.faq) {
        throw new Error(getErrorMessage(result.error, 'Could not load FAQ management data.'));
      }
      setFaq(result.faq);
      setDatabaseConfigured(result.databaseConfigured === true);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load FAQ management data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFaq();
  }, [loadFaq]);

  const sortedCategories = useMemo(
    () => (faq?.categories ?? []).slice().sort((left, right) => left.displayOrder - right.displayOrder),
    [faq?.categories]
  );
  const sortedQuestions = useMemo(() => {
    if (!faq) return [];
    const categoryOrder = new Map(
      sortedCategories.map((category, index) => [category.id, index])
    );
    return faq.questions
      .filter((question) => {
        const search = questionSearch.trim().toLocaleLowerCase();
        return (
          !search ||
          question.question.toLocaleLowerCase().includes(search) ||
          question.answer.toLocaleLowerCase().includes(search)
        );
      })
      .slice()
      .sort(
        (left, right) =>
          (categoryOrder.get(left.categoryId) ?? Number.MAX_SAFE_INTEGER) -
            (categoryOrder.get(right.categoryId) ?? Number.MAX_SAFE_INTEGER) ||
          left.displayOrder - right.displayOrder
      );
  }, [faq, questionSearch, sortedCategories]);

  const updateCategory = (id: string, updates: Partial<FaqContent['categories'][number]>) => {
    setFaq((current) =>
      current
        ? {
            ...current,
            categories: current.categories.map((category) =>
              category.id === id ? { ...category, ...updates } : category
            ),
          }
        : current
    );
    setSaveMessage(null);
  };

  const moveCategory = (id: string, direction: -1 | 1) => {
    setFaq((current) => {
      if (!current) return current;
      const categories = current.categories
        .slice()
        .sort((left, right) => left.displayOrder - right.displayOrder);
      const index = categories.findIndex((category) => category.id === id);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= categories.length) return current;
      [categories[index], categories[target]] = [categories[target], categories[index]];
      return {
        ...current,
        categories: categories.map((category, order) => ({
          ...category,
          displayOrder: order + 1,
        })),
      };
    });
    setSaveMessage(null);
  };

  const addCategory = (event: FormEvent) => {
    event.preventDefault();
    const name = newCategoryName.trim();
    if (!faq || !name) return;
    if (faq.categories.some((category) => category.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      setError('A category with this name already exists.');
      return;
    }
    const slug = name.toLocaleLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'category';
    const id = `${slug}-${Date.now().toString(36)}`;
    setFaq({
      ...faq,
      categories: [
        ...faq.categories,
        { id, name, displayOrder: faq.categories.length + 1, isActive: true },
      ],
    });
    setNewCategoryName('');
    setError(null);
    setSaveMessage(null);
  };

  const deleteCategory = (id: string) => {
    if (!faq) return;
    if (faq.questions.some((question) => question.categoryId === id)) {
      setError('Move or delete this category’s questions before deleting the category.');
      return;
    }
    setFaq({
      ...faq,
      categories: faq.categories
        .filter((category) => category.id !== id)
        .map((category, index) => ({ ...category, displayOrder: index + 1 })),
    });
    setError(null);
    setSaveMessage(null);
  };

  const updateQuestion = (id: string, updates: Partial<FaqQuestion>) => {
    setFaq((current) =>
      current
        ? {
            ...current,
            questions: current.questions.map((question) =>
              question.id === id ? { ...question, ...updates } : question
            ),
          }
        : current
    );
    setSaveMessage(null);
  };

  const moveQuestion = (question: FaqQuestion, direction: -1 | 1) => {
    setFaq((current) => {
      if (!current) return current;
      const group = current.questions
        .filter((item) => item.categoryId === question.categoryId)
        .sort((left, right) => left.displayOrder - right.displayOrder);
      const index = group.findIndex((item) => item.id === question.id);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= group.length) return current;
      [group[index], group[target]] = [group[target], group[index]];
      return {
        ...current,
        questions: current.questions.map((item) => {
          const order = group.findIndex((groupItem) => groupItem.id === item.id);
          return order < 0 ? item : { ...item, displayOrder: order + 1 };
        }),
      };
    });
    setSaveMessage(null);
  };

  const addQuestion = () => {
    if (!faq) return;
    const category = sortedCategories[0];
    if (!category) {
      setError('Create a category before adding a question.');
      return;
    }
    const existingOrders = faq.questions
      .filter((question) => question.categoryId === category.id)
      .map((question) => question.displayOrder);
    const newQuestion: FaqQuestion = {
      id: createId('question'),
      categoryId: category.id,
      question: '',
      answer: 'Add a helpful answer before publishing this question.',
      links: [],
      displayOrder: Math.max(0, ...existingOrders) + 1,
      isActive: false,
      needsConfiguration: true,
    };
    setFaq({ ...faq, questions: [...faq.questions, newQuestion] });
    setError(null);
    setSaveMessage(null);
  };

  const deleteQuestion = (id: string) => {
    setFaq((current) =>
      current
        ? { ...current, questions: current.questions.filter((question) => question.id !== id) }
        : current
    );
    setSaveMessage(null);
  };

  const updateQuestionLink = (question: FaqQuestion, index: number, updates: Partial<FaqAnswerLink>) => {
    updateQuestion(question.id, {
      links: question.links.map((link, linkIndex) =>
        linkIndex === index ? { ...link, ...updates } : link
      ),
    });
  };

  const addQuestionLink = (question: FaqQuestion) => {
    if (question.links.length >= 8) {
      setError('Each answer can have up to eight links.');
      return;
    }
    updateQuestion(question.id, {
      links: [...question.links, { ...FAQ_LINK_OPTIONS[0] }],
    });
  };

  const saveFaq = async () => {
    if (!faq || !databaseConfigured) return;
    setSaving(true);
    setError(null);
    setSaveMessage(null);
    try {
      const response = await fetch('/api/admin/faq', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: faq.title,
          subtitle: faq.subtitle,
          categories: faq.categories,
          questions: faq.questions,
        }),
      });
      const result = (await response.json()) as AdminFaqResponse;
      if (!response.ok || !result.faq) {
        throw new Error(getErrorMessage(result.error, 'Could not save FAQ content.'));
      }
      setFaq(result.faq);
      setSaveMessage('FAQ changes saved to MongoDB.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save FAQ content.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="FAQ Management"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'FAQ Management' }]}
      />

      {error && (
        <div role="alert" className="flex items-start justify-between gap-4 rounded-xl border border-[#B94A3E]/30 bg-[#FDE9E7] px-4 py-3 text-sm text-[#8C2E24]">
          <span>{error}</span>
          <button type="button" aria-label="Dismiss error" onClick={() => setError(null)}>
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {!databaseConfigured && !loading && !error && (
        <p role="status" className="rounded-xl border border-[#D8B878]/50 bg-[#FBF4E6] px-4 py-3 text-sm leading-6 text-[#6A4D21]">
          MongoDB is not configured in this environment. You can review the starter FAQs, but
          changes cannot be persisted until MONGODB_URI is configured.
        </p>
      )}
      {saveMessage && (
        <p role="status" className="rounded-xl border border-[#6B9E77]/35 bg-[#EFF7EF] px-4 py-3 text-sm text-[#28633B]">
          {saveMessage}
        </p>
      )}

      {loading ? (
        <p role="status" className="rounded-2xl border border-[#EAE0D5] bg-white p-8 text-center text-sm text-[#7A5B4C]">
          Loading FAQ content…
        </p>
      ) : !faq ? (
        <button type="button" onClick={() => void loadFaq()} className="rounded-full bg-[#5A2E1B] px-5 py-3 text-sm font-semibold text-white">
          Try again
        </button>
      ) : (
        <>
          <section className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-[#3B2117]">FAQ Categories</h2>
                <p className="mt-1 text-xs leading-5 text-[#7A5B4C]">
                  Rename, reorder, publish, or remove categories. Move questions elsewhere before
                  deleting a category.
                </p>
              </div>
              <form onSubmit={addCategory} className="flex w-full gap-2 sm:w-auto">
                <input
                  value={newCategoryName}
                  onChange={(event) => setNewCategoryName(event.target.value)}
                  aria-label="New category name"
                  placeholder="New category name"
                  maxLength={100}
                  className="min-w-0 flex-1 rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-sm sm:w-56"
                />
                <button type="submit" className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#462214]">
                  <Plus className="h-4 w-4" /> Add
                </button>
              </form>
            </div>

            <div className="mt-5 divide-y divide-[#F0E7DE]">
              {sortedCategories.map((category, index) => {
                const hasQuestions = faq.questions.some((question) => question.categoryId === category.id);
                return (
                  <div key={category.id} className="flex flex-wrap items-center gap-2 py-3 first:pt-0 last:pb-0">
                    <input
                      value={category.name}
                      onChange={(event) => updateCategory(category.id, { name: event.target.value })}
                      aria-label={`Category ${index + 1} name`}
                      maxLength={100}
                      className="min-w-[180px] flex-1 rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-sm"
                    />
                    <span className="text-[11px] text-[#8C6D5E]">
                      {faq.questions.filter((question) => question.categoryId === category.id).length} questions
                    </span>
                    <button
                      type="button"
                      aria-label={`Move ${category.name} up`}
                      disabled={index === 0}
                      onClick={() => moveCategory(category.id, -1)}
                      className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] disabled:opacity-35"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move ${category.name} down`}
                      disabled={index === sortedCategories.length - 1}
                      onClick={() => moveCategory(category.id, 1)}
                      className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] disabled:opacity-35"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`${category.isActive ? 'Deactivate' : 'Activate'} ${category.name}`}
                      onClick={() => updateCategory(category.id, { isActive: !category.isActive })}
                      className={`rounded-lg px-3 py-2 text-xs font-semibold ${category.isActive ? 'bg-[#EAF4EA] text-[#28633B]' : 'bg-[#F1EDE8] text-[#746D63]'}`}
                    >
                      {category.isActive ? 'Active' : 'Inactive'}
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${category.name}`}
                      disabled={hasQuestions || faq.categories.length <= 1}
                      title={hasQuestions ? 'Move or delete its questions first' : undefined}
                      onClick={() => deleteCategory(category.id)}
                      className="rounded-lg border border-[#E4D5C7] p-2 text-[#A53F35] disabled:opacity-35"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#3B2117]">Questions &amp; Answers</h2>
                <p className="mt-1 text-xs text-[#7A5B4C]">
                  {faq.questions.length} questions · links are restricted to verified internal pages.
                </p>
              </div>
              <div className="flex w-full gap-2 sm:w-auto">
                <input
                  type="search"
                  value={questionSearch}
                  onChange={(event) => setQuestionSearch(event.target.value)}
                  aria-label="Search FAQ questions in admin"
                  placeholder="Find a question..."
                  className="min-w-0 flex-1 rounded-xl border border-[#E4D5C7] bg-white px-3 py-2 text-sm sm:w-56"
                />
                <button type="button" onClick={addQuestion} className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#462214]">
                  <Plus className="h-4 w-4" /> Add question
                </button>
              </div>
            </div>

            {sortedQuestions.length === 0 ? (
              <p className="rounded-xl border border-[#EAE0D5] bg-white p-8 text-center text-sm text-[#7A5B4C]">
                No FAQ questions match this search.
              </p>
            ) : (
              sortedQuestions.map((question) => {
                const categoryQuestions = faq.questions
                  .filter((item) => item.categoryId === question.categoryId)
                  .sort((left, right) => left.displayOrder - right.displayOrder);
                const index = categoryQuestions.findIndex((item) => item.id === question.id);
                return (
                  <article key={question.id} className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] sm:p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${question.isActive ? 'bg-[#EAF4EA] text-[#28633B]' : 'bg-[#F1EDE8] text-[#746D63]'}`}>
                        {question.isActive ? 'Published' : 'Draft'}
                      </span>
                      {question.needsConfiguration && (
                        <span className="rounded-full bg-[#FBF0D8] px-2.5 py-1 text-[10px] font-semibold text-[#80581E]">
                          Needs store configuration
                        </span>
                      )}
                      <div className="ml-auto flex items-center gap-1">
                        <button type="button" aria-label="Move question up within category" disabled={index === 0} onClick={() => moveQuestion(question, -1)} className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] disabled:opacity-35">
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button type="button" aria-label="Move question down within category" disabled={index === categoryQuestions.length - 1} onClick={() => moveQuestion(question, 1)} className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31] disabled:opacity-35">
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button type="button" aria-label={question.isActive ? 'Deactivate question' : 'Activate question'} onClick={() => updateQuestion(question.id, { isActive: !question.isActive })} className="rounded-lg border border-[#E4D5C7] p-2 text-[#5A3E31]">
                          {question.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                        <button type="button" aria-label="Delete question" onClick={() => deleteQuestion(question.id)} className="rounded-lg border border-[#E4D5C7] p-2 text-[#A53F35]">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_240px]">
                      <label className="block text-xs font-semibold text-[#5A3E31]">
                        Question
                        <input
                          value={question.question}
                          onChange={(event) => updateQuestion(question.id, { question: event.target.value })}
                          maxLength={240}
                          placeholder="Write the customer question"
                          className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm font-normal text-[#3B2117]"
                        />
                      </label>
                      <label className="block text-xs font-semibold text-[#5A3E31]">
                        Category
                        <select
                          value={question.categoryId}
                          onChange={(event) => {
                            const destination = faq.categories.find((category) => category.id === event.target.value);
                            const order = Math.max(
                              0,
                              ...faq.questions
                                .filter((item) => item.categoryId === event.target.value)
                                .map((item) => item.displayOrder)
                            );
                            updateQuestion(question.id, {
                              categoryId: event.target.value,
                              displayOrder: order + 1,
                            });
                            if (!destination) setError('Select a valid FAQ category.');
                          }}
                          className="mt-1.5 w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm font-normal text-[#3B2117]"
                        >
                          {sortedCategories.map((category) => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="mt-3 block text-xs font-semibold text-[#5A3E31]">
                      Answer
                      <textarea
                        value={question.answer}
                        onChange={(event) => updateQuestion(question.id, { answer: event.target.value })}
                        maxLength={5000}
                        rows={4}
                        placeholder="Write a clear, helpful answer"
                        className="mt-1.5 w-full resize-y rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3.5 py-2.5 text-sm font-normal leading-6 text-[#3B2117]"
                      />
                    </label>

                    <div className="mt-3 flex flex-wrap gap-5">
                      <label className="inline-flex items-center gap-2 text-xs text-[#5A3E31]">
                        <input
                          type="checkbox"
                          checked={question.needsConfiguration}
                          onChange={(event) => updateQuestion(question.id, { needsConfiguration: event.target.checked })}
                          className="h-4 w-4 accent-[#80581E]"
                        />
                        Mark policy details as awaiting store configuration
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs text-[#5A3E31]">
                        <input
                          type="checkbox"
                          checked={question.isActive}
                          onChange={(event) => updateQuestion(question.id, { isActive: event.target.checked })}
                          className="h-4 w-4 accent-[#80581E]"
                        />
                        Publish question
                      </label>
                    </div>

                    <div className="mt-5 border-t border-[#F0E7DE] pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#8B7860]">
                          Answer links
                        </h3>
                        <button type="button" onClick={() => addQuestionLink(question)} className="inline-flex items-center gap-1 text-xs font-semibold text-[#80581E] hover:text-[#3B2117]">
                          <Plus className="h-3.5 w-3.5" /> Add internal link
                        </button>
                      </div>
                      <div className="mt-3 space-y-2">
                        {question.links.map((answerLink, linkIndex) => (
                          <div key={`${question.id}-link-${linkIndex}`} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto]">
                            <label className="sr-only" htmlFor={`${question.id}-link-route-${linkIndex}`}>Link destination</label>
                            <select
                              id={`${question.id}-link-route-${linkIndex}`}
                              value={answerLink.href}
                              onChange={(event) => {
                                const option = FAQ_LINK_OPTIONS.find((item) => item.href === event.target.value);
                                if (option) updateQuestionLink(question, linkIndex, { href: option.href, label: option.label });
                              }}
                              className="min-w-0 rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs"
                            >
                              {FAQ_LINK_OPTIONS.map((option) => (
                                <option key={option.href} value={option.href}>{option.label} — {option.href}</option>
                              ))}
                            </select>
                            <label className="sr-only" htmlFor={`${question.id}-link-label-${linkIndex}`}>Link text</label>
                            <input
                              id={`${question.id}-link-label-${linkIndex}`}
                              value={answerLink.label}
                              onChange={(event) => updateQuestionLink(question, linkIndex, { label: event.target.value })}
                              maxLength={80}
                              placeholder="Link text"
                              className="min-w-0 rounded-lg border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-2 text-xs"
                            />
                            <button type="button" aria-label="Remove answer link" onClick={() => updateQuestion(question.id, { links: question.links.filter((_, currentIndex) => currentIndex !== linkIndex) })} className="justify-self-end rounded-lg border border-[#E4D5C7] p-2 text-[#A53F35]">
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                        {question.links.length === 0 && (
                          <p className="text-xs text-[#8C6D5E]">No links added to this answer.</p>
                        )}
                      </div>
                    </div>

                    <details className="mt-4 rounded-xl border border-[#EAE0D5] bg-[#FFFEFC]">
                      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-xs font-semibold text-[#5A3E31]">
                        <Eye className="h-4 w-4" /> Preview answer
                      </summary>
                      <div className="border-t border-[#EAE0D5] px-4 py-4">
                        <p className="text-xs font-bold text-[#3B2117]">
                          {question.question || 'Question preview'}
                        </p>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#665B4E]">
                          {question.answer || 'Add an answer before publishing.'}
                        </p>
                        {question.needsConfiguration && (
                          <p className="mt-3 text-xs text-[#80581E]">Store configuration notice will be shown.</p>
                        )}
                        <div className="mt-3 flex flex-wrap gap-3">
                          {question.links.map((answerLink, linkIndex) => (
                            <Link key={`${linkIndex}-${answerLink.href}`} href={answerLink.href} className="text-xs font-semibold text-[#80581E] underline underline-offset-4">
                              {answerLink.label || 'Link text'}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </details>
                  </article>
                );
              })
            )}
          </section>

          <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EAE0D5] bg-white/95 p-3 shadow-lg backdrop-blur">
            <p className="px-2 text-xs text-[#7A5B4C]">
              Changes are not published until saved.
            </p>
            <button
              type="button"
              onClick={() => void saveFaq()}
              disabled={!databaseConfigured || saving}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#5A2E1B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#462214] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving…' : 'Save FAQ content'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
