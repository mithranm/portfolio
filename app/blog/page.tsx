import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";
import {
  CartographicBackdrop,
  HairlineDivider,
  SiteNav,
} from "../components/BrandMotifs";

export const metadata: Metadata = {
  title: "Blog | Mithran Mohanraj",
  description: "Writing by Mithran Mohanraj.",
};

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="paper-grain relative min-h-dvh">
      <CartographicBackdrop />
      <SiteNav active="blog" />

      <main className="relative z-10 mx-auto max-w-4xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32">
        <header className="flex flex-col items-center text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8f1b18] transition-colors hover:text-[#c93d1c]"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to Portfolio</span>
          </Link>

          <h1 className="ember-title mt-5 font-display text-4xl font-bold uppercase tracking-[0.12em] sm:text-5xl">
            Blog
          </h1>

          <HairlineDivider className="my-5" />

          <p className="max-w-xl font-serif text-xl italic text-[#4f3946] sm:text-2xl">
            Notes, ideas, and things I&apos;ve been working on.
          </p>
        </header>

        <section
          className="mt-12 grid grid-cols-1 gap-6"
          aria-label="Blog posts"
        >
          {posts.length > 0 ? (
            posts.map((post) => (
              <article
                key={post.slug}
                className="group overflow-hidden rounded-xl border border-[#6e5846]/30 bg-[#f7f2e7]/92 shadow-[0_12px_28px_-18px_rgba(35,19,32,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8f1b18]/60 hover:shadow-[0_18px_36px_-18px_rgba(143,27,24,0.3)]"
              >
                <Link
                  href={`/blog/${encodeURIComponent(post.slug)}`}
                  className="flex flex-col gap-5 p-6 no-underline sm:flex-row sm:items-center sm:justify-between sm:p-7"
                >
                  <div className="flex-1">
                    {post.date && (
                      <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#8f1b18]">
                        {post.date}
                      </p>
                    )}
                    <h2 className="mt-1.5 font-display text-xl font-bold tracking-[0.03em] text-[#231320] transition-colors group-hover:text-[#8f1b18] sm:text-2xl">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5a4650]">
                        {post.excerpt}
                      </p>
                    )}
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#8f1b18]">
                      <span>Read Entry</span>
                      <span
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    </span>
                  </div>

                  {post.coverImage && (
                    <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-md border border-[#6e5846]/25 bg-[#e6ddcc] sm:w-44">
                      <img
                        src={post.coverImage}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                </Link>
              </article>
            ))
          ) : (
            <p className="text-center font-serif text-lg italic text-[#5a4650]">
              No posts yet. Add a post folder with a prose.html file to
              public/blog.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
