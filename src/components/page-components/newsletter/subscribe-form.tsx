'use client'

import { useRouter } from 'next/navigation'
import { useId, useState } from 'react'

// Email-only signup for DevTool Content Weekly. It posts to the same HubSpot
// form the old embed used, through HubSpot's public submission API, so there
// is no third-party iframe to load (the embed rendered at 0px height).
const PORTAL_ID = '146032007'
const FORM_ID = '452f464d-3b69-4e33-af4e-8fced7af0eb6'
const ENDPOINT = `https://api-eu1.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_ID}`

// HubSpot's tracking cookie, so the signup joins the visitor's history
function hubspotUtk() {
  const match = document.cookie.match(/(?:^|; )hubspotutk=([^;]+)/)
  return match ? match[1] : undefined
}

export default function SubscribeForm({
  tone = 'light',
}: {
  // dark: on the brand gradient; light: on white or lavender
  tone?: 'light' | 'dark'
}) {
  const router = useRouter()
  const id = useId()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields: [{ objectTypeId: '0-1', name: 'email', value: email }],
          context: {
            hutk: hubspotUtk(),
            pageUri: window.location.href,
            pageName: document.title,
          },
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      router.push('/newsletter-thank-you')
    } catch {
      setStatus('error')
    }
  }

  const dark = tone === 'dark'

  return (
    <form onSubmit={onSubmit} className="w-full max-w-lg">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Work email
        </label>
        <input
          id={id}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Your work email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`min-w-0 flex-1 rounded-md px-4 py-3.5 text-base text-gray-900 shadow-sm ring-1 placeholder:text-gray-500 focus:ring-2 focus:outline-none ${
            dark
              ? 'bg-white ring-white/20 focus:ring-amber-300'
              : 'bg-white ring-[#5e5285]/20 focus:ring-[#5e5285]'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-md bg-amber-400 px-6 py-3.5 text-base font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 disabled:opacity-70"
        >
          {status === 'sending' ? 'Subscribing…' : 'Subscribe'}
        </button>
      </div>
      <p
        className={`mt-3 text-sm text-pretty ${dark ? 'text-white/75' : 'text-gray-600'}`}
        aria-live="polite"
      >
        {status === 'error' ? (
          <span className={dark ? 'text-amber-200' : 'text-red-700'}>
            That didn&apos;t go through. Please try again, or email{' '}
            <a href="mailto:support@draft.dev" className="underline">
              support@draft.dev
            </a>
            .
          </span>
        ) : (
          'Join 3,000+ marketers at developer tool and AI companies. Free. Unsubscribe anytime.'
        )}
      </p>
    </form>
  )
}
