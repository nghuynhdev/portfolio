import Link from 'next/link'
import { tagUrl, type BlogLang } from '@/lib/blog'
import { blogStrings } from '@/lib/blog-i18n'

/**
 * A tag that links to its topic page. Sits above stretched card links (z-10),
 * stays on one line, and keeps a 28px hit area (WCAG 2.2 target size is 24px).
 */
export default function TagChip({
  tag,
  lang,
  count,
  active = false,
  size = 'sm',
}: {
  tag: string
  lang: BlogLang
  /** Post count shown after the label, for tag clouds. */
  count?: number
  active?: boolean
  size?: 'sm' | 'md'
}) {
  const s = blogStrings[lang]
  const sizing = size === 'md' ? 'min-h-9 px-3 text-sm' : 'min-h-7 px-2 text-xs'
  const tone = active
    ? 'border-accent bg-accent/15 text-accent'
    : 'border-black/[0.08] dark:border-white/[0.08] bg-gray-100 dark:bg-white/[0.05] text-gray-600 dark:text-gray-300 hover:border-accent/50 hover:bg-accent/10 hover:text-accent'

  return (
    <Link
      href={tagUrl(tag, lang)}
      aria-label={count === undefined ? s.tagLabel(tag) : `${s.tagLabel(tag)} (${count})`}
      aria-current={active ? 'page' : undefined}
      className={`relative z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-md border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${sizing} ${tone}`}
    >
      <span aria-hidden className="text-accent/70">#</span>
      {tag}
      {count !== undefined && (
        <span aria-hidden className="ml-0.5 tabular-nums text-gray-400 dark:text-gray-500">
          {count}
        </span>
      )}
    </Link>
  )
}
