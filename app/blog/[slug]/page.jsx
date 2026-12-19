import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogs } from "@/app/data/blogs";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogs.find((item) => item.slug === slug);

  if (!post) {
    return { title: "Post Not Found | Monarch" };
  }

  return {
    title: `${post.title} | Monarch`,
    description: post.excerpt,
  };
}

export function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = blogs.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="w-full bg-white">
      {/* ARTICLE HEADER */}
      <section className="w-full bg-blog-bg px-5 py-14 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-blog-accent hover:text-primary"
          >
            ← Back to All Blogs
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-dark-blue">
            <span className="rounded-full bg-white px-3 py-1 font-medium text-blog-accent">
              {post.category}
            </span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="common-heading text-primary">
            {post.title}
          </h1>
        </div>
      </section>

      {/* FEATURED IMAGE */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="relative -mt-8 h-[260px] w-full overflow-hidden rounded-[12px] shadow-md sm:h-[380px] lg:h-[460px]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>

      {/* ARTICLE CONTENT (uses .legal-content from your globals.css) */}
      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16">
        <div
          className="legal-content section-subtext"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* BOTTOM NAVIGATION */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E5] pt-8">
          <Link href="/blog" className="pill-btn">
            ← More Articles
          </Link>
          <Link
            href="/"
            className="rounded-[10px] bg-primary px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Explore Monarch
          </Link>
        </div>
      </article>
    </main>
  );
}