import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt, useArena, useForestMushroomRoof, useForestMushroomTop } from '@renderer/hooks/forest'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useTwirl, useClimbing, useRocket, useChunky, useShockwave } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const canReachVanillaArena = useArena()
const isHinaKagiyama = useTwirl()
const hasClimbing = useClimbing()
const hasJetbarrel = useRocket()
const hasChunky = useChunky()
const canReachTopOfShroom = useForestMushroomRoof()
const canGetNearTopOfShroom = useForestMushroomTop()
  return (
    <RainbowCoinPool>
      <ForestCheck
        id={35000}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Just under the top of the Giant Mushroom"
        region="Forest Area 3"
        canGetLogic={canReachVanillaArena.in && hasShockwave}
        canGetBreak={canReachVanillaArena.out && hasShockwave}
      />
      <ForestCheck
        id={35029}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the Giant Mushroom"
        region="Forest Area 3"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35031}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At the ladder to DK's Baboon Blast pad"
        region="Forest Area 3"
        canGetLogic={isBreathing.in && (hasClimbing || hasJetbarrel)}
        canGetBreak={isBreathing.out && (hasChunky || isHinaKagiyama)}
      />
      <ForestCheck
        id={35032}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near DK's Baboon Blast pad"
        region="Forest Area 3"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out && hasJetbarrel}
      />
      <ForestCheck
        id={35033}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Above ladder past DK's Baboon Blast pad"
        region="Forest Area 3"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out && hasJetbarrel}
      />
      <ForestCheck
        id={35034}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Top of the Giant Mushroom"
        region="Forest Area 3"
        canGetLogic={canReachTopOfShroom.in && hasShockwave}
        canGetBreak={canReachTopOfShroom.out && hasShockwave}
      />
      <ForestCheck
        id={35049}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 3, bottom of the Giant Mushroom"
        region="Forest Area 3"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35052}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 5, bottom of the Giant Mushroom"
        region="Forest Area 3"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35053}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 5, top of the Giant Mushroom"
        region="Forest Area 3"
        canGetLogic={canGetNearTopOfShroom.in && hasShockwave}
        canGetBreak={canGetNearTopOfShroom.out && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const Area3Dirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default Area3Dirt
