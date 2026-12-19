import Link from "next/link";
import Image from "next/image";
import { blogs } from "@/app/data/blogs";

export const metadata = {
  title: "Blog & Insights | Monarch",
  description: "Latest updates, architecture stories, and community insights from Monarch.",
};

export default function BlogPage() {
  return (
    <main className="w-full bg-white">
      {/* HERO HEADER using your blog-bg & hero-heading classes */}
      <section className="w-full bg-blog-bg px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blog-accent">
            Journal & Updates
          </p>
          <h1 className="hero-heading text-primary">
            Stories & Insights
          </h1>
          <p className="section-subtext mx-auto mt-2 max-w-2xl text-dark-blue">
            Explore architecture highlights, neighborhood growth, and lifestyle
            updates from our community.
          </p>
        </div>
      </section>

      {/* BLOG CARDS GRID */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-16 lg:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-[#E5E5E5] bg-[#FAFAFA] transition-shadow duration-300 hover:shadow-lg"
            >
              {/* Thumbnail */}
              <Link
                href={`/blog/${post.slug}`}
                className="relative h-[240px] w-full overflow-hidden bg-gray-100"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center justify-between text-xs font-medium text-blog-accent">
                  <span className="rounded-full bg-blog-bg px-3 py-1">
                    {post.category}
                  </span>
                  <span className="text-[#5C5C5C]">{post.readTime}</span>
                </div>

                <h2 className="mb-2 text-xl font-bold leading-snug text-dark-blue transition-colors group-hover:text-accent">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-[#5C5C5C]">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#E5E5E5] pt-4">
                  <span className="text-xs text-[#6B6B6B]">{post.date}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="pill-btn !px-4 !py-2 !text-xs"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}