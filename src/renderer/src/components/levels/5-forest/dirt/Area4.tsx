import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useForestOwl, useTinyAntGb } from '@renderer/hooks/forest'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useShockwave, useRocket } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const hasShockwave = useShockwave()
const hasJetbarrel = useRocket()
const canReachArea4 = useForestOwl()
const canReachStump = useTinyAntGb()
  return (
    <RainbowCoinPool>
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

const Area4Dirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default Area4Dirt
