import KasplatPool from '@renderer/components/pools/Kasplats'
import CentralKasplats from './Central'
import Area1Kasplats from './Area1'
import Area2Kasplats from './Area2'
import Area3Kasplats from './Area3'

const ShuffledKasplats: React.FC = () => {
  return (
    <KasplatPool>
    <CentralKasplats />
    <Area1Kasplats />
    <Area2Kasplats />
    <Area3Kasplats />
      <ForestCheck
        id={55001}
        checkType="Kasplat"
        name="Shuffled Kasplat: Diddy's Vanilla Location (halfway up the Giant Shroom)"
        region="Inside the Giant Mushroom"
        canGetLogic={diddyVanillaKasplat.in}
        canGetBreak={diddyVanillaKasplat.out}
      />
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

export default ShuffledKasplats
