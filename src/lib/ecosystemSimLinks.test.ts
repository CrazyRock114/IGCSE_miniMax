// @vitest-environment jsdom
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  ECOSYSTEM_SIM_UI,
  LESSON_ECOSYSTEM_SIM_LINKS,
  VALID_PHET_SIM_IDS,
} from '@/lib/ecosystemSimLinks'

const ROOT = resolve(import.meta.dirname, '../..')
const LESSONS_DIR = resolve(ROOT, 'src/content/lessons')
const INDEX_HTML_PATH = resolve(ROOT, 'index.html')
const CJK_RE = /[\u4e00-\u9fff]/

describe('Ecosystem simulation deep-links & index.html SEO vaccines [FINAL-MAIN-01]', () => {
  it('maps every deep-link entry to an existing lesson slug on disk', () => {
    const entries = Object.entries(LESSON_ECOSYSTEM_SIM_LINKS)
    expect(entries.length).toBeGreaterThanOrEqual(13)

    for (const [key, links] of entries) {
      const [subject, slug] = key.split('/')
      const lessonFile = resolve(LESSONS_DIR, subject ?? '', slug ?? '', 'lesson.ts')
      expect(existsSync(lessonFile), `Mapped lesson does not exist: ${key}`).toBe(true)
      expect(links.length, `Lesson ${key} should have at least 1 sim link`).toBeGreaterThan(0)
    }
  })

  it('validates all phet.igcse.xyz/?sim= IDs against the verified whitelist and checks bilingual copy', () => {
    const whitelist = new Set<string>(VALID_PHET_SIM_IDS)
    let phetCount = 0

    expect(ECOSYSTEM_SIM_UI.heading.en.trim().length).toBeGreaterThan(0)
    expect(ECOSYSTEM_SIM_UI.heading.zh.trim().length).toBeGreaterThan(0)
    expect(ECOSYSTEM_SIM_UI.subtitle.en.trim().length).toBeGreaterThan(0)
    expect(ECOSYSTEM_SIM_UI.subtitle.zh.trim().length).toBeGreaterThan(0)

    for (const [lessonKey, links] of Object.entries(LESSON_ECOSYSTEM_SIM_LINKS)) {
      for (const link of links) {
        expect(link.badge.en.trim().length, `${lessonKey}:${link.id} badge.en`).toBeGreaterThan(0)
        expect((link.badge.zh ?? '').trim().length, `${lessonKey}:${link.id} badge.zh`).toBeGreaterThan(0)
        expect(link.title.en.trim().length, `${lessonKey}:${link.id} title.en`).toBeGreaterThan(0)
        expect((link.title.zh ?? '').trim().length, `${lessonKey}:${link.id} title.zh`).toBeGreaterThan(0)
        expect(link.desc.en.trim().length, `${lessonKey}:${link.id} desc.en`).toBeGreaterThan(0)
        expect((link.desc.zh ?? '').trim().length, `${lessonKey}:${link.id} desc.zh`).toBeGreaterThan(0)
        expect(link.cta.en.trim().length, `${lessonKey}:${link.id} cta.en`).toBeGreaterThan(0)
        expect((link.cta.zh ?? '').trim().length, `${lessonKey}:${link.id} cta.zh`).toBeGreaterThan(0)

        const parsed = new URL(link.url)
        if (parsed.hostname === 'phet.igcse.xyz') {
          phetCount++
          const simId = parsed.searchParams.get('sim') ?? ''
          expect(whitelist.has(simId), `Unverified PhET sim ID "${simId}" in ${lessonKey}`).toBe(true)
        } else {
          expect(['zperiod.igcse.xyz', 'sky.igcse.xyz']).toContain(parsed.hostname)
        }
      }
    }

    expect(phetCount).toBeGreaterThanOrEqual(20)
  })

  it('includes canonical, Open Graph tags, and Course JSON-LD in index.html', () => {
    const html = readFileSync(INDEX_HTML_PATH, 'utf8')
    const doc = new DOMParser().parseFromString(html, 'text/html')

    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://www.igcse.xyz/'
    )
    expect(doc.querySelector('meta[property="og:title"]')?.getAttribute('content')?.length).toBeGreaterThan(0)
    expect(doc.querySelector('meta[property="og:description"]')?.getAttribute('content')?.length).toBeGreaterThan(0)
    expect(doc.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      'https://www.igcse.xyz/'
    )

    const ldScript = doc.querySelector('script[type="application/ld+json"]')
    expect(ldScript).not.toBeNull()
    const ldData = JSON.parse(ldScript?.textContent ?? '{}') as { '@type'?: string }
    expect(ldData['@type']).toBe('Course')
  })

  it('enforces Zero-CJK static check in EcosystemSimLinksCard.tsx and LessonPage.tsx', () => {
    const cardTsx = readFileSync(
      resolve(ROOT, 'src/components/lesson-extras/EcosystemSimLinksCard.tsx'),
      'utf8'
    )
    const lessonPageTsx = readFileSync(
      resolve(ROOT, 'src/components/lesson/LessonPage.tsx'),
      'utf8'
    )
    expect(CJK_RE.test(cardTsx)).toBe(false)
    expect(CJK_RE.test(lessonPageTsx)).toBe(false)
  })
})
