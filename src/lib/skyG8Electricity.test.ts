import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { Bilingual } from '@/content/types'
import { SKY_G8_EXPRESSWAY } from '@/lib/expresswayStrings'
import electricChargeLesson from '@/content/lessons/0625/4-2-1-electric-charge/lesson'
import { g8ElectricityGuideData } from '@/content/lessons/0625/4-2-1-electric-charge/g8ElectricityData'

const ROOT = resolve(import.meta.dirname, '../..')
const PUBLIC_DIR = resolve(ROOT, 'public')
const LESSONS_DIR = resolve(ROOT, 'src/content/lessons')
const CJK_RE = /[\u4e00-\u9fff]/

function expectNonEmptyBilingual(value: Bilingual, label: string) {
  expect(value.en.trim().length, `${label}.en should be non-empty`).toBeGreaterThan(0)
  expect((value.zh ?? '').trim().length, `${label}.zh should be non-empty`).toBeGreaterThan(0)
}

function assertInternalPathValid(path: string) {
  if (path.startsWith('/lesson/')) {
    const [, , subject, slug] = path.split('/')
    const lessonFile = resolve(LESSONS_DIR, subject ?? '', slug ?? '', 'lesson.ts')
    expect(existsSync(lessonFile), `Missing lesson file for route ${path}`).toBe(true)
  } else {
    expect(path.startsWith('/practical'), `Unexpected internal path ${path}`).toBe(true)
  }
}

