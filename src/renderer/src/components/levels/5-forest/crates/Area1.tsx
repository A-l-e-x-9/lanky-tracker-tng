import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing, useArena, useForestBean, useForestDay, useForestNight, useForestMushroomRoof, useForestOwl, useForestMushroomTop, useTinyAntGb, useSlamForest, useForestBarn, useForestSpiderBoss, useLankyMushGb } from '@renderer/hooks/forest'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useTwirl, useClimbing, useRocket, useChunky, useBalloon, useDiddy, usePunch, useDk } from '@renderer/hooks/kongs'
import ForestCheck from '../check'
import CentralCrates from './Central'
import Area1Crates from './Area1'
import Area2Crates from './Area2'
import Area3Crates from './Area3'
import MushInteriorCrates from './Area3Inside'
import Area4Crates from './Area4'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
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
  return (
    <CratePool>
      <ForestCheck
        id={25002}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Where the infamous Dirt Patch is"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25007}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Snide's"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in}
        canGetBreak={isBreathing.out && isHinaKagiyama}
      />
      <ForestCheck
        id={25008}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Crate 1 (behind Diddy's barn)"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25009}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: To the left of Diddy's barn"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25010}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Next to the pad to get into Diddy's barn"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25011}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind Lanky's attic"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25012}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Area 1's Tag Barrel"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25013}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Chunky's well exit"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25014}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Diddy's winch"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25015}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the door to the back of the main mill"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25016}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Next to the output area for DK's conveyor GB"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={25017}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: En route to Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={25018}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Crate 2 (right of Thornvine)"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={25019}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Far right of Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={25020}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={25021}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Far left of Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={25022}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={25043}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Top of the mill"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && (hasBalloon || hasClimbing)}
        canGetBreak={isBreathing.out && (hasBalloon || hasClimbing)}
      />
      <ForestCheck
        id={25055}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Back of the winch room"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && hasClimbing && hasDiddy && hasSlam && isNight.in}
        canGetBreak={isBreathing.out && hasClimbing && hasDiddy && hasSlam && isNight.out}
      />
      <ForestCheck
        id={25056}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Thornvine"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in}
        canGetBreak={isBreathing.out && isNight.out}
      />
      <ForestCheck
        id={25057}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside Thornvine, entrance"
        region="Forest Area 1"
        canGetLogic={canGetInThornvine.in}
        canGetBreak={canGetInThornvine.out}
      />
      <ForestCheck
        id={25058}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside Thornvine, near ladder"
        region="Forest Area 1"
        canGetLogic={canGetInThornvine.in}
        canGetBreak={canGetInThornvine.out}
      />
      <ForestCheck
        id={25059}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside Thornvine, next to ladder"
        region="Forest Area 1"
        canGetLogic={canGetInThornvine.in}
        canGetBreak={canGetInThornvine.out}
      />
      <ForestCheck
        id={25060}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Crate 4 (inside Thornvine, back left)"
        region="Forest Area 1"
        canGetLogic={canGetInThornvine.in}
        canGetBreak={canGetInThornvine.out}
      />
      <ForestCheck
        id={25061}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside front mill, at the conveyors"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in}
        canGetBreak={isBreathing.out && canReachSpiderBoss.out}
      />
      <ForestCheck
        id={25062}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside front mill, at Tiny's barrel"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in}
        canGetBreak={isBreathing.out && canReachSpiderBoss.out}
      />
      <ForestCheck
        id={25063}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside front mill, near the lever cage"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in}
        canGetBreak={isBreathing.out && canReachSpiderBoss.out}
      />
      <ForestCheck
        id={25064}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside back mill, where Chunky's coins are in vanilla"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in && hasPrimatePunch}
        canGetBreak={isBreathing.out && canReachSpiderBoss.out}
      />
      <ForestCheck
        id={25072}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near a box in Lanky's attic"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && (hasClimbing || hasBalloon) && isNight.in}
        canGetBreak={isBreathing.out && (hasClimbing || hasBalloon) && isNight.out}
      />
      <ForestCheck
        id={25076}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near thatching in the mill back"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in && hasPrimatePunch}
        canGetBreak={canReachSpiderBoss.out}
      />
      <ForestCheck
        id={25077}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Back of the Spider's room"
        region="Forest Area 1"
        canGetLogic={canReachSpiderBoss.in}
        canGetBreak={canReachSpiderBoss.out}
      />
    </CratePool>
  )
}

const Area1Crates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default Area1Crates
