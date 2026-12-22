import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import FadeIn from '@/components/blog/FadeIn'
import PostCard from '@/components/blog/PostCard'
import PostSort from '@/components/blog/PostSort'
import BlogSearch, { type SearchItem } from '@/components/blog/BlogSearch'
import {
  BLOG_LANGS,
  getIndexPosts,
  getPostsPage,
  getTotalPages,
  pageUrl,
  postUrl,
  type BlogLang,
  type BlogSection,
  type PostSortOrder,
} from '@/lib/blog'
import { SECTION_BASES, blogStrings, homeUrl } from '@/lib/blog-i18n'

const SITE_URL = 'https://www.huynhnguyen.info.vn'

/** Index copy: the series' own strings for 'ai', the general blog's for 'blog'. */
function indexStrings(lang: BlogLang, scope: BlogSection) {
  const s = blogStrings[lang]
  return scope === 'ai' ? { ...s, name: s.seriesName } : s.blog
}

/** hreflang map for index page N: only languages that actually have page N. */
function indexAlternates(page: number, scope: BlogSection): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const l of BLOG_LANGS) {
    if (page <= getTotalPages(l, scope)) {
      languages[blogStrings[l].htmlLang.slice(0, 2)] = pageUrl(page, l, scope)
    }
  }
  if (languages.vi) languages['x-default'] = languages.vi
  return languages
}

export function blogIndexMetadata(page: number, lang: BlogLang = 'vi', scope: BlogSection = 'ai'): Metadata {
  const s = blogStrings[lang]
  const ix = indexStrings(lang, scope)
  const isFirst = page <= 1
  const url = pageUrl(page, lang, scope)
  const title = isFirst ? ix.seriesTitle : ix.pageTitle(page)
  const description = isFirst ? ix.seriesDescription : ix.pageDescription(page, getTotalPages(lang, scope))
  const ogImage = `/images/blog/og/${scope === 'ai' ? 'ai-for-devs' : 'blog'}-${lang}.jpg`

  return {
    title,
    description,
    keywords: ix.seriesKeywords,
    alternates: { canonical: url, languages: indexAlternates(page, scope) },
    openGraph: {
      title: `${title} | ${lang === 'vi' ? 'Nguyễn Huỳnh' : 'Nguyen Huynh'}`,
      description,
      url,
      type: 'website',
      locale: s.ogLocale,
      // Setting openGraph here replaces the layout's opengraph-image, so the image must be explicit.
      images: [{ url: ogImage, width: 1200, height: 630, alt: ix.seriesTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default function BlogIndex({
  page,
  lang = 'vi',
  scope = 'ai',
}: {
  page: number
  lang?: BlogLang
  /** 'ai' lists the AI for Devs series only; 'blog' lists every post. */
  scope?: BlogSection
}) {
  const s = blogStrings[lang]
  const ix = indexStrings(lang, scope)
  const base = SECTION_BASES[scope][lang]
  const totalPages = getTotalPages(lang, scope)
  const posts = getPostsPage(page, lang, scope)
  const isFirst = page <= 1
  // Search covers every post of this index, not just the ones on this page.
  const searchItems: SearchItem[] = getIndexPosts(lang, scope).map((p) => ({
    url: postUrl(p.slug, lang, p.section),
    badge: p.section === 'ai' ? String(p.order).padStart(2, '0') : null,
    title: p.title,
    description: p.description,
    keywords: p.keywords,
    tags: p.tags,
  }))

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: s.home, item: `${SITE_URL}${homeUrl(lang)}` },
      { '@type': 'ListItem', position: 2, name: ix.name, item: `${SITE_URL}${base}` },
      ...(isFirst
        ? []
        : [{ '@type': 'ListItem', position: 3, name: s.page(page), item: `${SITE_URL}${pageUrl(page, lang, scope)}` }]),
    ],
  }

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: ix.seriesTitle,
    url: `${SITE_URL}${base}`,
    inLanguage: s.htmlLang,
    author: { '@id': `${SITE_URL}/#person` },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE_URL}${postUrl(p.slug, lang, p.section)}`,
      ...(p.cover ? { image: `${SITE_URL}${p.cover}` } : {}),
      datePublished: p.date,
    })),
  }

  return (
    <main id="main" className="relative min-h-screen" lang={s.htmlLang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <div className="container mx-auto px-6 pt-[88px] sm:pt-28 pb-4 max-w-4xl">
        {/* Hero */}
        <div className="relative">
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[380px] h-[220px] rounded-full bg-accent/10 blur-[90px] -z-10 pointer-events-none" />

          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {scope === 'ai' ? `Series · ${s.seriesName}` : ix.name}
            {isFirst ? '' : ` · ${s.page(page)}/${totalPages}`}
          </div>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            {ix.heroTitle}{isFirst ? '' : ` — ${s.page(page)}`}
          </h1>
          {isFirst && (
            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed text-base sm:text-lg">
              {ix.heroIntroBefore}
              <Link href={homeUrl(lang)} className="text-accent hover:underline font-medium">
                {ix.heroIntroLink}
              </Link>
              {ix.heroIntroAfter}
            </p>
          )}
        </div>

        {/* Switch between every post and the AI for Devs series. */}
        <nav aria-label={s.filterLabel} className="mt-8 flex flex-wrap gap-2">
          {(
            [
              { key: 'blog', label: s.filterAll },
              { key: 'ai', label: s.filterSeries },
            ] as const
          ).map((f) => (
            <Link
              key={f.key}
              href={SECTION_BASES[f.key][lang]}
              aria-current={f.key === scope ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors ${
                f.key === scope
                  ? 'border-accent bg-accent/15 text-accent'
                  : 'border-black/[0.1] dark:border-white/[0.1] text-gray-700 dark:text-gray-300 hover:border-accent/50 hover:text-accent'
              }`}
            >
              {f.label}
            </Link>
          ))}
        </nav>

        <BlogSearch items={searchItems} lang={lang} className="mt-4" />

        {/* Posts */}
        <PostSort
          lang={lang}
          base={base}
          hot={<PostList page={page} totalPages={totalPages} lang={lang} scope={scope} sort="hot" />}
          newest={<PostList page={page} totalPages={totalPages} lang={lang} scope={scope} sort="new" />}
        />
      </div>

      <Footer />
    </main>
  )
}

