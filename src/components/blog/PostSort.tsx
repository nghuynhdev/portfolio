'use client'

import { Suspense, type ReactNode } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { blogStrings, type BlogLang } from '@/lib/blog-i18n'

type Props = {
  lang: BlogLang
  /** URL of page 1 of this index; changing the order always starts there. */
  base: string
  /** The same page of posts in each order, rendered on the server. */
  hot: ReactNode
  newest: ReactNode
}

/**
 * Hot / Newest switch for a post index. The order lives in the URL (?sort=new),
 * so it survives pagination, sharing and the back button while pages stay static.
 */
export default function PostSort(props: Props) {
  // Static HTML (and crawlers) get the default order.
  return (
    <Suspense fallback={<SortedPosts {...props} sort="hot" />}>
      <PostSortFromUrl {...props} />
    </Suspense>
  )
}

function PostSortFromUrl(props: Props) {
  const sort = useSearchParams().get('sort') === 'new' ? 'new' : 'hot'
  return <SortedPosts {...props} sort={sort} />
}

function SortedPosts({ lang, base, hot, newest, sort }: Props & { sort: 'hot' | 'new' }) {
  const s = blogStrings[lang]
  const options = [
    { key: 'hot', label: s.sortHot, href: base },
    { key: 'new', label: s.sortNewest, href: `${base}?sort=new` },
  ] as const

  return (
    <>
      <nav aria-label={s.sortLabel} className="mt-5 flex justify-end text-xs">
        {options.map((o, i) => (
          <span key={o.key} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="mx-2 text-gray-400 dark:text-gray-600">
                ·
              </span>
            )}
            <Link
              href={o.href}
              scroll={false}
              aria-current={o.key === sort ? 'true' : undefined}
              // Plain small text; the ::after widens the tap area without taking up space.
              className={`relative rounded transition-colors touch-manipulation after:absolute after:-inset-x-2 after:-inset-y-3.5 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                o.key === sort
                  ? 'font-medium text-accent'
                  : 'text-gray-600 dark:text-gray-400 hover:text-accent'
              }`}
            >
              {o.label}
            </Link>
          </span>
        ))}
      </nav>
      {sort === 'new' ? newest : hot}
    </>
  )
}
