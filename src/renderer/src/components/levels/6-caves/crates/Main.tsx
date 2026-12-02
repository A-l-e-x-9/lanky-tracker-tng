import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing, useCavesPillar, useLankyCastleGb, useTinyCaveGb, useIceWalls, useCavesMiniFunky } from '@renderer/hooks/caves'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useRocket, useTwirl, useDk, useBalloon, useHighGrab, usePunch, useCharge, useChunky, useBarrel } from '@renderer/hooks/kongs'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const hasJetbarrel = useRocket()
const isHinaKagiyama = useTwirl()
const hasDK = useDk()
const canDoLankyKasplat = useCavesPillar()
const canDoIceCastle = useLankyCastleGb()
const hasBalloon = useBalloon()
const canHighGrab = useHighGrab()
const canDoShrinkGB = useTinyCaveGb()
const canReachWarp4 = useCavesMiniFunky()
const hasPunch = usePunch()
const hasCharge = useCharge()
const hasChunky = useChunky()
const hasBarrels = useBarrel()
const canGetPastIceWalls = useIceWalls()
const boulderSwitchsanity = useDonkStore(useShallow((state) => state.switchsanitySwitches.cavesBoulder))
const snideSwitchsanity = useDonkStore(useShallow((state) => state.switchsanitySwitches.cavesSnide))
const [didCheck] = useDonkStore(useShallow((state) => [state.checks]))
  return (
    <CratePool>
      <CavesCheck
        id={26008}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In Tiny's Mini Monkey cave near Cranky's"
        region="Crystal Caves Main"
        canGetLogic={canDoShrinkGB.in}
        canGetBreak={canDoShrinkGB.out}
      />
      <CavesCheck
        id={26009}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near ice wall to big boulder"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26010}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In giant boulder room"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && ((boulderSwitchsanity === 0 ? hasCharge : hasPunch) || canGetPastIceWalls)}
        canGetBreak={isBreathing.out && ((boulderSwitchsanity === 0 ? hasCharge : hasPunch) || canGetPastIceWalls)}
      />
      <CavesCheck
        id={26012}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: A yellow rock below the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26013}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: A blue rock below the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26014}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Tag Barrel at the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26015}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26016}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: On top of the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={hasBalloon}
        canGetBreak={canHighGrab}
      />
      <CavesCheck
        id={26017}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the small boulder"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26018}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near ice wall to Snide's"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26019}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Snide's"
        region="Crystal Caves Main"
        canGetLogic={(snideSwitchsanity === 0 ? hasCharge : hasPunch) || canGetPastIceWalls}
      />
      <CavesCheck
        id={26021}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near vanilla level entrance"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26022}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near starting Gorilla Gone room"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26023}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In starting Gorilla Gone room"
        region="Crystal Caves Main"
        canGetLogic={hasChunky && hasBarrels}
      />
      <CavesCheck
        id={26024}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Lanky's Kasplat"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26025}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Funky's"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26026}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Funky's, under Jetbarrel"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26027}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the Warp 4/Monkeyport cave"
        region="Crystal Caves Main"
        canGetLogic={canReachWarp4.in}
        canGetBreak={canReachWarp4.out}
      />
      <CavesCheck
        id={26040}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 1 at level start"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26042}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 2 at level start"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26045}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 3 from Tiny's Mini room"
        region="Crystal Caves Main"
        canGetLogic={didCheck[6030]}
      />
      <CavesCheck
        id={26046}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 4 on spire near Cranky's"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && (hasDK || hasJetbarrel || isHinaKagiyama)}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26047}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 4, near Funky's"
        region="Crystal Caves Main"
        canGetLogic={canReachWarp4.in}
        canGetBreak={canReachWarp4.out}
      />
      <CavesCheck
        id={26049}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 5, near Funky's"
        region="Crystal Caves Main"
        canGetLogic={canDoLankyKasplat.in}
        canGetBreak={canDoLankyKasplat.out}
      />
      <CavesCheck
        id={26059}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Ice Castle, left"
        region="Crystal Caves Main"
        canGetLogic={canDoIceCastle.in}
        canGetBreak={canDoIceCastle.out}
      />
      <CavesCheck
        id={26060}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Ice Castle, right"
        region="Crystal Caves Main"
        canGetLogic={canDoIceCastle.in}
        canGetBreak={canDoIceCastle.out}
      />
    </CratePool>
  )
}

const MainCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default MainCrates