/** One page of posts in one order, with pagination that keeps that order. */
function PostList({
  page,
  totalPages,
  lang,
  scope,
  sort,
}: {
  page: number
  totalPages: number
  lang: BlogLang
  scope: BlogSection
  sort: PostSortOrder
}) {
  return (
    <>
      <ul className="mt-3 space-y-5">
        {getPostsPage(page, lang, scope, sort).map((post, i) => (
          <li key={`${post.section}-${post.slug}`}>
            <FadeIn delay={Math.min(i * 0.03, 0.15)}>
              <PostCard
                post={post}
                lang={lang}
                showSeriesName={scope === 'blog'}
                // Only the default order is in the static HTML, so only its covers are worth preloading.
                priority={sort === 'hot' && page <= 1 && i < 2}
              />
            </FadeIn>
          </li>
        ))}
      </ul>
      {totalPages > 1 && <Pagination page={page} totalPages={totalPages} lang={lang} scope={scope} sort={sort} />}
    </>
  )
}

/** Real links (rendered as <a href>) so crawlers can reach every page. */
function Pagination({
  page,
  totalPages,
  lang,
  scope,
  sort,
}: {
  page: number
  totalPages: number
  lang: BlogLang
  scope: BlogSection
  sort: PostSortOrder
}) {
  const s = blogStrings[lang]
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const base =
    'inline-flex items-center justify-center min-w-10 h-10 px-3 rounded-xl border text-sm font-medium transition-colors'
  const idle =
    'border-black/[0.08] dark:border-white/[0.08] text-gray-700 dark:text-gray-300 hover:border-accent/50 hover:text-accent'

  return (
    <nav aria-label={s.pagination} className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={pageUrl(page - 1, lang, scope, sort)} rel="prev" className={`${base} ${idle}`}>
          <span aria-hidden>←</span>
          <span className="ml-1">{s.prevPage}</span>
        </Link>
      )}
      {pages.map((p) =>
        p === page ? (
          <span key={p} aria-current="page" className={`${base} border-accent bg-accent/15 text-accent`}>
            {p}
          </span>
        ) : (
          <Link key={p} href={pageUrl(p, lang, scope, sort)} className={`${base} ${idle}`} aria-label={s.page(p)}>
            {p}
          </Link>
        )
      )}
      {page < totalPages && (
        <Link href={pageUrl(page + 1, lang, scope, sort)} rel="next" className={`${base} ${idle}`}>
          <span className="mr-1">{s.nextPage}</span>
          <span aria-hidden>→</span>
        </Link>
      )}
    </nav>
  )
}
