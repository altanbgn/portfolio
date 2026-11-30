import { ArrowUpRight01Icon, MinusSignIcon, PlusSignIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@/components/ui/link'

type Job = {
  company: string
  url?: string
  role: string
  /** MM/YYYY */
  start: string
  /** MM/YYYY, or omit for current */
  end?: string
  highlights: string[]
}

const EXPERIENCE: Job[] = [
  {
    company: 'AILAB',
    url: 'https://ailab.mn/',
    role: 'Senior Software Engineer',
    start: '09/2025',
    highlights: [
      'Built the company’s internal component library and its docs site, and open-sourced it (ailab-core/uilab)',
      'Built a core banking web application for NBFIs',
      'Building and maintaining the car loan service in Go for the Pocket NBFI app',
    ],
  },
  {
    company: 'AILAB',
    url: 'https://ailab.mn/',
    role: 'Full Stack Developer',
    start: '08/2024',
    end: '09/2025',
    highlights: [
      'Maintained and developed Pocket’s finance-heavy Java backend: loans, BNPL and more',
      'Designed and built the admin dashboard with SolidJS and shadcn (Radix primitives)',
      'Built the backend for Pocket’s new auto loan and auto collateral loan feature',
    ],
  },
  {
    company: 'GOBI Cashmere',
    url: 'https://www.gobicashmere.com/',
    role: 'Full Stack Developer',
    start: '05/2023',
    end: '06/2024',
    highlights: [
      'Led a team building a Shopify app for custom discount calculations in TypeScript and Rust',
      'Cleaned up the cart codebase on gobicashmere.com: LCP 40% faster',
      'Implemented and improved the server architecture on Netlify',
      'Led the technical side of SEO implementation and optimisation',
    ],
  },
  {
    company: 'erxes Inc',
    url: 'https://erxes.io/',
    role: 'Full Stack Developer',
    start: '04/2022',
    end: '05/2023',
    highlights: [
      'Built a client-requested discount calculation plugin for erxes XOS, frontend and backend, with TypeScript, MongoDB, RabbitMQ and Redis',
      'Worked on the frontend of several erxes XOS plugins and features, including Chat, Go To Search and Properties',
    ],
  },
  {
    company: 'ad-dice Co., Ltd',
    role: 'Front End Developer & Designer',
    start: '12/2020',
    end: '03/2022',
    highlights: [
      'Designed and built the web (React), iOS and watchOS (Swift) apps for a health monitoring platform for hospitals',
      'Maintained the frontend and its connection to the backend',
    ],
  },
  {
    company: 'Nomadic Bear Games LLC',
    role: 'Intern',
    start: '08/2018',
    end: '06/2019',
    highlights: [
      'Learned web fundamentals: REST APIs, React, Express, NestJS, Next.js, MongoDB',
      'Designed and built a single-page app for a game development competition run by the company',
    ],
  },
]

/** Parses `MM/YYYY` into a month index. */
function toMonths(date: string) {
  const [month, year] = date.split('/').map(Number)
  return year * 12 + (month - 1)
}

/** First and last month of a role. A role without an end date runs to this month. */
function span(job: Job): [first: number, last: number] {
  const now = new Date()
  const last = job.end ? toMonths(job.end) : now.getFullYear() * 12 + now.getMonth()
  return [toMonths(job.start), last]
}

/**
 * Length of a role, counting both the first and last month (as LinkedIn does),
 * e.g. `1y 3m`.
 */
function duration(job: Job) {
  const [first, last] = span(job)
  const total = Math.max(1, last - first + 1)
  const years = Math.floor(total / 12)
  const months = total % 12
  return [years && `${years}y`, months && `${months}m`].filter(Boolean).join(' ')
}

export default function Jobs() {
  return EXPERIENCE.map((job, i) => (
    <li key={`${job.company}-${job.start}`} data-reveal>
      <JobItem job={job} open={i === 0} />
    </li>
  ))
}

/** One role, collapsible like a folded log entry. Only the latest starts open. */
function JobItem({ job, open }: { job: Job; open: boolean }) {
  return (
    <details open={open} className="group border-b border-dashed border-border">
      <summary className="grid cursor-pointer list-none grid-cols-[1.5rem_1fr] gap-x-2 py-4 hover:text-primary md:grid-cols-[1.5rem_9rem_1fr] [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="flex h-lh items-center text-primary">
          <HugeiconsIcon icon={PlusSignIcon} size={16} strokeWidth={2} className="group-open:hidden" />
          <HugeiconsIcon
            icon={MinusSignIcon}
            size={16}
            strokeWidth={2}
            className="hidden group-open:block"
          />
        </span>
        <span className="text-muted-foreground tabular-nums max-md:col-start-2 max-md:text-xs">
          {job.start}
          {' — '}
          {job.end ?? <span className="text-primary">{'now'}</span>}
        </span>
        <span className="flex flex-wrap items-baseline gap-x-3 max-md:col-start-2">
          <span className="font-semibold">{job.company}</span>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            {job.role}
          </span>
          <span className="ml-auto text-xs text-muted-foreground tabular-nums">
            {duration(job)}
          </span>
        </span>
      </summary>
      <ul className="flex flex-col gap-1.5 pb-5 pl-8 text-foreground/80 md:pl-[12.5rem]">
        {job.highlights.map((h) => (
          <li key={h} className="relative pl-5">
            <span aria-hidden className="absolute left-0 text-muted-foreground">
              {'·'}
            </span>
            {h}
          </li>
        ))}
        {job.url && (
          <li className="pt-1 pl-5">
            <Link to={job.url} className="inline-flex items-center gap-1">
              {job.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2} aria-hidden />
            </Link>
          </li>
        )}
      </ul>
    </details>
  )
}
