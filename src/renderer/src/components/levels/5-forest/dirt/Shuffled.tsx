import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt, useForestOwl, useForestMushroomTop, useTinyAntGb, useSlamForest, useLankyMushGb } from '@renderer/hooks/forest'
import { useShockwave, useTwirl, useRocket, useChunky, useDk } from '@renderer/hooks/kongs'
import ForestCheck from '../check'
import CentralDirt from './Central'
import Area1Dirt from './Area1'
import Area2Dirt from './Area2'
import Area3Dirt from './Area3'
import MushInteriorDirt from './Area3Inside'
import Area4Dirt from './Area4'

const ShuffledDirt: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const isHinaKagiyama = useTwirl()
const hasJetbarrel = useRocket()
const hasChunky = useChunky()
const canReachArea4 = useForestOwl()
const canGetNearTopOfShroom = useForestMushroomTop()
const canReachStump = useTinyAntGb()
const hasSlam = useSlamForest()
const hasDK = useDk()
const canReachLankysShroomTopGBs = useLankyMushGb()
  return (
    <RainbowCoinPool>
      <CentralDirt />
      <Area1Dirt />
      <Area2Dirt />
      <Area3Dirt />
      <MushInteriorDirt />
      <Area4Dirt />
      <ForestCheck
        id={35035}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind the Rabbit"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasShockwave}
        canGetBreak={canReachArea4.out && hasShockwave}
      />
      <ForestCheck
        id={35036}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Next to the Rabbit's house"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasShockwave}
        canGetBreak={canReachArea4.out && hasShockwave}
      />
      <ForestCheck
        id={35037}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Under the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasShockwave}
        canGetBreak={canReachArea4.out && hasShockwave}
      />
      <ForestCheck
        id={35038}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Also under the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasShockwave}
        canGetBreak={canReachArea4.out && hasShockwave}
      />
      <ForestCheck
        id={35039}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasShockwave}
        canGetBreak={canReachArea4.out && hasShockwave}
      />
      <ForestCheck
        id={35040}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the big tree's Jetbarrel"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasShockwave}
        canGetBreak={canReachArea4.out && hasShockwave}
      />
      <ForestCheck
        id={35042}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Top of the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasJetbarrel && hasShockwave}
        canGetBreak={canReachArea4.out && hasJetbarrel && hasShockwave}
      />
      <ForestCheck
        id={35051}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 4, at the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasShockwave}
        canGetBreak={canReachArea4.out && hasShockwave}
      />
      <ForestCheck
        id={35054}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside the tree stump"
        region="Forest Area 4"
        canGetLogic={canReachStump.in && hasShockwave}
        canGetBreak={canReachStump.out && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

export default ShuffledDirt
