import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt, useForestDay, useDaySwitch, useForestNight, useNightSwitch, useSlamForest, useForestBarn, useForestSpiderBoss } from '@renderer/hooks/forest'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useShockwave, useTwirl, useClimbing, useBalloon, useDiddy, usePunch } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const isDay = useForestDay() && useDaySwitch()
const isNight = useForestNight() && useNightSwitch()
const isHinaKagiyama = useTwirl()
const hasClimbing = useClimbing()
const hasBalloon = useBalloon()
const hasDiddy = useDiddy()
const hasSlam = useSlamForest()
const canGetInThornvine = useForestBarn()
const canReachSpiderBoss = useForestSpiderBoss()
const hasPrimatePunch = usePunch()
  return (
    <RainbowCoinPool>
      <ForestCheck
        id={35002}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Dirt 2 (the infamous one that took 17 years to find...)"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35007}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Snide's"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in}
        canGetBreak={isBreathing.out && isHinaKagiyama}
      />
      <ForestCheck
        id={35008}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind Diddy's barn"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35009}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: To the left of Diddy's barn"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35010}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Next to the pad to get into Diddy's barn"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35011}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind Lanky's attic"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35012}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Area 1's Tag Barrel"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35013}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Chunky's well exit"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35014}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Diddy's winch"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35015}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the door to the back of the main mill"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35016}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Next to the output area for DK's conveyor GB"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35017}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: En route to Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={35018}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Right of Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={35019}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Far right of Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={35020}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={35021}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Far left of Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={35022}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={35043}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Top of the mill"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && (hasBalloon || hasClimbing)}
        canGetBreak={isBreathing.out && (hasBalloon || hasClimbing)}
      />
      <ForestCheck
        id={35045}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 1, at the mill"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35055}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Back of the winch room"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && hasClimbing && hasDiddy && hasSlam && isNight.in}
        canGetBreak={isBreathing.out && hasClimbing && hasDiddy && hasSlam && isNight.out}
      />
      <ForestCheck
        id={35056}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={35057}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside Thornvine, entrance"
        region="Forest Area 1"
        canGetLogic={canGetInThornvine.in && hasShockwave}
        canGetBreak={canGetInThornvine.out && hasShockwave}
      />
      <ForestCheck
        id={35058}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside Thornvine, near ladder"
        region="Forest Area 1"
        canGetLogic={canGetInThornvine.in && hasShockwave}
        canGetBreak={canGetInThornvine.out && hasShockwave}
      />
      <ForestCheck
        id={35059}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside Thornvine, next to ladder"
        region="Forest Area 1"
        canGetLogic={canGetInThornvine.in && hasShockwave}
        canGetBreak={canGetInThornvine.out && hasShockwave}
      />
      <ForestCheck
        id={35060}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside Thornvine, back left"
        region="Forest Area 1"
        canGetLogic={canGetInThornvine.in && hasShockwave}
        canGetBreak={canGetInThornvine.out && hasShockwave}
      />
      <ForestCheck
        id={35061}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside front mill, at the conveyors"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in}
        canGetBreak={isBreathing.out && canReachSpiderBoss.out}
      />
      <ForestCheck
        id={35062}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside front mill, at Tiny's barrel"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in}
        canGetBreak={isBreathing.out && canReachSpiderBoss.out}
      />
      <ForestCheck
        id={35063}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside front mill, near the lever cage"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in}
        canGetBreak={isBreathing.out && canReachSpiderBoss.out}
      />
      <ForestCheck
        id={35064}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside back mill, where Chunky's coins are in vanilla"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in && hasPrimatePunch}
        canGetBreak={isBreathing.out && canReachSpiderBoss.out}
      />
      <ForestCheck
        id={35072}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near a box in Lanky's attic"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && (hasClimbing || hasBalloon) && isNight.in}
        canGetBreak={isBreathing.out && (hasClimbing || hasBalloon) && isNight.out}
      />
      <ForestCheck
        id={35076}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near thatching in the mill back"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in && hasPrimatePunch}
        canGetBreak={canReachSpiderBoss.out && hasShockwave}
      />
      <ForestCheck
        id={35077}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Back of the Spider's room"
        region="Forest Area 1"
        canGetLogic={canReachSpiderBoss.in && hasShockwave}
        canGetBreak={canReachSpiderBoss.out && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const Area1Dirt: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default Area1Dirt
