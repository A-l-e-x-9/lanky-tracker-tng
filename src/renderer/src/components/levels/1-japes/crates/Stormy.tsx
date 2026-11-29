import CratePool from '@renderer/components/pools/Crates'
import { useShuffleCrates } from '@renderer/hooks/settings'
import JapesCheck from '../check'
import { useJapesKongGates, useJapesRambi, useRambiCrate } from '@renderer/hooks/japes'
import { useStand } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
const canReachStormyZone = useJapesKongGates()
const hasOStand = useStand()
const hasRambi = useJapesRambi()
const canDoVanillaCrate2 = useRambiCrate()
  return (
    <CratePool>
      <JapesCheck
        id={21012}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the vine pit"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in}
        canGetBreak={canReachStormyZone.out}
      />
      <JapesCheck
        id={21013}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the vine pit"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in}
        canGetBreak={canReachStormyZone.out}
      />
      <JapesCheck
        id={21014}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: On Lanky's &quot;useless&quot; slope"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasOStand}
        canGetBreak={canReachStormyZone.out}
      />
      <JapesCheck
        id={21016}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: The Stormy Tunnel's 4-way intersection"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in}
        canGetBreak={canReachStormyZone.out}
      />
      <JapesCheck
        id={21017}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Location 1 (behind Chunky's hut switch)"
        region="Stormy Area"
        canGetLogic={canDoVanillaCrate2.in}
        canGetBreak={canDoVanillaCrate2.out}
      />
      <JapesCheck
        id={21018}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: The Banana Fairy's pool"
        region="Stormy Area"
        canGetLogic={hasRambi.in}
        canGetBreak={hasRambi.out}
      />
      <JapesCheck
        id={21019}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind Lanky's Hut"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in}
        canGetBreak={canReachStormyZone.out}
      />
      <JapesCheck
        id={21020}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind DK's hut"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in}
        canGetBreak={canReachStormyZone.out}
      />
      <JapesCheck
        id={21021}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Rambi's cage"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in}
        canGetBreak={canReachStormyZone.out}
      />
      <JapesCheck
        id={21022}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind Cranky's"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in}
        canGetBreak={canReachStormyZone.out}
      />
      <JapesCheck
        id={21038}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 4, Stormy Tunnel entrance"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in}
        canGetBreak={canReachStormyZone.out}
      />
      <JapesCheck
        id={21039}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 4, in front of Cranky's"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in}
        canGetBreak={canReachStormyZone.out}
      />
    </CratePool>
  )
}

const StormyCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default StormyCrates
