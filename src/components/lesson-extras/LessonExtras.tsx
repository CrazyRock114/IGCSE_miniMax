import { Suspense, lazy } from 'react'
import type { LessonExtra } from '@/content/types'
import { T } from '@/components/i18n/T'
import { DigestiveAnatomy } from './DigestiveAnatomy'
import { TeethAnatomy } from './TeethAnatomy'
import { VilliSurfaceArea } from './VilliSurfaceArea'
import { BileEmulsification } from './BileEmulsification'
import { BalancedPlate } from './BalancedPlate'
import { DigestionFlow } from './DigestionFlow'
import { VillusDetail } from './VillusDetail'
import { FoodEnergy } from './FoodEnergy'
import { DiseaseCards } from './DiseaseCards'
import { EnergyNeeds } from './EnergyNeeds'
import { HeartAnatomy } from './HeartAnatomy'
import { BloodComponents } from './BloodComponents'
import { BloodVesselsCompare } from './BloodVesselsCompare'
import { DoubleCirculation } from './DoubleCirculation'
import { RespirationCompare } from './RespirationCompare'
import { AirwayPathway } from './AirwayPathway'
import { GasExchangeFeatures } from './GasExchangeFeatures'
import { SmokingEffects } from './SmokingEffects'
import { ReflexArc } from './ReflexArc'
import { EyeAnatomy } from './EyeAnatomy'
import { GlucoseLoop } from './GlucoseLoop'
import { TemperatureControl } from './TemperatureControl'
import { ReproductiveAnatomy } from './ReproductiveAnatomy'
import { SpermVsEgg } from './SpermVsEgg'
import { FertilisationJourney } from './FertilisationJourney'
import { PlacentaExchange } from './PlacentaExchange'
import { DnaToProtein } from './DnaToProtein'
import { MitosisVsMeiosis } from './MitosisVsMeiosis'
import { PunnettGrid } from './PunnettGrid'
import { PedigreeTrace } from './PedigreeTrace'
import { FoodWeb } from './FoodWeb'
import { PyramidCompare } from './PyramidCompare'
import { NutrientCycle } from './NutrientCycle'
import { PopulationCurve } from './PopulationCurve'
import { OrganAnatomy } from './OrganAnatomy'
import { ConceptExplainer } from './ConceptExplainer'
import { VisualIllusions } from './VisualIllusions'
import { NeuroneStructure } from './NeuroneStructure'
import { ThreeNeurones } from './ThreeNeurones'
import { FoodTestsLab } from './FoodTestsLab'
import { OsmosisLab } from './OsmosisLab'
import { MenstrualTimeline } from './MenstrualTimeline'
import { PotometerLab } from './PotometerLab'
import { CardiacCycle } from './CardiacCycle'
import { NephronLab } from './NephronLab'
import { BreedingGarden } from './BreedingGarden'
import { SynapseTransmission } from './SynapseTransmission'
import { TitrationLab } from './TitrationLab'
import { ElectrolysisLab } from './ElectrolysisLab'
import { RatesLab } from './RatesLab'
import { QualitativeAnalysisLab } from './QualitativeAnalysisLab'
import { EnergeticsLab } from './EnergeticsLab'
import { EquilibriumLab } from './EquilibriumLab'
import { GroupTrendsLab } from './GroupTrendsLab'
import { MeasurementLab } from './MeasurementLab'
import { HookesLawLab } from './HookesLawLab'
import { MomentsLab } from './MomentsLab'
import { RefractionLab } from './RefractionLab'
import { LensLab } from './LensLab'
import { ResistanceLab } from './ResistanceLab'
import { TransformerLab } from './TransformerLab'
import { RadioactivityLab } from './RadioactivityLab'
import { G8AcidsBasesGuide } from './G8AcidsBasesGuide'
import { G8SaltsGuide } from './G8SaltsGuide'
import { G8ElectricityGuide } from './G8ElectricityGuide'

const DnaHelix3D = lazy(() =>
  import('./DnaHelix3D').then((m) => ({ default: m.DnaHelix3D }))
)
const FoodWeb3D = lazy(() =>
  import('./FoodWeb3D').then((m) => ({ default: m.FoodWeb3D }))
)

/**
 * Dispatches the lesson's `extras` to the right component.
 *
 * Each extra is its own section, with a title, hint, and a card. The wrapper just
 * does the dispatch and the chrome — the work lives in the per-type components.
 *
 * No Chinese literals in JSX: titles, hints and labels all come from the data layer
 * as `Bilingual` values, rendered through the `T` helper.
 */
export function LessonExtras({ extras }: { extras: LessonExtra[] }) {
  return (
    <section className="space-y-6">
      {extras.map((extra) => (
        <ExtraCard key={extra.id} extra={extra} />
      ))}
    </section>
  )
}

function ExtraCard({ extra }: { extra: LessonExtra }) {
  return (
    <article className="rounded-xl border border-line bg-surface p-4">
      <header className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold text-ink">
          <T value={extra.title} />
        </h2>
        <p className="text-xs text-muted">
          <T value={extra.hint} />
        </p>
      </header>
      {renderExtra(extra)}
    </article>
  )
}

