import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import TagPage, { tagPageMetadata, tagParams } from '@/components/blog/TagPage'

// Only tags used by at least one post get a page.
export const dynamicParams = false

export function generateStaticParams() {
  return tagParams('vi')
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  return tagPageMetadata((await params).tag, 'vi')
}

export default async function BlogTagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params
  if (!tagParams('vi').some((t) => t.tag === tag)) notFound()
  return <TagPage slug={tag} lang="vi" />
}
