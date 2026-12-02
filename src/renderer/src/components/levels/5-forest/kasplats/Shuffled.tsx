import KasplatPool from '@renderer/components/pools/Kasplats'
import CentralKasplats from './Central'
import Area1Kasplats from './Area1'
import Area2Kasplats from './Area2'
import Area3Kasplats from './Area3'
import MushInteriorKasplats from './Area3Inside'

const ShuffledKasplats: React.FC = () => {
  return (
    <KasplatPool>
    <CentralKasplats />
    <Area1Kasplats />
    <Area2Kasplats />
    <Area3Kasplats />
    <MushInteriorKasplats />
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

export default ShuffledKasplats
