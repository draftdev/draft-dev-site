'use client'

import { getImageAlt, getImageUrl } from '@/app/lib/image-utils'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useTransition } from 'react'

interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  featuredImage?: {
    node: {
      sourceUrl: string
      altText?: string
    }
  }
  categories?: { id: string; name: string }[]
  date?: string
  modified?: string
  author?: {
    node: {
      name: string
    }
  }
  originalAuthor?: string | null
  // Yoast SEO fields - these should be at root level
  seoTitle?: string
  seoDesc?: string
  seoKeyword?: string
  ogDesc?: string
  twitterDesc?: string
  customFields?: {
    faqQuestions?: Array<{
      question: string
      answer: string
    }>
    readingTime?: number
    videoUrl?: string
    authorLinkedIn?: string
    authorTwitter?: string
  }
}

interface PageInfo {
  hasNextPage: boolean
  endCursor: string | null
  currentPage: number
}

interface LoadMorePostsClientProps {
  initialPosts: Post[]
  initialPageInfo: PageInfo
}

export default function LoadMorePostsClient({
  initialPosts,
  initialPageInfo,
}: LoadMorePostsClientProps) {
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [pageInfo, setPageInfo] = useState<PageInfo>(initialPageInfo)
  const [isPending, startTransition] = useTransition()
  const [isError, setIsError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  async function handleLoadMore() {
    if (!pageInfo.hasNextPage || !pageInfo.endCursor || isLoading) {
      return
    }

    setIsError(false)
    setIsLoading(true)

    try {
      const res = await fetch('/api/wordpress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
        body: JSON.stringify({
          after: pageInfo.endCursor,
          // 9 keeps the 3-column grid rows full
          first: 9,
          currentPage: pageInfo.currentPage + 1,
        }),
      })

      if (!res.ok) {
        setIsError(true)
        throw new Error(`Failed to fetch more posts: ${res.status}`)
      }

      const data = await res.json()

      if (
        !data ||
        !data.posts ||
        !Array.isArray(data.posts) ||
        !data.pageInfo
      ) {
        throw new Error('Invalid response from API')
      }

      startTransition(() => {
        setPosts((prevPosts) => {
          const existingIds = new Set(prevPosts.map((p) => p.id))
          const newPosts = data.posts.filter(
            (p: Post) => !existingIds.has(p.id),
          )

          return [...prevPosts, ...newPosts]
        })
        setPageInfo(data.pageInfo)
      })
    } catch (error) {
      console.error('Error loading more posts:', error)
      setIsError(true)
    } finally {
      setIsLoading(false)
    }
  }

  const [featured, ...rest] = posts

  return (
    <div>
      {featured && <FeaturedPost post={featured} />}

      {rest.length > 0 && (
        <>
          <h2 className="subheader-mobile-gradient sm:subheader-gradient mt-12 sm:mt-16">
            More Articles
          </h2>
          <ul
            role="list"
            className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-3"
          >
            {rest.map((post, index) => (
              // From lg each card spans 4 shared rows (image, title, summary,
              // date), so every part lines up across a row whatever its length
              <li
                key={post.id}
                className="flex lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-0"
              >
                <PostCard post={post} priority={index < 3} />
              </li>
            ))}
          </ul>
        </>
      )}

      {pageInfo.hasNextPage && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={isLoading || isPending}
            className="rounded-md bg-amber-400 px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300 disabled:opacity-50"
          >
            {isLoading || isPending ? 'Loading...' : 'Load more articles'}
          </button>
        </div>
      )}

      {isError && (
        <p className="mt-4 text-center text-sm text-red-600">
          Couldn&apos;t load more articles. Please try again.
        </p>
      )}
    </div>
  )
}

const card = 'rounded-2xl bg-white shadow-sm ring-1 ring-[#5e5285]/10'

const BLUR =
  'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkrHB0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=='

