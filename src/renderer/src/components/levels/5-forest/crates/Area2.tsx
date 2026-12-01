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
        id={25001}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In front of where The Bean™ is planted"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={25023}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Area 2's Troff 'n' Scoff"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && isNight.in}
        canGetBreak={canPlantBean.out && isNight.out}
      />
      <ForestCheck
        id={25024}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: On the field where the Apple and Tomatoes are"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={25025}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Funky's"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={25026}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near entrance to Area 2"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={25027}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the Beanstalk's field"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={25028}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Area 2's Tiny Kong barrel"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
    </CratePool>
  )
}

const Area2Crates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default Area2Crates
