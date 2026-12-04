import { ArrowUpRight01Icon, MinusSignIcon, PlusSignIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useMemo } from 'react'
import { addMonths, formatDuration, intervalToDuration, parse, startOfMonth } from 'date-fns'
import { Link } from '@/components/ui/link'

export type Job = {
  company: string
  url?: string
  role: string
  /** MM/YYYY */
  start: string
  /** MM/YYYY, or omit for current */
  end?: string
  highlights: string[]
}

export default function JobItem({ job, open }: { job: Job; open: boolean }) {
  const { start, end } = job

  const duration = useMemo(() => {
    const first = parse(start, 'MM/yyyy', new Date())
    const last = end ? parse(end, 'MM/yyyy', new Date()) : startOfMonth(new Date())
    const span = intervalToDuration({ start: first, end: addMonths(last, 1) })

    return formatDuration(span, {
      format: ['years', 'months'],
      locale: {
        formatDistance: (token: string, count: number) => `${count}${token === 'xYears' ? 'y' : 'm'}`,
      }
    })
  }, [start, end])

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
            {duration}
          </span>
        </span>
      </summary>
      <ul className="flex flex-col gap-1.5 pb-5 pl-8 text-foreground/80 md:pl-10">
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
