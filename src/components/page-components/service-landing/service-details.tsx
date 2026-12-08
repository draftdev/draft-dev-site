import { ArrowDownIcon } from '@heroicons/react/24/outline'
import type { ComponentType, ReactNode, SVGProps } from 'react'

export interface ServiceDetail {
  id: string
  label: string
  // Outline icon for the overview card, like the Related Services cards
  icon: ComponentType<SVGProps<SVGSVGElement>>
  // One line for the overview card at the top
  summary: string
  text: string
  steps: string[]
  // An illustration of what the client gets from this service
  visual: ReactNode
}

interface ServiceDetailsProps {
  title: string
  services: ServiceDetail[]
}

// A heading and one clickable card per service, then one full-width band per
// service. Each card jumps to its band. The cards reuse the look of the
// Related Services cards on every service page (lavender section, white card,
// gradient icon tile, round arrow button), plus one line of explanation.
// Bands alternate the side the illustration sits on, so the page reads as a
// zigzag rather than three identical blocks.
const ServiceDetails = ({ title, services }: ServiceDetailsProps) => {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-[#f4f1f8] py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
        />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="subheader-mobile-gradient sm:subheader-gradient text-center">
            {title}
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    className="group flex h-full flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#5e5285]/10 transition hover:-translate-y-1 hover:shadow-lg hover:ring-[#5e5285]/30"
                  >
                    <div className="flex items-center gap-x-4">
                      <span className="bg-gradient-brand flex size-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md">
                        <Icon aria-hidden="true" className="size-6" />
                      </span>
                      {/* Always 2 lines ("Documentation" / service name), so
                          every card title breaks the same way at any width */}
                      <h3 className="font-code grow text-base/snug font-semibold text-gray-900">
                        <span className="block">Documentation</span>
                        <span className="block">
                          {service.label.replace(/^Documentation /, '')}
                        </span>
                      </h3>
                      <span className="text-secondary flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f4f1f8] transition group-hover:bg-amber-400 group-hover:text-gray-900">
                        <ArrowDownIcon
                          aria-hidden="true"
                          className="size-4 transition group-hover:translate-y-0.5"
                        />
                      </span>
                    </div>
                    <p className="mt-4 text-base text-gray-600">
                      {service.summary}
                    </p>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {services.map((service, i) => {
        const Icon = service.icon
        return (
          <section
            key={service.id}
            id={service.id}
            className="scroll-mt-0 bg-white py-14 sm:py-20"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                {/* Same icon tile and 2-line name as the card above, so a
                  click on the card clearly lands on its matching section */}
                <div className="flex items-center gap-x-4">
                  <span className="bg-gradient-brand flex size-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-md">
                    <Icon aria-hidden="true" className="size-7" />
                  </span>
                  <h3 className="bg-gradient-brand text-gradient font-code inline-block text-2xl/tight font-semibold sm:text-3xl/tight">
                    <span className="block">Documentation</span>
                    <span className="block">
                      {service.label.replace(/^Documentation /, '')}
                    </span>
                  </h3>
                </div>
                <p className="mt-5 max-w-xl text-base text-gray-600 sm:text-lg">
                  {service.text}
                </p>
                <ol className="mt-8 space-y-3">
                  {service.steps.map((step, s) => (
                    <li key={step} className="flex items-center gap-x-3">
                      <span className="font-code bg-primary flex size-7 flex-none items-center justify-center rounded-full text-xs font-bold text-white">
                        {s + 1}
                      </span>
                      <span className="text-sm text-gray-600 sm:text-base">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Soft lavender backdrop so the illustration stands off the page */}
              <div
                className={`rounded-[2rem] bg-gradient-to-br from-[#f3effa] to-[#ebe5f5] p-4 sm:p-8 ${
                  i % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                {service.visual}
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}

export default ServiceDetails
