import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ArticleCardProps {
  /** Where the card goes. */
  href: string;
  title: string;
  /** Two or three lines that make someone want to read on. */
  excerpt?: string;
  /** Cover image. */
  image?: { src: string; alt: string };
  /** Small label, e.g. "Engineering" or "Changelog". */
  category?: string;
  /** e.g. "6 min read". */
  readingTime?: string;
  author?: { name: string; avatar?: string };
  /** Display date, e.g. "Nov 12, 2026". Pass `dateTime` for the machine-readable value. */
  date?: string;
  dateTime?: string;
  className?: string;
}

/**
 * An article card that lays itself out by the space it is given, not the
 * screen: stacked when narrow, image beside the text from 512px wide, and a
 * featured layout with a larger title from 768px. Pure CSS, no client code.
 */
export function ArticleCard({
  href,
  title,
  excerpt,
  image,
  category,
  readingTime,
  author,
  date,
  dateTime,
  className,
}: ArticleCardProps) {
  const kicker = [category, readingTime].filter(Boolean);

  const isExternal = href.startsWith("http");
  const LinkComponent = isExternal ? "a" : Link;

  return (
    <article className={cn("@container min-w-0 h-full", className)}>
      <LinkComponent
        href={href}
        className="group flex h-full flex-col overflow-hidden rounded-xl bg-white border border-[#111820]/10 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 outline-none hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] hover:border-[#111820]/25 focus-visible:ring-2 focus-visible:ring-[#17324D]/25"
      >
        {image && (
          <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt={image.alt || title}
              loading="lazy"
              draggable={false}
              className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col p-6">
          {kicker.length > 0 && (
            <p className="flex items-center gap-2 text-[11.5px] font-medium tracking-wide uppercase text-[#B48652]">
              {kicker.map((k, i) => (
                <React.Fragment key={k}>
                  {i > 0 && (
                    <span
                      aria-hidden
                      className="size-1 rounded-full bg-[#B48652]/40"
                    />
                  )}
                  <span>{k}</span>
                </React.Fragment>
              ))}
            </p>
          )}

          <h3 className="mt-2.5 font-serif text-[19px] sm:text-[21px] leading-snug font-normal text-[#111820]">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_1px] group-focus-visible:bg-[length:100%_1px]">
              {title}
            </span>
          </h3>

          {excerpt && (
            <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-[#111820]/70">
              {excerpt}
            </p>
          )}

          {(author || date) && (
            <div className="mt-auto flex items-center gap-2.5 pt-5 text-[12px] border-t border-slate-100/90 text-[#111820]/60">
              {author?.avatar && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={author.avatar}
                  alt={author.name}
                  loading="lazy"
                  className="size-6 shrink-0 rounded-full object-cover border border-slate-200"
                />
              )}
              {author && (
                <span className="truncate font-medium text-[#111820]">
                  {author.name}
                </span>
              )}
              {author && date && (
                <span
                  aria-hidden
                  className="size-1 shrink-0 rounded-full bg-slate-300"
                />
              )}
              {date && (
                <time
                  dateTime={dateTime}
                  className="shrink-0 text-slate-500 font-mono text-[11px]"
                >
                  {date}
                </time>
              )}
            </div>
          )}
        </div>
      </LinkComponent>
    </article>
  );
}

export function Example() {
  return (
    <ArticleCard
      href="/blog/fast-previews"
      category="Engineering"
      readingTime="8 min read"
      title="How we made component previews load in under 100 ms"
      excerpt="We moved every preview into its own lazy chunk and cached the compiled source at the edge."
      image={{ src: "/blog/fast-previews.jpg", alt: "Laptops on a shared desk" }}
      author={{ name: "Lena Fischer", avatar: "/team/lena.jpg" }}
      date="Nov 12, 2026"
      dateTime="2026-11-12"
    />
  );
}

export default ArticleCard;
