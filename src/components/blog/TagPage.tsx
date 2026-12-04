import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import FadeIn from '@/components/blog/FadeIn'
import PostCard from '@/components/blog/PostCard'
import TagChip from '@/components/blog/TagChip'
import { BLOG_LANGS, getAllTags, getPostsByTag, postUrl, tagUrl, type BlogLang } from '@/lib/blog'
import { SECTION_BASES, blogStrings, homeUrl } from '@/lib/blog-i18n'

const SITE_URL = 'https://www.huynhnguyen.info.vn'

/** Tag slugs that get a page in a language. */
export function tagParams(lang: BlogLang): { tag: string }[] {
  return getAllTags(lang).map((t) => ({ tag: t.slug }))
}

function findTag(slug: string, lang: BlogLang) {
  return getAllTags(lang).find((t) => t.slug === slug) ?? null
}

/** hreflang only where the other language uses the same tag. */
function tagAlternates(slug: string): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const l of BLOG_LANGS) {
    const t = findTag(slug, l)
    if (t) languages[blogStrings[l].htmlLang.slice(0, 2)] = tagUrl(t.label, l)
  }
  if (languages.vi) languages['x-default'] = languages.vi
  return languages
}

export function tagPageMetadata(slug: string, lang: BlogLang): Metadata {
  const tag = findTag(slug, lang)
  if (!tag) return {}
  const s = blogStrings[lang]
  const title = s.tagPage.metaTitle(tag.label)
  const description = s.tagPage.description(tag.label, tag.count)
  const url = tagUrl(tag.label, lang)
  const ogImage = `/images/blog/og/blog-${lang}.jpg`
  return {
    title,
    description,
    alternates: { canonical: url, languages: tagAlternates(slug) },
    openGraph: {
      title: `${title} | ${lang === 'vi' ? 'Nguyễn Huỳnh' : 'Nguyen Huynh'}`,
      description,
      url,
      type: 'website',
      locale: s.ogLocale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  }
}

export default function TagPage({ slug, lang }: { slug: string; lang: BlogLang }) {
  const s = blogStrings[lang]
  const tag = findTag(slug, lang)
  if (!tag) return null
  const posts = getPostsByTag(slug, lang)
  const allTags = getAllTags(lang)
  const blogBase = SECTION_BASES.blog[lang]

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: s.home, item: `${SITE_URL}${homeUrl(lang)}` },
      { '@type': 'ListItem', position: 2, name: s.blog.name, item: `${SITE_URL}${blogBase}` },
      { '@type': 'ListItem', position: 3, name: tag.label, item: `${SITE_URL}${tagUrl(tag.label, lang)}` },
    ],
  }
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: s.tagPage.title(tag.label),
    url: `${SITE_URL}${tagUrl(tag.label, lang)}`,
    inLanguage: s.htmlLang,
    about: tag.label,
    hasPart: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE_URL}${postUrl(p.slug, lang, p.section)}`,
      datePublished: p.date,
    })),
  }

  return (
    <main id="main" className="relative min-h-screen" lang={s.htmlLang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />

      <div className="container mx-auto px-6 pt-[88px] sm:pt-28 pb-4 max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Link href={homeUrl(lang)} className="hover:text-accent">
            {s.home}
          </Link>
          <span aria-hidden>/</span>
          <Link href={blogBase} className="hover:text-accent">
            {s.blog.name}
          </Link>
          <span aria-hidden>/</span>
          <span className="text-gray-700 dark:text-gray-300">#{tag.label}</span>
        </nav>

        <div className="relative">
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[380px] h-[220px] rounded-full bg-accent/10 blur-[90px] -z-10 pointer-events-none" />
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {s.tagPage.eyebrow} · {s.tagPage.count(tag.count)}
          </div>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            <span className="text-accent">#</span>
            {tag.label}
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400 text-base sm:text-lg">{s.tagPage.title(tag.label)}</p>
        </div>

        <ul className="mt-8 space-y-5">
          {posts.map((post, i) => (
            <li key={`${post.section}-${post.slug}`}>
              <FadeIn delay={Math.min(i * 0.03, 0.15)}>
                <PostCard post={post} lang={lang} showSeriesName priority={i < 2} activeTag={slug} />
              </FadeIn>
            </li>
          ))}
        </ul>

        <section
          aria-labelledby="all-tags"
          className="mt-14 rounded-2xl border border-black/[0.08] dark:border-white/[0.07] bg-card/70 dark:bg-card/40 p-5 sm:p-6"
        >
          <h2 id="all-tags" className="text-sm font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
            {s.tagPage.allTags}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {allTags.map((t) => (
              <li key={t.slug}>
                <TagChip tag={t.label} lang={lang} count={t.count} active={t.slug === slug} size="md" />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Footer />
    </main>
  )
}
