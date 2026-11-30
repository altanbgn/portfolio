/** What I do, as the flags of a command. One line each. */
const FLAGS: [flag: string, description: string][] = [
  ['--architect', 'service boundaries and data flow for fintech backends'],
  ['--engineer', 'full stack, from the interface down to systems code'],
  ['--design', 'interfaces, design systems and dashboards'],
]

const STACK = ['typescript', 'go', 'rust', 'java', 'react', 'tanstack', 'gcp']

/** Skills as `altanbagana --help` output. */
export default function Usage() {
  return (
    <div data-reveal className="flex flex-col gap-5">
      <p className="text-muted-foreground">
        {'usage: '}
        <span className="text-foreground">{'altanbagana'}</span>
        {' [flags] <problem>'}
      </p>
      <dl className="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-2 md:grid-cols-[8rem_1fr]">
        {FLAGS.map(([flag, description]) => (
          <div key={flag} className="contents">
            <dt className="text-primary">{flag}</dt>
            <dd className="text-foreground/80">{description}</dd>
          </div>
        ))}
      </dl>
      <p className="text-muted-foreground">
        {'stack: '}
        <span className="text-foreground/80">{STACK.join(' · ')}</span>
      </p>
    </div>
  )
}
