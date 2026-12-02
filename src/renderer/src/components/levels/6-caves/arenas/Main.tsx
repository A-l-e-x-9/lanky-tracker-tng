import ArenaPool from '@renderer/components/pools/Arenas'
import { useGeneralThing, useTinyCaveGb, useLankyCastleGb, useIceWalls, useCavesMiniFunky, useCavesPillar } from '@renderer/hooks/caves'
import { useShuffledArenas } from '@renderer/hooks/settings'
import { useBalloon, useHighGrab, useDk, useRocket, useTwirl, usePunch, useChunky, useBarrel } from '@renderer/hooks/kongs'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canDoShrinkGB = useTinyCaveGb()
const hasBalloon = useBalloon()
const canHighGrab = useHighGrab()
const hasDK = useDk()
const hasJetbarrel = useRocket()
const isHinaKagiyama = useTwirl()
const canDoIceCastle = useLankyCastleGb()
const hasPunch = usePunch()
const canGetPastIceWalls = useIceWalls()
const hasChunky = useChunky()
const hasBarrels = useBarrel()
const canReachWarp4 = useCavesMiniFunky()
const canDoLankyKasplat = useCavesPillar()
  return (
    <ArenaPool>
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: On top of the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && hasBalloon}
        canGetBreak={isBreathing.out && canHighGrab}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 3 from Tiny's Mini room"
        region="Crystal Caves Main"
        canGetLogic={canDoShrinkGB.in}
        canGetBreak={canDoShrinkGB.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near ice wall to big boulder"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: In front of Cranky's"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: A yellow rock below the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: A blue rock below the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Tag Barrel at the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the small boulder"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near ice wall to Snide's"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near vanilla level entrance"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near starting Gorilla Gone room"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Lanky's Kasplat"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Funky's"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Funky's, under Jetbarrel"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 1 at level start"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 2 at level start"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 4 on spire near Cranky's"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && (hasDK || hasJetbarrel || isHinaKagiyama)}
        canGetBreak={isBreathing.out && (hasDK || hasJetbarrel || isHinaKagiyama)}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Ice Castle, left"
        region="Crystal Caves Main"
        canGetLogic={canDoIceCastle.in}
        canGetBreak={canDoIceCastle.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Ice Castle, right"
        region="Crystal Caves Main"
        canGetLogic={canDoIceCastle.in}
        canGetBreak={canDoIceCastle.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: In Tiny's Mini Monkey cave near Cranky's"
        region="Crystal Caves Main"
        canGetLogic={canDoShrinkGB.in}
        canGetBreak={canDoShrinkGB.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: In giant boulder room"
        region="Crystal Caves Main"
        canGetLogic={hasPunch || canGetPastIceWalls}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Snide's"
        region="Crystal Caves Main"
        canGetLogic={hasPunch || canGetPastIceWalls}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Under the small boulder"
        region="Crystal Caves Main"
        canGetLogic={hasChunky && hasBarrels}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: In starting Gorilla Gone room"
        region="Crystal Caves Main"
        canGetLogic={hasChunky && hasBarrels}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: In the Warp 4/Monkeyport cave"
        region="Crystal Caves Main"
        canGetLogic={canReachWarp4.in}
        canGetBreak={canReachWarp4.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 4, near Funky's"
        region="Crystal Caves Main"
        canGetLogic={canReachWarp4.in}
        canGetBreak={canReachWarp4.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 5, near Funky's"
        region="Crystal Caves Main"
        canGetLogic={canDoLankyKasplat.in}
        canGetBreak={canDoLankyKasplat.out}
      />
    </ArenaPool>
  )
}

const MainArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default MainArenas
