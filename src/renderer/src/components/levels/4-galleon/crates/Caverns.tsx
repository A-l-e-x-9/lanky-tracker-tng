import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing, useGalleonCavernTop, useArena, useGalleonCannon } from '@renderer/hooks/galleon'
import { useShuffleCrates } from '@renderer/hooks/settings'
import GalleonCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canReachTinysKasplat = useGalleonCavernTop()
const canReachVanillaArena = useArena()
const canReachCannonGame = useGalleonCannon()
  return (
    <CratePool>
      <GalleonCheck
        id={24000}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Under Cranky's"
        region="Galleon Caves"
        canGetLogic={canReachVanillaArena.in}
        canGetBreak={canReachVanillaArena.out}
      />
      <GalleonCheck
        id={24003}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In front of the cannonball"
        region="Galleon Caves"
        canGetLogic={canReachCannonGame.in}
        canGetBreak={canReachCannonGame.out}
      />
      <GalleonCheck
        id={24004}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind the cannonball"
        region="Galleon Caves"
        canGetLogic={canReachCannonGame.in}
        canGetBreak={canReachCannonGame.out}
      />
      <GalleonCheck
        id={24005}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Next to the cannon"
        region="Galleon Caves"
        canGetLogic={canReachCannonGame.in}
        canGetBreak={canReachCannonGame.out}
      />
      <GalleonCheck
        id={24006}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: 4-way tunnel intersection"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24007}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Tunnel to Chunky's chests, far"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24008}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Tunnel to Chunky's chests, close"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24009}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Tunnel to Chunky's chests, alcove"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24010}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: At Chunky's chests"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24011}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind Chunky's GB chest"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24012}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind the cannon wreck"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24014}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Left of Cranky's"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24015}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In front of Cranky's"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24016}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near vanilla Warp 3 in the cave"
        region="Galleon Caves"
        canGetLogic={canReachTinysKasplat.in}
        canGetBreak={canReachTinysKasplat.out}
      />
      <GalleonCheck
        id={24032}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 1, in the cave"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24034}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 2, in the cave"
        region="Galleon Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <GalleonCheck
        id={24036}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 3, in the cave"
        region="Galleon Caves"
        canGetLogic={canReachTinysKasplat.in}
        canGetBreak={canReachTinysKasplat.out}
      />
    </CratePool>
  )
}

const CavernCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default CavernCrates