function renderExtra(extra: LessonExtra) {
  switch (extra.type) {
    case 'digestive-anatomy':
      return <DigestiveAnatomy extra={extra} />
    case 'teeth-anatomy':
      return <TeethAnatomy extra={extra} />
    case 'villi-surface-area':
      return <VilliSurfaceArea extra={extra} />
    case 'bile-emulsification':
      return <BileEmulsification extra={extra} />
    case 'balanced-plate':
      return <BalancedPlate extra={extra} />
    case 'digestion-flow':
      return <DigestionFlow extra={extra} />
    case 'villus-detail':
      return <VillusDetail extra={extra} />
    case 'food-energy':
      return <FoodEnergy extra={extra} />
    case 'disease-cards':
      return <DiseaseCards extra={extra} />
    case 'energy-needs':
      return <EnergyNeeds extra={extra} />
    case 'heart-anatomy':
      return <HeartAnatomy extra={extra} />
    case 'blood-components':
      return <BloodComponents extra={extra} />
    case 'blood-vessels-compare':
      return <BloodVesselsCompare extra={extra} />
    case 'double-circulation':
      return <DoubleCirculation extra={extra} />
    case 'respiration-compare':
      return <RespirationCompare extra={extra} />
    case 'airway-pathway':
      return <AirwayPathway extra={extra} />
    case 'gas-exchange-features':
      return <GasExchangeFeatures extra={extra} />
    case 'smoking-effects':
      return <SmokingEffects extra={extra} />
    case 'reflex-arc':
      return <ReflexArc extra={extra} />
    case 'eye-anatomy':
      return <EyeAnatomy extra={extra} />
    case 'glucose-loop':
      return <GlucoseLoop extra={extra} />
    case 'temperature-control':
      return <TemperatureControl extra={extra} />
    case 'reproductive-anatomy':
      return <ReproductiveAnatomy extra={extra} />
    case 'sperm-vs-egg':
      return <SpermVsEgg extra={extra} />
    case 'fertilisation-journey':
      return <FertilisationJourney extra={extra} />
    case 'placenta-exchange':
      return <PlacentaExchange extra={extra} />
    case 'dna-to-protein':
      return <DnaToProtein extra={extra} />
    case 'mitosis-vs-meiosis':
      return <MitosisVsMeiosis extra={extra} />
    case 'punnett-grid':
      return <PunnettGrid extra={extra} />
    case 'pedigree-trace':
      return <PedigreeTrace extra={extra} />
    case 'food-web':
      return <FoodWeb extra={extra} />
    case 'pyramid-compare':
      return <PyramidCompare extra={extra} />
    case 'nutrient-cycle':
      return <NutrientCycle extra={extra} />
    case 'population-curve':
      return <PopulationCurve extra={extra} />
    case 'organ-anatomy':
      return <OrganAnatomy extra={extra} />
    case 'dna-helix-3d':
      return (
        <Suspense
          fallback={<div className="h-64 animate-pulse rounded-xl border border-line bg-surface" />}
        >
          <DnaHelix3D extra={extra} />
        </Suspense>
      )
    case 'food-web-3d':
      return (
        <Suspense
          fallback={<div className="h-64 animate-pulse rounded-xl border border-line bg-surface" />}
        >
          <FoodWeb3D extra={extra} />
        </Suspense>
      )
    case 'concept-explainer':
      return <ConceptExplainer extra={extra} />
    case 'visual-illusions':
      return <VisualIllusions extra={extra} />
    case 'neurone-structure':
      return <NeuroneStructure extra={extra} />
    case 'three-neurones':
      return <ThreeNeurones extra={extra} />
    case 'food-tests-lab':
      return <FoodTestsLab extra={extra} />
    case 'osmosis-lab':
      return <OsmosisLab extra={extra} />
    case 'menstrual-timeline':
      return <MenstrualTimeline extra={extra} />
    case 'potometer-lab':
      return <PotometerLab extra={extra} />
    case 'cardiac-cycle':
      return <CardiacCycle extra={extra} />
    case 'nephron-lab':
      return <NephronLab extra={extra} />
    case 'breeding-garden':
      return <BreedingGarden extra={extra} />
    case 'synapse-transmission':
      return <SynapseTransmission extra={extra} />
    case 'titration-lab':
      return <TitrationLab extra={extra} />
    case 'electrolysis-lab':
      return <ElectrolysisLab extra={extra} />
    case 'rates-lab':
      return <RatesLab extra={extra} />
    case 'qualitative-analysis-lab':
      return <QualitativeAnalysisLab extra={extra} />
    case 'energetics-lab':
      return <EnergeticsLab extra={extra} />
    case 'equilibrium-lab':
      return <EquilibriumLab extra={extra} />
    case 'group-trends-lab':
      return <GroupTrendsLab extra={extra} />
    case 'measurement-lab':
      return <MeasurementLab extra={extra} />
    case 'hookes-law-lab':
      return <HookesLawLab extra={extra} />
    case 'moments-lab':
      return <MomentsLab extra={extra} />
    case 'refraction-lab':
      return <RefractionLab extra={extra} />
    case 'lens-lab':
      return <LensLab extra={extra} />
    case 'resistance-lab':
      return <ResistanceLab extra={extra} />
    case 'transformer-lab':
      return <TransformerLab extra={extra} />
    case 'radioactivity-lab':
      return <RadioactivityLab extra={extra} />
    case 'g8-acids-bases-guide':
      return <G8AcidsBasesGuide extra={extra} />
    case 'g8-salts-guide':
      return <G8SaltsGuide extra={extra} />
    case 'g8-electricity-guide':
      return <G8ElectricityGuide extra={extra} />
  }
}
