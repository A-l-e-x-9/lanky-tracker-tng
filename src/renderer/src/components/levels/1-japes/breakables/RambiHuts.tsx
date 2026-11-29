import BreakablePool from '@renderer/components/pools/Breakable'
import JapesCheck from '../check'
import { useJapesKongGates, useJapesRambi } from '@renderer/hooks/japes'

const RambiHuts: React.FC = () => {
const canReachStormyZone = useJapesKongGates()
const hasRambi = useJapesRambi()
  return (
    <BreakablePool>
      <JapesCheck
        id={16700}
        checkType="Other Breakable"
        name="DK's Rambi Hut"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasRambi.in}
        canGetBreak={canReachStormyZone.out && hasRambi.out}
      />
      <JapesCheck
        id={16701}
        checkType="Other Breakable"
        name="Diddy's Rambi Hut"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasRambi.in}
        canGetBreak={canReachStormyZone.out && hasRambi.out}
      />
      <JapesCheck
        id={16702}
        checkType="Other Breakable"
        name="Lanky's Rambi Hut"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasRambi.in}
        canGetBreak={canReachStormyZone.out && hasRambi.out}
      />
      <JapesCheck
        id={16703}
        checkType="Other Breakable"
        name="Tiny's Rambi Hut"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasRambi.in}
        canGetBreak={canReachStormyZone.out && hasRambi.out}
      />
    </BreakablePool>
  )
}

export default RambiHuts
