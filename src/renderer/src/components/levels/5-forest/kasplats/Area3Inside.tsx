import KasplatPool from '@renderer/components/pools/Kasplats'
import { useMushInteriorKasplat, useForestMushroomTop, useLankyMushGb, useSlamForest } from '@renderer/hooks/forest'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import { useChunky } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const diddyVanillaKasplat = useMushInteriorKasplat()
const canReachTopOfShroom = useForestMushroomTop()
const canReachLankyRooms = useLankyMushGb()
const hasChunky = useChunky()
const hasSlam = useSlamForest()
  return (
    <KasplatPool>
      <ForestCheck
        id={55001}
        checkType="Kasplat"
        name="Shuffled Kasplat: Diddy's Vanilla Location (halfway up the Giant Shroom)"
        region="Inside the Giant Mushroom"
        canGetLogic={diddyVanillaKasplat.in}
        canGetBreak={diddyVanillaKasplat.out}
      />
      <ForestCheck
        id={55017}
        checkType="Kasplat"
        name="Shuffled Kasplat: In Lanky's mushroom slam room"
        region="Inside the Giant Mushroom"
        canGetLogic={canReachLankyRooms.in}
        canGetBreak={canReachLankyRooms.out}
      />
      <ForestCheck
        id={55020}
        checkType="Kasplat"
        name="Shuffled Kasplat: In Chunky's face puzzle room"
        region="Inside the Giant Mushroom"
        canGetLogic={canReachTopOfShroom.in && hasChunky && hasSlam}
        canGetBreak={canReachTopOfShroom.out && hasChunky && hasSlam}
      />
    </KasplatPool>
  )
}

const MushInteriorKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default MushInteriorKasplats
