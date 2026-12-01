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
        id={25035}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind the Rabbit"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={25036}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Next to the Rabbit's house"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={25037}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Under the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={25038}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Also under the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={25039}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Crate 3 (near the big tree)"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={25040}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the big tree's Jetbarrel"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={25041}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Grass near the big tree's Jetbarrel"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={25042}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Top of the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasJetbarrel}
        canGetBreak={canReachArea4.out && hasJetbarrel}
      />
      <ForestCheck
        id={25051}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 4, at the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={25054}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside the tree stump"
        region="Forest Area 4"
        canGetLogic={canReachStump.in}
        canGetBreak={canReachStump.out}
      />
    </CratePool>
  )
}

const Area4Crates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default Area4Crates
