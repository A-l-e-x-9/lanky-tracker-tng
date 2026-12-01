import KasplatPool from '@renderer/components/pools/Kasplats'
import CentralKasplats from './Central'
import Area1Kasplats from './Area1'

const ShuffledKasplats: React.FC = () => {
  return (
    <KasplatPool>
    <CentralKasplats />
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
        id={55006}
        checkType="Kasplat"
        name="Shuffled Kasplat: Trying to plant The Bean™"
        region="Forest Area 2"
        canGetLogic={canPlantTheBean.in}
        canGetBreak={canPlantTheBean.out}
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
