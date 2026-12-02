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
        id={46002}
        name="Shuffled Fairy: At vanilla level start"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46003}
        name="Shuffled Fairy: In the Gorilla Gone room"
        region="Crystal Caves Main"
        canGetLogic={(hasPunch || wallsAlreadyPunched) && isBreathing.in}
        canGetBreak={(hasPunch || wallsAlreadyPunched) && isBreathing.out}
      />
      <CavesCheck
        id={46004}
        name="Shuffled Fairy: Getting lunch at White Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46005}
        name="Shuffled Fairy: Boulder behind the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46006}
        name="Shuffled Fairy: At the Warp 5 pillar"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46007}
        name="Shuffled Fairy: Inside the giant boulder room"
        region="Crystal Caves Main"
        canGetLogic={(hasPunch || wallsAlreadyPunched) && isBreathing.in}
        canGetBreak={(hasPunch || wallsAlreadyPunched) && isBreathing.out}
      />
      <CavesCheck
        id={46008}
        name="Shuffled Fairy: Tiny's bonus cave"
        region="Crystal Caves Main"
        canGetLogic={canReachBonusCave.in && hasCam}
        canGetBreak={canReachBonusCave.out && hasCam}
      />
      <CavesCheck
        id={46011}
        name="Shuffled Fairy: In the Blueprint cave"
        region="Crystal Caves Main"
        canGetLogic={canReachBlueprintCave.in && hasCam}
        canGetBreak={canReachBlueprintCave.out && hasCam}
      />
      <CavesCheck
        id={46015}
        name="Shuffled Fairy: Inside the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={canDoIceCastle.in && hasCam}
        canGetBreak={canDoIceCastle.out && hasCam}
      />
    </FairyPool>
  )
}

const ShuffledFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default ShuffledFairies
