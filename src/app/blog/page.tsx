'use client';

import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BLOG_POSTS } from '@/data/catalog';
import type { BlogPost } from '@/types/store';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="bg-[#F8F5EF] min-h-screen">
      <div className="bg-[#EDE5D8]/65 border-b border-[#171411]/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97706]">
            Editorial Journal
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#171411]">
            Notes on Gold, Craft &amp; Bridal Curation
          </h1>
          <p className="text-sm sm:text-base text-[#77716A] max-w-2xl">
            Insights from our Lahore studio on 22k gold purity, heirloom care, and thoughtful
            gifting traditions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-[#FFFFFF] border border-[#171411]/10 rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#EDE5D8]">
                <LuxuryImage src={post.image} alt={post.title} />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#77716A]">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171411] leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#77716A] leading-relaxed">{post.excerpt}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171411] hover:text-[#D97706] transition-colors cursor-pointer w-fit"
                >
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPost.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171411]/60 backdrop-blur-xs"
          onClick={() => setSelectedPost(null)}
        >
          <article
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#F8F5EF] border border-[#171411]/15 rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label="Close article"
              className="sticky top-3 float-right mr-3 mt-3 w-10 h-10 rounded-sm bg-[#FFFFFF]/90 text-[#171411] hover:bg-[#171411] hover:text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] bg-[#EDE5D8]">
              <LuxuryImage src={selectedPost.image} alt={selectedPost.title} />
            </div>

            <div className="p-6 sm:p-10 space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#77716A]">
                <span>{selectedPost.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171411] leading-tight">
                {selectedPost.title}
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#171411]/85 leading-relaxed">
                {selectedPost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