describe('Sky G8 Dual-Subject Expressway & G8ElectricityGuide regression vaccines [MAIN-PHYS-U3-01]', () => {
  it('configures SKY_G8_EXPRESSWAY with physics (5 cards, default active) and chemistry bilingual tracks with valid internal routes', () => {
    expect(SKY_G8_EXPRESSWAY.defaultTrack).toBe('physics')
    expect(SKY_G8_EXPRESSWAY.physics.cards).toHaveLength(5)
    expect(SKY_G8_EXPRESSWAY.chemistry.cards.length).toBeGreaterThanOrEqual(3)

    const expectedPhysicsPaths = [
      '/lesson/0625/4-2-1-electric-charge',
      '/lesson/0625/4-2-current-power',
      '/lesson/0625/4-2-4-resistance',
      '/lesson/0625/4-3-2-series-parallel',
      '/lesson/0625/4-4-safety',
    ]
    expect(SKY_G8_EXPRESSWAY.physics.cards.map((c) => c.path)).toEqual(expectedPhysicsPaths)

    for (const track of [SKY_G8_EXPRESSWAY.physics, SKY_G8_EXPRESSWAY.chemistry]) {
      expectNonEmptyBilingual(track.tabLabel, `${track.id}.tabLabel`)
      expectNonEmptyBilingual(track.tabStatus, `${track.id}.tabStatus`)
      expectNonEmptyBilingual(track.headerBadge, `${track.id}.headerBadge`)
      expectNonEmptyBilingual(track.title, `${track.id}.title`)
      expectNonEmptyBilingual(track.subtitle, `${track.id}.subtitle`)

      for (const card of track.cards) {
        expectNonEmptyBilingual(card.badge, `${card.id}.badge`)
        expectNonEmptyBilingual(card.title, `${card.id}.title`)
        expectNonEmptyBilingual(card.desc, `${card.id}.desc`)
        expectNonEmptyBilingual(card.cta, `${card.id}.cta`)
        assertInternalPathValid(card.path)
      }
    }

    const externalUrls = SKY_G8_EXPRESSWAY.externalLinks.map((l) => l.url)
    expect(externalUrls).toContain('https://sky.igcse.xyz/electricity/')
    expect(externalUrls).toContain('https://sky.igcse.xyz/g8_phys_exam_rush.html')
    for (const link of SKY_G8_EXPRESSWAY.externalLinks) {
      expectNonEmptyBilingual(link.badge, `${link.id}.badge`)
      expectNonEmptyBilingual(link.title, `${link.id}.title`)
      expectNonEmptyBilingual(link.desc, `${link.id}.desc`)
      expectNonEmptyBilingual(link.cta, `${link.id}.cta`)
    }
  })

  it('verifies every public/images/g8-electricity/* image referenced by G8ElectricityGuide exists on disk', () => {
    const referencedImages = new Set<string>()
    for (const sec of g8ElectricityGuideData.sections) {
      expect(sec.image.startsWith('/images/g8-electricity/')).toBe(true)
      referencedImages.add(sec.image)
      if (sec.secondaryImage) {
        expect(sec.secondaryImage.startsWith('/images/g8-electricity/')).toBe(true)
        referencedImages.add(sec.secondaryImage)
      }
    }

    expect(referencedImages.size).toBeGreaterThanOrEqual(6)
    expect(referencedImages.size).toBeLessThanOrEqual(10)

    for (const imgPath of referencedImages) {
      const diskPath = resolve(PUBLIC_DIR, imgPath.replace(/^\//, ''))
      expect(existsSync(diskPath), `Missing image on disk: ${diskPath}`).toBe(true)
    }
  })

  it('verifies all bilingual copy in G8ElectricityGuide is complete and non-empty (6 lessons, templates, 4 misconceptions, sandbox link)', () => {
    expect(g8ElectricityGuideData.sections).toHaveLength(6)
    expect(g8ElectricityGuideData.answerTemplates.length).toBeGreaterThanOrEqual(2)
    expect(g8ElectricityGuideData.misconceptionCards).toHaveLength(4)
    expect(g8ElectricityGuideData.sandboxLink.url).toBe('https://sky.igcse.xyz/electricity/')

    expectNonEmptyBilingual(g8ElectricityGuideData.title, 'guide.title')
    expectNonEmptyBilingual(g8ElectricityGuideData.hint, 'guide.hint')
    expectNonEmptyBilingual(g8ElectricityGuideData.sandboxLink.badge, 'sandbox.badge')
    expectNonEmptyBilingual(g8ElectricityGuideData.sandboxLink.title, 'sandbox.title')
    expectNonEmptyBilingual(g8ElectricityGuideData.sandboxLink.desc, 'sandbox.desc')
    expectNonEmptyBilingual(g8ElectricityGuideData.sandboxLink.cta, 'sandbox.cta')

    for (const sec of g8ElectricityGuideData.sections) {
      expectNonEmptyBilingual(sec.title, `${sec.id}.title`)
      expectNonEmptyBilingual(sec.badge, `${sec.id}.badge`)
      expectNonEmptyBilingual(sec.subtitle, `${sec.id}.subtitle`)
      expectNonEmptyBilingual(sec.description, `${sec.id}.description`)
      expectNonEmptyBilingual(sec.imageCaption, `${sec.id}.imageCaption`)
      expectNonEmptyBilingual(sec.keyTakeaway, `${sec.id}.keyTakeaway`)

      for (const [idx, bp] of sec.bulletPoints.entries()) {
        expectNonEmptyBilingual(bp.title, `${sec.id}.bp[${idx}].title`)
        expectNonEmptyBilingual(bp.body, `${sec.id}.bp[${idx}].body`)
      }

      if (sec.quiz) {
        expectNonEmptyBilingual(sec.quiz.question, `${sec.id}.quiz.question`)
        expectNonEmptyBilingual(sec.quiz.explanation, `${sec.id}.quiz.explanation`)
        for (const [oIdx, opt] of sec.quiz.options.entries()) {
          expectNonEmptyBilingual(opt, `${sec.id}.quiz.options[${oIdx}]`)
        }
      }
    }

    for (const tpl of g8ElectricityGuideData.answerTemplates) {
      expectNonEmptyBilingual(tpl.badge, `${tpl.id}.badge`)
      expectNonEmptyBilingual(tpl.question, `${tpl.id}.question`)
      expectNonEmptyBilingual(tpl.markTip, `${tpl.id}.markTip`)
      expect(tpl.steps).toHaveLength(3)
      for (const [sIdx, step] of tpl.steps.entries()) {
        expectNonEmptyBilingual(step, `${tpl.id}.steps[${sIdx}]`)
      }
    }

    for (const card of g8ElectricityGuideData.misconceptionCards) {
      expectNonEmptyBilingual(card.myth, `${card.id}.myth`)
      expectNonEmptyBilingual(card.verdict, `${card.id}.verdict`)
      expectNonEmptyBilingual(card.truth, `${card.id}.truth`)
      expectNonEmptyBilingual(card.examTip, `${card.id}.examTip`)
    }
  })

  it('mounts G8ElectricityGuide in 0625/4-2-1-electric-charge lesson extras', () => {
    const extras = electricChargeLesson.extras ?? []
    expect(extras.some((e) => e.type === 'g8-electricity-guide')).toBe(true)
  })

  it('enforces Zero-CJK in JSX components SkyG8Expressway.tsx and G8ElectricityGuide.tsx', () => {
    const expresswayTsx = readFileSync(
      resolve(ROOT, 'src/components/expressway/SkyG8Expressway.tsx'),
      'utf8'
    )
    const guideTsx = readFileSync(
      resolve(ROOT, 'src/components/lesson-extras/G8ElectricityGuide.tsx'),
      'utf8'
    )
    expect(CJK_RE.test(expresswayTsx)).toBe(false)
    expect(CJK_RE.test(guideTsx)).toBe(false)
  })
})
