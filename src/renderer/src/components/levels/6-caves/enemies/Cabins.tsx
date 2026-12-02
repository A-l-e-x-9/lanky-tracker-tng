import DropPool from '@renderer/components/pools/Drops'
import { useCavesLankyCabinSpecial, usePlayCaves } from '@renderer/hooks/caves'
import { useDefeatToughEnemy, useDefeatZinger } from '@renderer/hooks/enemies'
import { useAnyKong } from '@renderer/hooks/kongs'
import { useAngryCaves } from '@renderer/hooks/settings'
import CavesCheck from '../check'

const CabinsEnemies: React.FC = () => {
  const inStage = usePlayCaves()
  const angery = useAngryCaves()
  const lankyCabin = useCavesLankyCabinSpecial()
  const anyKong = useAnyKong()
  const zinger = useDefeatZinger()
  const kosha = useDefeatToughEnemy()
  return (
    <DropPool>
      <CavesCheck
        id={6302}
        checkType="Enemy"
        name="Enemy Outside 5 Door Cabin"
        region="Caves Cabins"
        canGetLogic={inStage.in && !angery && zinger.in}
        canGetBreak={(inStage.out || angery) && zinger.out}
      />
      <CavesCheck
        id={6303}
        checkType="Enemy"
        name="Enemy Outside Lanky's Cabin"
        region="Caves Cabins"
        canGetLogic={inStage.in && !angery && anyKong && zinger.in}
        canGetBreak={(inStage.out || angery) && anyKong && zinger.out}
      />
      <CavesCheck
        id={6307}
        checkType="Enemy"
        name="Enemy at Headphones Below Lanky's Cabin"
        region="Caves Cabins"
        canGetLogic={inStage.in && !angery && anyKong && kosha}
        canGetBreak={(inStage.out || angery) && anyKong && kosha}
      />
      <CavesCheck
        id={6317}
        checkType="Enemy"
        name="Enemy Inside Lanky Cabin, Near the Pad and Barrel"
        region="Caves Cabins"
        canGetLogic={lankyCabin.in && kosha}
        canGetBreak={lankyCabin.out && kosha}
      />
    </DropPool>
  )
}

export default CabinsEnemies

/*Major Alex edit: According to the Plandomizer, this enemy is not eligible for Dropsanity. Not sure I buy that, so keeping it here for posterity instead of outright deleting the entry.
      <CavesCheck
        id={6318}
        checkType="Enemy"
        name="Caves Enemy: Lanky Cabin Inside Near Switch"
        region="Caves Cabins"
        canGetLogic={lankyCabin.in && kosha}
        canGetBreak={lankyCabin.out && kosha}
      />*/
