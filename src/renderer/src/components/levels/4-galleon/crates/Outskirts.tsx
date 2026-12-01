import CratePool from '@renderer/components/pools/Crates'
import { useGalleonOutskirts, useLanky2DoorShipGb } from '@renderer/hooks/galleon'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useDive, useLanky } from '@renderer/hooks/kongs'
import GalleonCheck from '../check'

const Shuffled: React.FC = () => {
const canReachShipyard = useGalleonOutskirts()
const hasDiving = useDive()
const hasLanky = useLanky()
const canReachLankys2DS = useLanky2DoorShipGb()
  return (
    <CratePool>
      <GalleonCheck
        id={24002}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Crate (near Funky's)"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in}
        canGetBreak={canReachShipyard.out}
      />
      <GalleonCheck
        id={24013}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In a chest in Lanky's 2DS"
        region="Shipyard Outskirts"
        canGetLogic={canReachLankys2DS.in}
        canGetBreak={canReachLankys2DS.out}
      />
      <GalleonCheck
        id={24026}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: On top of Tiny's foghorn"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in && hasLanky && hasDiving.in}
        canGetBreak={canReachShipyard.out && hasLanky && hasDiving.out}
      />
      <GalleonCheck
        id={24027}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: On the bottom, around the 5DS, in a shipwreck that has no vanilla bananas"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in && hasLanky && hasDiving.in}
        canGetBreak={canReachShipyard.out && hasLanky && hasDiving.out}
      />
      <GalleonCheck
        id={24028}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Bottom of the &quot;cactus&quot;"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in && hasLanky && hasDiving.in}
        canGetBreak={canReachShipyard.out && hasLanky && hasDiving.out}
      />
      <GalleonCheck
        id={24029}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: At the grate the Mechfish comes out of"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in && hasLanky && hasDiving.in}
        canGetBreak={canReachShipyard.out && hasLanky && hasDiving.out}
      />
      <GalleonCheck
        id={24035}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 2, near the 2DS"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in}
        canGetBreak={canReachShipyard.out}
      />
      <GalleonCheck
        id={24038}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 4, in the shipyard"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in}
        canGetBreak={canReachShipyard.out}
      />
      <GalleonCheck
        id={24041}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 5, in the shipyard"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in}
        canGetBreak={canReachShipyard.out}
      />
    </CratePool>
  )
}

const OutskirtCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default OutskirtCrates
