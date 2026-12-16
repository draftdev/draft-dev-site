'use client'

import CalendlyWidget from '@/components/page-components/vendors/calendly'
import FormInquiry from '@/components/page-components/vendors/hubspot/form-inquiry'
import {
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline'
import { useEffect, useState } from 'react'

// The call details sit in the left panel, so Calendly shows only the picker
const CALENDLY_URL =
  'https://calendly.com/mushfiq-draft/draft-dev-discovery-call?hide_event_type_details=1&hide_gdpr_banner=1'

const tabs = [
  { id: 'time', label: 'Pick a time', Icon: CalendarDaysIcon },
  { id: 'message', label: 'Send a message', Icon: ChatBubbleLeftRightIcon },
] as const

type Tab = (typeof tabs)[number]['id']

// One card, two ways to reach us. Both panels stay mounted, so switching
// tabs never reloads the calendar or the form.
export default function BookingTabs() {
  const [tab, setTab] = useState<Tab>('time')

  // Old links to /call#inquiry-form open the message tab
  useEffect(() => {
    if (window.location.hash === '#inquiry-form') setTab('message')
  }, [])

  return (
    <div
      id="inquiry-form"
      data-tab={tab}
      className="flex h-full scroll-mt-24 flex-col"
    >
      <div
        role="tablist"
        aria-label="How to reach us"
        className="grid grid-cols-2 gap-1 rounded-xl bg-[#f4f1f8] p-1"
      >
        {tabs.map(({ id, label, Icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={active}
              aria-controls={`panel-${id}`}
              onClick={() => setTab(id)}
              className={`flex items-center justify-center gap-x-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                active
                  ? 'bg-gradient-brand text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon aria-hidden="true" className="hidden size-5 sm:block" />
              {label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id="panel-time"
        aria-labelledby="tab-time"
        hidden={tab !== 'time'}
        className="relative mt-2 min-h-[640px] flex-1"
      >
        {/* Fills whatever height the left panel gives the card */}
        <div className="absolute inset-0">
          <CalendlyWidget url={CALENDLY_URL} minWidth={280} height="100%" />
        </div>
      </div>

      <div
        role="tabpanel"
        id="panel-message"
        aria-labelledby="tab-message"
        hidden={tab !== 'message'}
        className="mt-6"
      >
        <p className="text-sm text-gray-600">
          Tell us what you need. We reply within 24 hours, or email{' '}
          <a
            href="mailto:sales@draft.dev"
            className="text-primary font-semibold underline"
          >
            sales@draft.dev
          </a>
          .
        </p>
        <div className="mt-4">
          <FormInquiry />
        </div>
      </div>
    </div>
  )
}
