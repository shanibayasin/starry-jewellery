'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { MessageSquare, Share2, X } from 'lucide-react';

interface BlogComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

interface JewelryBlogPost {
  id: string;
  slug: string;
  dateDay: string;
  dateMonth: string;
  fullDate: string;
  category: string;
  title: string;
  author: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  content: string[];
  initialComments: BlogComment[];
  readTime: string;
}

const POSTS: JewelryBlogPost[] = [
  {
    id: 'post-1',
    slug: 'a-flat-picked-chair-made-of-a-seat-and-sticks',
    dateDay: '23',
    dateMonth: 'JUL',
    fullDate: 'July 23, 2016',
    category: 'WOODEN ACCESSORIES',
    title: 'A FLAT-PICKED CHAIR MADE OF A SEAT AND STICKS',
    author: 'S. Rogers',
    image: '/images/blog_peonies_tiffany_box.png',
    imageAlt:
      'White peonies next to an open robin egg blue jewelry gift box and pastel turquoise macarons',
    excerpt:
      'Parturient in potenti id rutrum duis torquent parturient sceler isque sit vestibulum a posuere scelerisque viverra urna. Egestas tristique vestib...',
    readTime: '4 min read',
    content: [
      'Parturient in potenti id rutrum duis torquent parturient scelerisque sit vestibulum a posuere scelerisque viverra urna. Egestas tristique vestibulum tincidunt, dictumst habitasse hac sociosqu curabitur nam.',
      'Delicate presentation begins long before a clasp is opened. Pairing soft white peonies with structured turquoise gift boxes and satin ribbon creates an immediate sense of occasion—echoing the timeless restraint of mid-century atelier packaging.',
      'When curating fine pieces for seasonal gifting, focus on tactile contrast: brushed sterling silver against matte velvet lining, crisp marble countertops balanced by organic petals, and restrained pastel hues that keep the jewelry unmistakably at center stage.',
      'Whether preparing a bespoke pendant or a minimalist bracelet set, small thoughtful rituals elevate every unboxing into a lasting memory.',
    ],
    initialComments: [],
  },
  {
    id: 'post-2',
    slug: 'a-light-filled-loft-in-new-york-city',
    dateDay: '23',
    dateMonth: 'JUL',
    fullDate: 'July 23, 2016',
    category: 'WOODEN ACCESSORIES',
    title: 'A LIGHT-FILLED LOFT IN NEW YORK CITY',
    author: 'S. Rogers',
    image: '/images/blog_crystal_earrings_lace.png',
    imageAlt:
      'Ornate antique gold filigree teardrop crystal earrings beside a faceted glass ring dish',
    excerpt:
      'Parturient in potenti id rutrum duis torquent parturient sceler isque sit vestibulum a posuere scelerisque viverra urna. Egestas tristique vestib...',
    readTime: '5 min read',
    content: [
      'Parturient in potenti id rutrum duis torquent parturient scelerisque sit vestibulum a posuere scelerisque viverra urna. Egestas tristique vestibulum tincidunt, dictumst habitasse hac sociosqu curabitur nam.',
      'Inside a sunlit Tribeca loft, diffused morning light turns heirloom filigree earrings and faceted crystal drops into quiet focal points across hand-embroidered lace and brushed glass trays.',
      'By keeping display surfaces pale and richly textured—linen, silk ribbon, and vintage pressed glass—warm antique gold catches subtle reflections without competing clutter.',
      'Simple daily care preserves that luminosity: store drop earrings flat on soft fabric trays, keep them clear of moisture, and polish gently with a dry microfiber cloth after evening wear.',
    ],
    initialComments: [],
  },
  {
    id: 'post-3',
    slug: 'wooden-letters-decor-by-famous-designer',
    dateDay: '23',
    dateMonth: 'JUL',
    fullDate: 'July 23, 2016',
    category: 'WOODEN ACCESSORIES',
    title: 'WOODEN LETTERS DECOR BY FAMOUS DESIGNER',
    author: 'S. Rogers',
    image: '/images/blog_pink_gift_box_earrings.png',
    imageAlt:
      'Hand untying a blush pink satin ribbon on a jewelry box with crystal earrings',
    excerpt:
      'A sed a risusat luctus esta anibh rhoncus hendrerit blandit nam rutrum sitmiad hac. Cras a vestibulum a varius adipiscing ut dignissim ullamcorper...',
    readTime: '3 min read',
    content: [
      'A sed a risus at luctus esta a nibh rhoncus hendrerit blandit nam rutrum sit mi ad hac. Cras a vestibulum a varius adipiscing ut dignissim ullamcorper, parturient nec mus aenean.',
      'Blush-toned presentation boxes paired with hand-tied satin ribbons lend understated warmth to everyday fine jewelry.',
      'Thoughtful studio packaging is more than protection—it reflects the precision and balance of the craftspeople who shaped each prong, bezel, and pavé setting inside.',
      'Keep favorite stud earrings organized by pairing individual velvet inserts inside shallow drawer trays so every piece stays ready for effortless daily styling.',
    ],
    initialComments: [],
  },
];

