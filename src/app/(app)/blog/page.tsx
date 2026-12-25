import React from "react";
import Image from "next/image";
import { getBlogPosts } from "@/lib/blog";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export const revalidate = 3600;

export default async function Page() {
  const { posts } = await getBlogPosts();

  return (
    <div className="min-h-screen bg-surface-stone pb-24 pt-[calc(var(--navbar-height)+2.5rem)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Engineers&apos; Ink
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Technical articles, reflections, and perspectives written by guild
            members and engineering undergraduates.
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="divide-y divide-surface-border rounded-xl border border-surface-border bg-white">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-5 p-6 no-underline transition-colors hover:bg-surface-stone/70 md:flex-row md:items-center"
              >
                {post.thumbnail && (
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-surface-stone md:w-60">
                    <Image
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      src={post.thumbnail}
                      alt={post.title}
                      width={250}
                      height={160}
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-theme-maroon">
                      {post.title}
                    </h2>
                    <ExternalLink
                      className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-theme-maroon"
                      aria-hidden="true"
                    />
                  </div>

                  {post.labels.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {post.labels.map((label, lIndex) => (
                        <span
                          key={lIndex}
                          className="rounded bg-surface-stone px-2.5 py-0.5 text-xs font-medium text-ink-muted"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex items-center gap-2.5">
                    {post.author.avatar && (
                      <Image
                        className="h-6 w-6 rounded-full object-cover"
                        src={post.author.avatar}
                        alt={post.author.name}
                        width={24}
                        height={24}
                      />
                    )}
                    <span className="text-sm font-medium text-ink-muted">
                      {post.author.name}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-surface-border bg-white p-12 text-center">
            <h2 className="font-display text-xl font-semibold text-ink">
              No articles published yet
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              New posts from Engineers&apos; Ink will appear here automatically.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
