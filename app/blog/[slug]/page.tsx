import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost, getBlogPosts } from "@/lib/blog";
import {
  CartographicBackdrop,
  HairlineDivider,
  SiteNav,
} from "../../components/BrandMotifs";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  return {
    title: post ? `${post.title} | Mithran Mohanraj` : "Post not found | Blog",
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  return (
    <div className="paper-grain relative min-h-dvh">
      <CartographicBackdrop />
      <SiteNav active="blog" />

      <main className="relative z-10 mx-auto max-w-3xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32">
        <div className="rounded-xl border border-[#6e5846]/30 bg-[#f7f2e7]/94 p-6 shadow-[0_20px_50px_-28px_rgba(35,19,32,0.35)] sm:p-10 md:p-12">
          <header className="mb-8 flex flex-col items-center text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8f1b18] transition-colors hover:text-[#c93d1c]"
            >
              <span aria-hidden="true">&larr;</span>
              <span>All Posts</span>
            </Link>

            {post.date && (
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#8f1b18]">
                {post.date}
              </p>
            )}

            <h1 className="ember-title mt-2.5 font-display text-2xl font-bold leading-snug tracking-[0.04em] sm:text-4xl">
              {post.title}
            </h1>

            <HairlineDivider className="mt-6" />
          </header>

          <article
            className="hg-prose"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <footer className="mt-12 flex items-center justify-between border-t border-[#6e5846]/25 pt-6">
            <Link
              href="/blog"
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#8f1b18] transition-colors hover:text-[#c93d1c]"
            >
              &larr; Back to All Posts
            </Link>
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#5a4650] transition-colors hover:text-[#8f1b18]"
            >
              Portfolio &rarr;
            </Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
