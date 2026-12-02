import FairyPool from '@renderer/components/pools/Fairies'
import { useGeneralFairy, useCabinFairy, useIglooFairy, useIceWalls, useTinyCaveGb, useCavesMiniFunky, useLankyCastleGb, useChunkyIglooGb, useCavesIgloo, useCavesLankyCabin } from '@renderer/hooks/caves'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useCamera, usePunch, useGuitar, useTriangle } from '@renderer/hooks/kongs'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const isBreathing = useGeneralFairy()
  const vanillaFairy1 = useCabinFairy()
  const vanillaFairy2 = useIglooFairy()
  const hasPunch = usePunch()
  const wallsAlreadyPunched = useIceWalls()
  const canReachBonusCave = useTinyCaveGb()
  const canReachBlueprintCave = useCavesMiniFunky()
  const canDoIceCastle = useLankyCastleGb()
  const spearAndMagicHelmet = useChunkyIglooGb()
  const canReachIgloo = useCavesIgloo()
  const hasGuitar = useGuitar()
  const canReachLankyCabin = useCavesLankyCabin()
  const hasTriangle = useTriangle()
  return (
    <FairyPool>
      <CavesCheck
        id={46000}
        checkType="Fairy"
        name="Shuffled Fairy: Vanilla Location #1 (Diddy's upper 5DC room)"
        region="Caves Cabins"
        canGetLogic={vanillaFairy1.in}
        canGetBreak={vanillaFairy1.out}
      />
      <CavesCheck
        id={46010}
        checkType="Fairy"
        name="Shuffled Fairy: Near Diddy's waterfall GB"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46012}
        checkType="Fairy"
        name="Shuffled Fairy: Lodging at the 5DC"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46013}
        checkType="Fairy"
        name="Shuffled Fairy: Lodging at Lanky's cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46014}
        checkType="Fairy"
        name="Shuffled Fairy: Underneath the bridge to Lanky's cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46019}
        checkType="Fairy"
        name="Shuffled Fairy: Inside Lanky's Cabin"
        region="Caves Cabins"
        canGetLogic={canReachLankyCabin.in && hasCam}
        canGetBreak={canReachLankyCabin.out && hasCam}
      />
      <CavesCheck
        id={46020}
        checkType="Fairy"
        name="Shuffled Fairy: Avoiding the spotlight in Chunky's 5DC"
        region="Caves Cabins"
        canGetLogic={isBreathing.in && hasTriangle}
        canGetBreak={isBreathing.out && hasTriangle}
      />
    </FairyPool>
  )
}

const ShuffledFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default ShuffledFairies
