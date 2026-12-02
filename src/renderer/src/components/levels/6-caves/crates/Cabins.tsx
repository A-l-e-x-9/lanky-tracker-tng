import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing, useDkRotateGb, useChunkyCabinGb } from '@renderer/hooks/caves'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useBongos, useGuitar, useSax, useTriangle, useBalloon, useTrombone, useRocket } from '@renderer/hooks/kongs'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const hasBongoes = useBongos()
const hasGuitar = useGuitar()
const canReachVanillaArena = useDkRotateGb()
const hasSax = useSax()
const canDoChunky5DC = useChunkyCabinGb()
const hasTriangle = useTriangle()
const hasBalloon = useBalloon()
const hasTrombone = useTrombone()
const hasJetbarrel = useRocket()
  return (
    <CratePool>
      <CavesCheck
        id={26000}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside DK's rotating cabin"
        region="Caves Cabins"
        canGetLogic={canReachVanillaArena.in}
        canGetBreak={canReachVanillaArena.out}
      />
      <CavesCheck
        id={26028}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the headphones"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26029}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Ledge near headphones"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26030}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Lanky's cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26031}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Left of the rotating cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26032}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Next to the rotating cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26033}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Right of the rotating cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26035}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near cabin area Jetbarrel"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26036}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Tiny's 5DC room"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26037}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near 5DC Tag Barrel"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26038}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Diddy's upper 5DC room"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26039}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Also near Diddy's upper 5DC room, closer to door"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26043}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 2 at DK's rotating cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26048}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 5 at 5DC"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26054}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Opposite DK's 5DC room entrance"
        region="Caves Cabins"
        canGetLogic={isBreathing.in && hasBongoes}
        canGetBreak={isBreathing.out && hasBongoes}
      />
      <CavesCheck
        id={26055}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the back left corner of Chunky's 5DC room"
        region="Caves Cabins"
        canGetLogic={canDoChunky5DC.in}
        canGetBreak={hasTriangle}
      />
      <CavesCheck
        id={26056}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside Tiny's 5DC room"
        region="Caves Cabins"
        canGetLogic={hasSax}
      />
      <CavesCheck
        id={26057}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside Diddy's upper 5DC room"
        region="Caves Cabins"
        canGetLogic={isBreathing.in && hasGuitar}
        canGetBreak={isBreathing.out && hasGuitar}
      />
      <CavesCheck
        id={26058}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Called to the carpet of Lanky's cabin"
        region="Caves Cabins"
        canGetLogic={hasBalloon && hasTrombone}
        canGetBreak={hasJetbarrel && hasTrombone}
      />
    </CratePool>
  )
}

const CabinCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default CabinCrates
