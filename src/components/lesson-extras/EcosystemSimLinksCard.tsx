import { T } from '@/components/i18n/T'
import { ECOSYSTEM_SIM_UI, getLessonSimLinks } from '@/lib/ecosystemSimLinks'

export function EcosystemSimLinksCard({
  subject,
  slug,
}: {
  subject: string
  slug: string
}) {
  const links = getLessonSimLinks(subject, slug)
  if (links.length === 0) return null

  return (
    <section
      aria-label={ECOSYSTEM_SIM_UI.heading.en}
      className="rounded-xl border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-surface to-indigo-500/5 p-4 shadow-sm sm:p-5"
    >
      <header className="mb-3.5">
        <h2 className="text-lg font-semibold text-ink">
          <T value={ECOSYSTEM_SIM_UI.heading} />
        </h2>
        <p className="mt-1 text-xs text-muted">
          <T value={ECOSYSTEM_SIM_UI.subtitle} />
        </p>
      </header>

      <div
        className={`grid grid-cols-1 gap-3 ${
          links.length === 1 ? '' : links.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {links.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-line bg-surface/95 p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-500 hover:shadow-md dark:hover:border-sky-400"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xl" role="img" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300">
                  <T value={item.badge} />
                </span>
              </div>
              <h3 className="text-sm font-semibold text-ink group-hover:text-sky-600 dark:group-hover:text-sky-400">
                <T value={item.title} />
              </h3>
              <p className="text-xs leading-relaxed text-ink-soft">
                <T value={item.desc} />
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-line/60 flex items-center justify-end text-xs font-semibold text-sky-600 dark:text-sky-400 group-hover:translate-x-0.5 transition-transform">
              <T value={item.cta} />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
