import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import FairyPool from '@renderer/components/pools/Fairies'
import { useGeneralFairy, useIceWalls, useTinyCaveGb, useCavesMiniFunky, useLankyCastleGb } from '@renderer/hooks/caves'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useCamera, usePunch, useCharge } from '@renderer/hooks/kongs'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const isBreathing = useGeneralFairy()
  const hasPunch = usePunch()
  const hasCharge = useCharge()
  const wallsAlreadyPunched = useIceWalls()
  const canReachBonusCave = useTinyCaveGb()
  const canReachBlueprintCave = useCavesMiniFunky()
  const canDoIceCastle = useLankyCastleGb()
  const gonesanity = useDonkStore(useShallow((state) => state.switchsanitySwitches.cavesGone))
  const fishingRod = useDonkStore(useShallow((state) => state.switchsanitySwitches.cavesBoulder))
  return (
    <FairyPool>
      <CavesCheck
        id={46002}
        checkType="Fairy"
        name="Shuffled Fairy: At vanilla level start"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46003}
        checkType="Fairy"
        name="Shuffled Fairy: In the Gorilla Gone room"
        region="Crystal Caves Main"
        canGetLogic={((gonesanity === 0 ? hasCharge : hasPunch) || wallsAlreadyPunched) && isBreathing.in}
        canGetBreak={((gonesanity === 0 ? hasCharge : hasPunch) || wallsAlreadyPunched) && isBreathing.out}
      />
      <CavesCheck
        id={46004}
        checkType="Fairy"
        name="Shuffled Fairy: Getting lunch at White Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46005}
        checkType="Fairy"
        name="Shuffled Fairy: Boulder behind the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46006}
        checkType="Fairy"
        name="Shuffled Fairy: At the Warp 5 pillar"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46007}
        checkType="Fairy"
        name="Shuffled Fairy: Inside the giant boulder room"
        region="Crystal Caves Main"
        canGetLogic={((fishingRod === 0 ? hasCharge : hasPunch) || wallsAlreadyPunched) && isBreathing.in}
        canGetBreak={((fishingRod === 0 ? hasCharge : hasPunch) || wallsAlreadyPunched) || wallsAlreadyPunched) && isBreathing.out}
      />
      <CavesCheck
        id={46008}
        checkType="Fairy"
        name="Shuffled Fairy: Tiny's bonus cave"
        region="Crystal Caves Main"
        canGetLogic={canReachBonusCave.in && hasCam}
        canGetBreak={canReachBonusCave.out && hasCam}
      />
      <CavesCheck
        id={46011}
        checkType="Fairy"
        name="Shuffled Fairy: In the Blueprint cave"
        region="Crystal Caves Main"
        canGetLogic={canReachBlueprintCave.in && hasCam}
        canGetBreak={canReachBlueprintCave.out && hasCam}
      />
      <CavesCheck
        id={46015}
        checkType="Fairy"
        name="Shuffled Fairy: Inside the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={canDoIceCastle.in && hasCam}
        canGetBreak={canDoIceCastle.out && hasCam}
      />
    </FairyPool>
  )
}

const MainFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default MainFairies