// Fixed time zone, so the server and the browser print the same date
function formatDate(date?: string) {
  if (!date) return null
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return null
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function PostImage({
  post,
  priority,
  sizes,
  className = '',
}: {
  post: Post
  priority?: boolean
  sizes: string
  className?: string
}) {
  return (
    <Image
      src={getImageUrl(post.featuredImage?.node.sourceUrl, post.id)}
      alt={getImageAlt(post)}
      width={1200}
      height={630}
      priority={priority}
      quality={75}
      sizes={sizes}
      placeholder="blur"
      blurDataURL={BLUR}
      className={`aspect-[40/21] w-full bg-[#f4f1f8] object-cover ${className}`}
    />
  )
}

// Pinned article, shown large at the top
function FeaturedPost({ post }: { post: Post }) {
  const date = formatDate(post.date)
  return (
    <article
      className={`${card} group relative grid overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md lg:grid-cols-[3fr_2fr]`}
    >
      {/* White frame, so the thumbnail never melts into the purple hero */}
      <div className="p-3 lg:pr-0">
        <PostImage
          post={post}
          priority
          sizes="(max-width: 1024px) 100vw, 730px"
          className="rounded-xl lg:h-full"
        />
      </div>
      <div className="flex flex-col justify-center px-6 pt-3 pb-6 sm:p-10 lg:p-8 xl:p-10">
        <p className="text-primary text-sm font-semibold">
          Featured article
          {date && (
            <span className="font-normal text-gray-500">
              {' '}
              &middot; <time dateTime={post.date}>{date}</time>
            </span>
          )}
        </p>
        <h2 className="mt-3 text-2xl/tight font-semibold text-pretty text-gray-900 group-hover:text-[#5e5285] sm:text-3xl/tight lg:text-2xl/tight">
          <Link href={`/learn/${post.slug}`}>
            <span className="absolute inset-0" />
            {post.title}
          </Link>
        </h2>
        <div
          className="mt-3 line-clamp-2 text-base text-pretty text-gray-600 sm:mt-4 sm:line-clamp-3 lg:max-xl:hidden [&_p]:m-0 [&_p]:inline"
          dangerouslySetInnerHTML={{ __html: post.excerpt }}
        />
        <p className="text-primary mt-4 text-sm font-semibold sm:mt-6">
          Read article <span aria-hidden="true">&rarr;</span>
        </p>
      </div>
    </article>
  )
}

function PostCard({ post, priority }: { post: Post; priority?: boolean }) {
  const date = formatDate(post.date)
  return (
    <article
      className={`${card} group relative flex w-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md max-lg:flex-row max-lg:items-start max-lg:gap-3 max-lg:p-3 sm:max-lg:gap-6 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-0`}
    >
      {/* Same 12px white frame as the featured card */}
      <div className="p-3 max-lg:shrink-0 max-lg:p-0 max-sm:w-24 sm:max-lg:w-2/5">
        <PostImage
          post={post}
          priority={priority}
          sizes="(max-width: 640px) 96px, (max-width: 1024px) 40vw, 400px"
          className="rounded-xl"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col self-stretch pr-1 sm:py-2 sm:pr-3 lg:contents">
        <h3 className="text-base/snug font-semibold text-pretty text-gray-900 group-hover:text-[#5e5285] sm:text-lg/snug lg:px-6 lg:pt-3">
          <Link href={`/learn/${post.slug}`}>
            <span className="absolute inset-0" />
            {post.title}
          </Link>
        </h3>
        <div
          className="mt-3 line-clamp-3 text-sm/6 text-gray-600 max-sm:hidden lg:px-6 [&_p]:m-0 [&_p]:inline"
          dangerouslySetInnerHTML={{ __html: post.excerpt }}
        />
        {date && (
          <p className="mt-auto pt-2 text-sm text-gray-500 sm:pt-5 lg:px-6 lg:pb-6">
            <time dateTime={post.date}>{date}</time>
          </p>
        )}
      </div>
    </article>
  )
}
