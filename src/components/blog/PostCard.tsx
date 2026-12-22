import Link from 'next/link'
import PostCover from '@/components/blog/PostCover'
import TagChip from '@/components/blog/TagChip'
import { formatDate, postUrl, tagSlug, type BlogLang, type PostMeta } from '@/lib/blog'
import { blogStrings } from '@/lib/blog-i18n'

const GENERIC_TAGS = new Set(['AI', 'Developer'])

/**
 * A post in a list. The title link is stretched over the whole card, and the
 * tag chips sit above it, so the card opens the post while each tag opens its
 * topic page (no nested links).
 */
export default function PostCard({
  post,
  lang,
  showSeriesName,
  priority,
  activeTag,
}: {
  post: PostMeta
  lang: BlogLang
  /** Name the series next to the part number (lists that mix both sections). */
  showSeriesName: boolean
  priority?: boolean
  /** Slug of the current tag page: that tag is highlighted and listed first. */
  activeTag?: string
}) {
  const s = blogStrings[lang]
  const isActive = (t: string) => activeTag !== undefined && tagSlug(t) === activeTag
  // Current tag first, broad tags (AI, Developer) last: the specific ones say more about the post.
  const rank = (t: string) => (isActive(t) ? 0 : GENERIC_TAGS.has(t) ? 2 : 1)
  const tags = [...post.tags].sort((a, b) => rank(a) - rank(b))

  return (
    <article className="group relative flex flex-col sm:flex-row gap-5 rounded-2xl border border-black/[0.08] dark:border-white/[0.07] bg-card/70 dark:bg-card/40 p-4 sm:p-5 transition-all duration-300 hover:border-accent/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/5">
      <PostCover
        post={post}
        sizes="(min-width: 640px) 240px, 100vw"
        priority={priority}
        className="w-full sm:w-60 shrink-0 self-start"
      />

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 mb-2">
          {post.hot !== null && (
            <span className="inline-flex items-center gap-1 h-7 rounded-full bg-orange-500/15 px-2.5 font-semibold text-orange-700 dark:text-orange-300">
              <span aria-hidden>🔥</span>
              {s.hotLabel}
            </span>
          )}
          {post.section === 'ai' ? (
            <span className="inline-flex items-center justify-center h-7 min-w-7 gap-1.5 rounded-full bg-accent/10 px-2 text-accent font-semibold">
              {showSeriesName && <span>{s.seriesName}</span>}
              {String(post.order).padStart(2, '0')}
            </span>
          ) : (
            <span className="inline-flex items-center h-7 rounded-full bg-sky-400/10 px-2.5 font-semibold text-sky-600 dark:text-sky-300">
              {s.techLabel}
            </span>
          )}
          <span>{formatDate(post.date, lang)}</span>
          <span aria-hidden>•</span>
          <span>{s.minRead(post.readingTime)}</span>
        </div>

        <h2 className="text-lg sm:text-xl font-semibold leading-snug text-gray-900 dark:text-white group-hover:text-accent transition-colors">
          <Link
            href={postUrl(post.slug, lang, post.section)}
            className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mt-2 text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
          {post.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-2" aria-label={s.tags}>
            {tags.slice(0, 4).map((tag) => (
              <li key={tag}>
                <TagChip tag={tag} lang={lang} active={isActive(tag)} />
              </li>
            ))}
          </ul>
          <span aria-hidden className="text-sm font-medium text-accent inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            {s.readPost}
            <span>→</span>
          </span>
        </div>
      </div>
    </article>
  )
}
