'use client'

import { CheckCircleIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'

// HubSpot form for network applications. Create it in HubSpot (portal
// 146032007, eu1) with fields named as in `fields` below, then paste its ID
// here. Until then the form shows the email fallback instead of submitting.
const PORTAL_ID = '146032007'
const FORM_ID = ''

const PLATFORMS = [
  'LinkedIn',
  'X',
  'Reddit',
  'DEV',
  'Hashnode',
  'Medium',
  'Hacker News',
] as const

const input =
  'block w-full rounded-md bg-white px-3 py-2.5 text-base lg:py-2 text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[#5e5285] lg:text-sm/6'
const label = 'block text-sm/6 font-medium text-gray-900'

export default function JoinForm() {
  const [picked, setPicked] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle',
  )
  const [platformError, setPlatformError] = useState(false)

  const toggle = (p: string) => {
    setPlatformError(false)
    setPicked((cur) =>
      cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p],
    )
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (picked.length === 0) {
      setPlatformError(true)
      return
    }
    const data = new FormData(e.currentTarget)
    const profiles = picked
      .map((p) => `${p}: ${data.get(`profile-${p}`) ?? ''}`)
      .join('\n')
    const fields = [
      { name: 'firstname', value: String(data.get('name') ?? '') },
      { name: 'email', value: String(data.get('email') ?? '') },
      { name: 'country', value: String(data.get('country') ?? '') },
      { name: 'network_platforms', value: picked.join(';') },
      { name: 'network_profile_links', value: profiles },
      { name: 'network_stack', value: String(data.get('stack') ?? '') },
      { name: 'network_past_work', value: String(data.get('past') ?? '') },
    ]

    setStatus('sending')
    try {
      if (!FORM_ID) throw new Error('Form not configured')
      const res = await fetch(
        `https://api-eu1.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_ID}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fields,
            context: {
              pageUri: window.location.href,
              pageName: document.title,
            },
          }),
        },
      )
      if (!res.ok) throw new Error(`HubSpot ${res.status}`)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex h-full flex-col items-center justify-center py-12 text-center">
        <CheckCircleIcon className="size-12 text-[#5e5285]" />
        <p className="font-code mt-4 text-2xl font-semibold text-gray-900">
          Application sent
        </p>
        <p className="mt-2 max-w-sm text-base text-pretty text-gray-600">
          Thanks for applying. We review every application and reply within a
          week.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className={`mt-2 ${input}`}
        />
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={`mt-2 ${input}`}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="country" className={label}>
          Country
        </label>
        <input
          id="country"
          name="country"
          required
          autoComplete="country-name"
          className={`mt-2 ${input}`}
        />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className={label}>Where do you post?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {PLATFORMS.map((p) => {
            const on = picked.includes(p)
            return (
              <button
                key={p}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(p)}
                className={`rounded-full px-3.5 py-2.5 text-sm font-medium ring-1 transition lg:py-1.5 ${
                  on
                    ? 'bg-[#5e5285] text-white ring-[#5e5285]'
                    : 'bg-white text-gray-700 ring-gray-300 hover:ring-[#5e5285]'
                }`}
              >
                {p}
              </button>
            )
          })}
        </div>
        {platformError && (
          <p className="mt-2 text-sm text-red-600">Pick at least 1 platform.</p>
        )}
        {picked.length > 0 && (
          <div className="mt-4 space-y-3">
            {picked.map((p) => (
              <div key={p}>
                <label htmlFor={`profile-${p}`} className="sr-only">
                  {p} profile link
                </label>
                <input
                  id={`profile-${p}`}
                  name={`profile-${p}`}
                  type="text"
                  inputMode="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  required
                  placeholder={`Your ${p} profile link`}
                  className={input}
                />
              </div>
            ))}
          </div>
        )}
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="stack" className={label}>
          What do you work with?
        </label>
        <input
          id="stack"
          name="stack"
          required
          placeholder="e.g. TypeScript, Postgres"
          className={`mt-2 ${input}`}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="past" className={label}>
          Anything you&apos;ve written or shared before?{' '}
          <span className="font-normal text-gray-500">(optional)</span>
        </label>
        <input
          id="past"
          name="past"
          placeholder="A link or a line about it"
          className={`mt-2 ${input}`}
        />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full rounded-md bg-amber-400 px-5 py-3 text-base font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300 disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Join the Network'}
        </button>
        {status === 'error' ? (
          <p className="mt-3 text-center text-sm text-balance text-red-600">
            Couldn&apos;t send your application. Please email it to{' '}
            <a
              href="mailto:support@draft.dev"
              className="font-semibold underline"
            >
              support@draft.dev
            </a>
            .
          </p>
        ) : (
          <p className="mt-3 text-center text-sm text-balance text-gray-500">
            We review every application and reply within a week.
          </p>
        )}
      </div>
    </form>
  )
}
