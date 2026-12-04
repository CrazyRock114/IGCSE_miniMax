import { useState } from 'react'
import { Link } from 'react-router-dom'
import { T } from '@/components/i18n/T'
import {
  SKY_G8_EXPRESSWAY,
  type ExpresswayTrackId,
} from '@/lib/expresswayStrings'

const TRACK_ORDER: ExpresswayTrackId[] = ['physics', 'chemistry']

export function SkyG8Expressway() {
  const [activeTrack, setActiveTrack] = useState<ExpresswayTrackId>(
    SKY_G8_EXPRESSWAY.defaultTrack
  )

  const track = SKY_G8_EXPRESSWAY[activeTrack]
  const isPhysics = activeTrack === 'physics'

  return (
    <section
      aria-label={SKY_G8_EXPRESSWAY.sectionAriaLabel.en}
      className={`relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all sm:p-6 ${
        isPhysics
          ? 'border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-surface to-amber-500/5'
          : 'border-teal-500/30 bg-gradient-to-br from-teal-500/10 via-surface to-teal-500/5'
      }`}
    >
      {/* Top Header + Dual-Subject Track Switcher */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
              isPhysics
                ? 'border-sky-500/30 bg-sky-500/15 text-sky-700 dark:text-sky-300'
                : 'border-teal-500/30 bg-teal-500/15 text-teal-700 dark:text-teal-300'
            }`}
          >
            <span aria-hidden="true">{track.icon}</span>
            <T value={track.headerBadge} />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            <T value={track.title} />
          </h2>
          <p className="max-w-2xl text-xs text-ink-soft sm:text-sm">
            <T value={track.subtitle} />
          </p>
        </div>

        {/* Subject Switcher Tabs */}
        <div
          role="tablist"
          aria-label={SKY_G8_EXPRESSWAY.switcherLabel.en}
          className="inline-flex flex-wrap gap-2 rounded-xl border border-line bg-canvas/80 p-1.5 self-start"
        >
          {TRACK_ORDER.map((id) => {
            const t = SKY_G8_EXPRESSWAY[id]
            const selected = activeTrack === id
            const activeClasses =
              id === 'physics'
                ? 'border-sky-500/50 bg-sky-500/15 text-sky-800 dark:text-sky-200 shadow-sm'
                : 'border-teal-500/50 bg-teal-500/15 text-teal-800 dark:text-teal-200 shadow-sm'
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTrack(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  selected
                    ? activeClasses
                    : 'border-transparent bg-transparent text-ink-soft hover:bg-surface hover:text-ink'
                }`}
              >
                <span aria-hidden="true">{t.icon}</span>
                <T value={t.tabLabel} />
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    selected
                      ? id === 'physics'
                        ? 'bg-sky-500/20 text-sky-800 dark:text-sky-200'
                        : 'bg-teal-500/20 text-teal-800 dark:text-teal-200'
                      : 'bg-surface text-muted'
                  }`}
                >
                  <T value={t.tabStatus} />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Lesson Pathway Cards */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {track.cards.map((card) => (
          <Link
            key={card.id}
            to={card.path}
            className={`group flex flex-col justify-between rounded-xl border border-line bg-surface/90 p-4 shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-md ${
              isPhysics
                ? 'hover:border-sky-500 dark:hover:border-sky-400'
                : 'hover:border-teal-500 dark:hover:border-teal-400'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl" role="img" aria-hidden="true">
                  {card.icon}
                </span>
                <span className="rounded-md border border-line/80 bg-canvas/60 px-2 py-0.5 text-[11px] font-medium text-ink-soft">
                  <T value={card.badge} />
                </span>
              </div>
              <h3
                className={`text-base font-semibold text-ink ${
                  isPhysics
                    ? 'group-hover:text-sky-600 dark:group-hover:text-sky-400'
                    : 'group-hover:text-teal-600 dark:group-hover:text-teal-400'
                }`}
              >
                <T value={card.title} />
              </h3>
              <p className="text-xs leading-relaxed text-ink-soft">
                <T value={card.desc} />
              </p>
            </div>

            <div
              className={`mt-4 pt-3 border-t border-line/60 flex items-center justify-end text-xs font-semibold group-hover:translate-x-0.5 transition-transform ${
                isPhysics
                  ? 'text-sky-600 dark:text-sky-400'
                  : 'text-teal-600 dark:text-teal-400'
              }`}
            >
              <T value={card.cta} />
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom External Ecosystem Companion Links */}
      <div className="mt-5 border-t border-line/70 pt-4">
        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
          <T value={SKY_G8_EXPRESSWAY.companionHeading} />
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SKY_G8_EXPRESSWAY.externalLinks.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-canvas/75 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-sky-500/60 hover:bg-surface hover:shadow-sm"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="mt-0.5 text-xl shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
                    <T value={item.badge} />
                  </span>
                  <h3 className="text-sm font-semibold text-ink group-hover:text-sky-600 dark:group-hover:text-sky-400">
                    <T value={item.title} />
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-soft">
                    <T value={item.desc} />
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:text-sky-300 group-hover:bg-sky-500/20">
                <T value={item.cta} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export const SkyG8ChemistryExpressway = SkyG8Expressway
export default SkyG8Expressway