const COMMENTS_STORAGE_KEY = 'jewelry_design_blog_comments_v1';

function buildInitialComments(): Record<string, BlogComment[]> {
  const defaults: Record<string, BlogComment[]> = {};
  for (const post of POSTS) defaults[post.id] = post.initialComments;
  return defaults;
}

export function JewelryBlogSection() {
  const [activePost, setActivePost] = useState<JewelryBlogPost | null>(null);
  const [focusComments, setFocusComments] = useState(false);
  const [commentsByPost, setCommentsByPost] =
    useState<Record<string, BlogComment[]>>(buildInitialComments);
  const [commentsStorageReady, setCommentsStorageReady] = useState(false);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [toast, setToast] = useState('');
  const commentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COMMENTS_STORAGE_KEY);
      if (saved) {
        setCommentsByPost((current) => ({
          ...current,
          ...(JSON.parse(saved) as Record<string, BlogComment[]>),
        }));
      }
      setCommentsStorageReady(true);
    } catch {
      // Keep the reader usable when browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    if (!commentsStorageReady) return;
    try {
      localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(commentsByPost));
    } catch {
      // Keep the reader usable when browser storage is unavailable.
    }
  }, [commentsByPost, commentsStorageReady]);

  useEffect(() => {
    if (!activePost) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePost(null);
    };
    document.addEventListener('keydown', handleEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [activePost]);

  useEffect(() => {
    if (activePost && focusComments) {
      window.setTimeout(() => commentsRef.current?.scrollIntoView({ block: 'start' }), 80);
    }
  }, [activePost, focusComments]);

  const openPost = (post: JewelryBlogPost, openAtComments = false) => {
    setFocusComments(openAtComments);
    setActivePost(post);
  };

  const addComment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activePost || !commentAuthor.trim() || !commentText.trim()) return;
    const comment: BlogComment = {
      id: `c-${Date.now()}`,
      author: commentAuthor.trim(),
      text: commentText.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setCommentsByPost((current) => ({
      ...current,
      [activePost.id]: [...(current[activePost.id] ?? []), comment],
    }));
    setCommentAuthor('');
    setCommentText('');
    setToast('Comment posted');
  };

  const sharePost = async (post: JewelryBlogPost) => {
    const url = `${window.location.origin}${window.location.pathname}#${post.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setToast('Article link copied to clipboard');
    } catch {
      setToast(`Ready to share: ${post.title}`);
    }
  };

  return (
    <>
      <section
        id="jewelry-design-blog"
        aria-labelledby="jewelry-blog-heading"
        className="w-full bg-[#f4f4f4] px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8"
      >
        <div className="mx-auto max-w-[1170px]">
          <header className="mb-10 text-center sm:mb-11">
            <p className="font-serif text-[17px] font-normal italic leading-[1.3] text-[#c29958] sm:text-[18px]">
              Adipisicing elit
            </p>
            <h2
              id="jewelry-blog-heading"
              className="mt-1 text-[23px] font-normal uppercase leading-[1.25] tracking-[0.04em] text-[#242424] sm:text-[26px]"
            >
              JEWELRY DESIGN BLOG
            </h2>
            <p className="mx-auto mt-2.5 max-w-[520px] text-[13px] leading-[1.55] text-[#8d8d8d]">
              There are many variations of passages of lorem ipsum available.
            </p>
          </header>

          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-3 md:gap-[28px] lg:gap-[30px]">
            {POSTS.map((post) => {
              const count = commentsByPost[post.id]?.length ?? post.initialComments.length;
              return (
                <article key={post.id} className="group flex flex-col items-center text-center">
                  <div className="relative w-full">
                    <button
                      type="button"
                      onClick={() => openPost(post)}
                      aria-label={`Read ${post.title}`}
                      className="block aspect-[1.42/1] w-full cursor-pointer overflow-hidden bg-[#eaeaea] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c29958] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f4f4]"
                    >
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        width={1029}
                        height={768}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        quality={85}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </button>
                    <div
                      aria-label={`Published ${post.fullDate}`}
                      className="pointer-events-none absolute left-3 top-3 z-10 flex h-[52px] w-[48px] select-none flex-col items-center justify-center bg-white leading-none shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                    >
                      <span className="text-[19px] font-normal tracking-[-0.01em] text-[#2f2f2f] tabular-nums">
                        {post.dateDay}
                      </span>
                      <span className="mt-[3px] text-[10px] font-semibold uppercase tracking-[0.07em] text-[#4c4c4c]">
                        {post.dateMonth}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setToast(`Showing posts in ${post.category}`)}
                      className="absolute -bottom-[11px] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap bg-[#c29958] px-3 py-[6px] text-[9.5px] font-semibold uppercase leading-none tracking-[0.08em] text-white transition-colors duration-150 hover:bg-[#ad8443] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#242424] cursor-pointer"
                    >
                      {post.category}
                    </button>
                  </div>

                  <div className="flex w-full flex-col items-center px-2 pt-[26px]">
                    <h3 className="max-w-[330px] text-[14px] font-normal uppercase leading-[1.45] tracking-[0.025em] text-[#242424] sm:text-[15px]">
                      <button
                        type="button"
                        onClick={() => openPost(post)}
                        className="cursor-pointer text-center transition-colors duration-150 hover:text-[#c29958] focus:outline-none focus-visible:underline"
                      >
                        {post.title}
                      </button>
                    </h3>
                    <div className="mt-2.5 flex items-center justify-center gap-2.5 text-[11.5px] leading-none text-[#9b9b9b]">
                      <div className="inline-flex items-center gap-1.5">
                        <span>Posted by</span>
                        <span className="h-[18px] w-[18px] rounded-full bg-[#d8c5a5]" />
                        <span className="font-medium text-[#8a8a8a]">{post.author}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openPost(post, true)}
                        aria-label={`${count} comments on ${post.title}`}
                        className="relative inline-flex cursor-pointer items-center p-1 text-[#9b9b9b] transition-colors hover:text-[#c29958] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c29958]"
                      >
                        <MessageSquare className="h-[13px] w-[13px]" strokeWidth={1.7} />
                        <span className="ml-[3px] text-[10px] font-medium tabular-nums text-[#8a8a8a]">
                          {count}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void sharePost(post)}
                        aria-label={`Share ${post.title}`}
                        className="inline-flex cursor-pointer items-center p-1 text-[#9b9b9b] transition-colors hover:text-[#c29958] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c29958]"
                      >
                        <Share2 className="h-[13px] w-[13px]" strokeWidth={1.7} />
                      </button>
                    </div>
                    <p className="mt-3 max-w-[335px] font-serif text-[12.5px] italic leading-[1.7] text-[#777777]">
                      {post.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => openPost(post)}
                      className="mt-4 inline-flex min-h-[36px] cursor-pointer items-center justify-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#c29958] transition-colors duration-150 hover:text-[#8f6e34] hover:underline hover:underline-offset-4 focus:outline-none focus-visible:underline"
                    >
                      CONTINUE READING
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#242424]/70 p-4"
          onClick={() => setActivePost(null)}
        >
          <article
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto bg-[#f4f4f4] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center bg-white text-[#242424] hover:bg-[#242424] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <Image
              src={activePost.image}
              alt={activePost.imageAlt}
              width={1029}
              height={768}
              sizes="(max-width: 768px) 100vw, 700px"
              quality={85}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="space-y-5 p-6 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#c29958]">
                {activePost.category} · {activePost.fullDate}
              </p>
              <h2 className="font-serif text-3xl font-normal uppercase leading-tight text-[#242424] sm:text-4xl">
                {activePost.title}
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-[#555555] sm:text-base">
                {activePost.content.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div ref={commentsRef} className="scroll-mt-4 border-t border-[#dedede] pt-7">
                <h3 className="font-serif text-2xl text-[#242424]">Comments</h3>
                <div className="mt-4 space-y-4">
                  {(commentsByPost[activePost.id] ?? activePost.initialComments).map((comment) => (
                    <article key={comment.id} className="border-b border-[#dedede] pb-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-[#242424]">{comment.author}</p>
                        <time className="text-[11px] text-[#999999]">{comment.createdAt}</time>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#666666]">{comment.text}</p>
                    </article>
                  ))}
                  {(commentsByPost[activePost.id] ?? activePost.initialComments).length === 0 && (
                    <p className="text-sm text-[#777777]">No comments yet. Be the first to respond.</p>
                  )}
                </div>

                <form onSubmit={addComment} className="mt-6 space-y-3">
                  <input
                    value={commentAuthor}
                    onChange={(event) => setCommentAuthor(event.target.value)}
                    aria-label="Comment author"
                    placeholder="Your name"
                    required
                    className="w-full border border-[#d8d8d8] bg-white px-3 py-2 text-sm text-[#242424] outline-none focus:border-[#c29958]"
                  />
                  <textarea
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                    aria-label="Comment"
                    placeholder="Write a comment..."
                    required
                    rows={4}
                    className="w-full resize-y border border-[#d8d8d8] bg-white px-3 py-2 text-sm text-[#242424] outline-none focus:border-[#c29958]"
                  />
                  <button
                    type="submit"
                    className="bg-[#c29958] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-[#ad8443]"
                  >
                    Post Comment
                  </button>
                </form>
              </div>
            </div>
          </article>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 whitespace-nowrap bg-[#242424] px-4 py-2.5 text-[12px] tracking-wide text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </>
  );
}
