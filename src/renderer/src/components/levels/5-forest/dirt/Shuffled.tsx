import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt, useArena, useForestBean, useForestDay, useForestNight, useForestMushroomRoof, useForestOwl, useForestMushroomTop, useTinyAntGb, useSlamForest, useForestBarn, useForestSpiderBoss, useLankyMushGb, useBeanDirt } from '@renderer/hooks/forest'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useShockwave, useTwirl, useClimbing, useRocket, useChunky, useBalloon, useDiddy, usePunch, useDk } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const canReachVanillaArena = useArena()
const canPlantBean = useForestBean()
const isDay = useForestDay()
const isNight = useForestNight()
const isHinaKagiyama = useTwirl()
const hasClimbing = useClimbing()
const hasJetbarrel = useRocket()
const hasChunky = useChunky()
const canReachTopOfShroom = useForestMushroomRoof()
const canReachArea4 = useForestOwl()
const hasBalloon = useBalloon()
const canGetNearTopOfShroom = useForestMushroomTop()
const canReachStump = useTinyAntGb()
const hasDiddy = useDiddy()
const hasSlam = useSlamForest()
const canGetInThornvine = useForestBarn()
const canReachSpiderBoss = useForestSpiderBoss()
const hasPrimatePunch = usePunch()
const hasDK = useDk()
const canReachLankysShroomTopGBs = useLankyMushGb()
const canDoVanillaDirt1 = useBeanDirt()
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
        id={35001}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Dirt 1 (in front of where The Bean™ is planted)"
        region="Forest Area 2"
        canGetLogic={canDoVanillaDirt1.in}
        canGetBreak={canDoVanillaDirt1.out}
      />
      <ForestCheck
        id={35023}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Area 2's Troff 'n' Scoff"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && isNight.in && hasShockwave}
        canGetBreak={canPlantBean.out && isNight.out && hasShockwave}
      />
      <ForestCheck
        id={35024}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On the field where the Apple and Tomatoes are"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
      <ForestCheck
        id={35025}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Funky's"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
      <ForestCheck
        id={35026}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near entrance to Area 2"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
      <ForestCheck
        id={35027}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the Beanstalk's field"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
      <ForestCheck
        id={35028}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Area 2's Tiny Kong barrel"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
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
        id={35047}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 2, at Funky's"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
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
        id={35051}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 4, at the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasShockwave}
        canGetBreak={canReachArea4.out && hasShockwave}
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
      <ForestCheck
        id={35054}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside the tree stump"
        region="Forest Area 4"
        canGetLogic={canReachStump.in && hasShockwave}
        canGetBreak={canReachStump.out && hasShockwave}
      />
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

const ShuffledDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default ShuffledDirt
