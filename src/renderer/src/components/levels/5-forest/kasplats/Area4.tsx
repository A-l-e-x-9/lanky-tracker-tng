import KasplatPool from '@renderer/components/pools/Kasplats'
import { useOwlKasplat, useForestOwl } from '@renderer/hooks/forest'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const lankyVanillaKasplat = useOwlKasplat()
const canReachArea4 = useForestOwl()
  return (
    <KasplatPool>
      <ForestCheck
        id={55002}
        checkType="Kasplat"
        name="Shuffled Kasplat: Lanky's Vanilla Location (inside the giant tree)"
        region="Forest Area 4"
        canGetLogic={lankyVanillaKasplat.in}
        canGetBreak={lankyVanillaKasplat.out}
      />
      <ForestCheck
        id={55009}
        checkType="Kasplat"
        name="Shuffled Kasplat: Killing the Wabbit"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={55010}
        checkType="Kasplat"
        name="Shuffled Kasplat: Frolicking with the Zingers"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
    </KasplatPool>
  )
}

const Area4Kasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default Area4Kasplats
