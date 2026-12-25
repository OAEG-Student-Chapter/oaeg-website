import React from "react";
import Image from "next/image";
import { getBlogPosts } from "@/lib/blog";
import Link from "next/link";

export const revalidate = 3600;

export default async function Page() {
  const { posts } = await getBlogPosts();

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-start bg-white pt-[var(--navbar-height)]">
      <div className="md:px-30 flex max-w-[80%] flex-col items-center justify-start px-2 py-16 lg:px-40">
        <div className="w-fit border-l-4 border-primary bg-[#f3f3f3] px-2 py-[0.2rem] text-base font-medium text-[#1c1f35]">
          Our Blog
        </div>
        <span className="mb-[30px] mt-[15px] text-[clamp(1.5rem,5vw,2.2rem)] font-semibold">
          Engineers&apos; Ink
        </span>
        {posts.map((post) => (
          <Link
            key={post.id}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full max-w-full cursor-pointer flex-col items-start justify-start border-y border-[hsl(0,0%,84%)] px-8 py-5 transition-colors hover:bg-neutral-50/50 md:flex-row md:px-0"
          >
            {post.thumbnail && (
              <Image
                className="mr-0 h-auto w-full max-w-full rounded-lg object-cover md:mr-5 md:w-auto md:max-w-[250px]"
                src={post.thumbnail}
                alt={post.title}
                width={250}
                height={160}
              />
            )}
            <div className="flex h-full flex-col">
              <span className="mt-4 text-[clamp(1rem,4vw,1.3rem)] font-semibold text-neutral-900 md:mt-0">
                {post.title}
              </span>
              <div className="mb-4 mt-2 flex flex-row flex-wrap gap-2.5">
                {post.labels.map((label, lIndex) => (
                  <span
                    key={lIndex}
                    className="w-fit rounded bg-[#f3f3f3] px-2 py-[0.2rem] text-[0.8rem] font-medium text-[#666c89]"
                  >
                    {label}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex items-center gap-2.5">
                {post.author.avatar && (
                  <Image
                    className="h-6 w-6 rounded-full object-cover"
                    src={post.author.avatar}
                    alt={post.author.name}
                    width={24}
                    height={24}
                  />
                )}
                <span className="text-[clamp(0.8rem,3vw,1rem)] font-medium text-neutral-700">
                  {post.author.name}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
