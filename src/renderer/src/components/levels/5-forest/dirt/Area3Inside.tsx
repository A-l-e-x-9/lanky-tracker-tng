import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt, useForestMushroomTop, useSlamForest, useLankyMushGb } from '@renderer/hooks/forest'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useTwirl, useChunky, useDk, useShockwave } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const isHinaKagiyama = useTwirl()
const hasChunky = useChunky()
const canGetNearTopOfShroom = useForestMushroomTop()
const hasSlam = useSlamForest()
const hasDK = useDk()
const canReachLankysShroomTopGBs = useLankyMushGb()
  return (
    <RainbowCoinPool>
      <ForestCheck
        id={35065}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At switch to Tiny's Bonus Barrel"
        region="Inside the Giant Mushroom"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35066}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At the gun switches for the Check of Legends"
        region="Inside the Giant Mushroom"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35067}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At the bottom-most Check of Legends Barrel Cannon"
        region="Inside the Giant Mushroom"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35068}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the vines to the Night Door"
        region="Inside the Giant Mushroom"
        canGetLogic={canGetNearTopOfShroom.in && hasShockwave}
        canGetBreak={canGetNearTopOfShroom.out && hasShockwave}
      />
      <ForestCheck
        id={35069}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At the second Check of Legends Barrel Cannon"
        region="Inside the Giant Mushroom"
        canGetLogic={canGetNearTopOfShroom.in && isHinaKagiyama && hasShockwave}
        canGetBreak={canGetNearTopOfShroom.out && hasDK && hasShockwave}
      />
      <ForestCheck
        id={35070}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At the third Check of Legends Barrel Cannon"
        region="Inside the Giant Mushroom"
        canGetLogic={canGetNearTopOfShroom.in && hasShockwave}
        canGetBreak={canGetNearTopOfShroom.out && hasShockwave}
      />
      <ForestCheck
        id={35071}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At top viney platform"
        region="Inside the Giant Mushroom"
        canGetLogic={canGetNearTopOfShroom.in && hasShockwave}
        canGetBreak={canGetNearTopOfShroom.out && hasShockwave}
      />
      <ForestCheck
        id={35073}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Back of Lanky's Zinger room"
        region="Inside the Giant Mushroom"
        canGetLogic={canReachLankysShroomTopGBs.in && hasShockwave}
        canGetBreak={canReachLankysShroomTopGBs.out && hasShockwave}
      />
      <ForestCheck
        id={35074}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Back of Lanky's mushroom slam room"
        region="Inside the Giant Mushroom"
        canGetLogic={canReachLankysShroomTopGBs.in && hasShockwave}
        canGetBreak={canReachLankysShroomTopGBs.out && hasShockwave}
      />
      <ForestCheck
        id={35075}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At Chunky's face puzzle"
        region="Inside the Giant Mushroom"
        canGetLogic={canGetNearTopOfShroom.in && hasChunky && hasSlam && hasShockwave}
        canGetBreak={canGetNearTopOfShroom.out && hasChunky && hasSlam && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const MushInteriorDirt: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default MushInteriorDirt
