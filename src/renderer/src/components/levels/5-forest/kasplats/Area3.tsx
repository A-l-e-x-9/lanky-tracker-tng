import KasplatPool from '@renderer/components/pools/Kasplats'
import { useGeneralThing, useMushExteriorKasplat, useNightKasplat, useForestMushroomTop, useForestMushroomRoof, useSlamForest } from '@renderer/hooks/forest'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import { useAnyGun, useAnyMusic, useOrange, useDive } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const tinyVanillaKasplat = useMushExteriorKasplat()
const chunkyVanillaKasplat = useNightKasplat()
const isBreathing = useGeneralThing()
const canReachTopOfShroom = useForestMushroomTop()
const canReachLankySwitch = useForestMushroomRoof()
const hasAGun = useAnyGun()
const hasAnInstrument = useAnyMusic()
const hasOranges = useOrange()
const hasDiving = useDive()
  return (
    <KasplatPool>
      <ForestCheck
        id={55003}
        checkType="Kasplat"
        name="Shuffled Kasplat: Tiny's Vanilla Location (halfway up the Giant Shroom, on the outside)"
        region="Forest Area 3"
        canGetLogic={tinyVanillaKasplat.in}
        canGetBreak={tinyVanillaKasplat.out}
      />
      <ForestCheck
        id={55004}
        checkType="Kasplat"
        name="Shuffled Kasplat: Chunky's Vanilla Location (out the Giant Shroom's night door)"
        region="Forest Area 3"
        canGetLogic={chunkyVanillaKasplat.in}
        canGetBreak={chunkyVanillaKasplat.out}
      />
      <ForestCheck
        id={55007}
        checkType="Kasplat"
        name="Shuffled Kasplat: By the Jetbarrel near Cranky's"
        region="Forest Area 3"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={55008}
        checkType="Kasplat"
        name="Shuffled Kasplat: Near the Tag Barrel at the Giant Shroom's top"
        region="Forest Area 3"
        canGetLogic={canReachTopOfShroom.in}
        canGetBreak={canReachTopOfShroom.out}
      />
      <ForestCheck
        id={55013}
        checkType="Kasplat"
        name="Shuffled Kasplat: In the Giant Shroom's moat"
        region="Forest Area 3"
        canGetLogic={isBreathing.in && (hasAGun || hasAnInstrument) && hasDiving.in}
        canGetBreak={isBreathing.out && hasOranges && hasDiving.out}
      />
      <ForestCheck
        id={55014}
        checkType="Kasplat"
        name="Shuffled Kasplat: Lanky switch at the top of the Giant Shroom"
        region="Forest Area 3"
        canGetLogic={canReachLankySwitch.in}
        canGetBreak={canReachLankySwitch.out}
      />
    </KasplatPool>
  )
}

const Area2Kasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default Area2Kasplats
