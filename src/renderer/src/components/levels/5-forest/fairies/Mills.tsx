import FairyPool from '@renderer/components/pools/Fairies'
import { useGeneralFairy, useBarnFairy, useRaftersFairy, usePlayForest, useForestDay, useForestNight, useSlamForest, useDaySwitch, useNightSwitch, useForestSpiderBoss } from '@renderer/hooks/forest'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useCamera, useClimbing, useBalloon } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const isBreathing = useGeneralFairy()
  const vanillaFairy1 = useBarnFairy()
  const vanillaFairy2 = useRaftersFairy()
  const isInStage = usePlayForest()
  const hasBalloon = useBalloon()
  const hasClimbing = useClimbing()
  const isDay = useForestDay() && useDaySwitch()
  const isNight = useForestNight() && useNightSwitch()
  const hasSlam = useSlamForest()
  const canReachSpiderBoss = useForestSpiderBoss()
  return (
    <FairyPool>
      <ForestCheck
        id={45000}
        checkType="Fairy"
        name="Shuffled Fairy: Vanilla Location #1 (Thornvine Barn)"
        region="Forest Area 1"
        canGetLogic={vanillaFairy1.in}
        canGetBreak={vanillaFairy1.out}
      />
      <ForestCheck
        id={45001}
        checkType="Fairy"
        name="Shuffled Fairy: Vanilla Location #2 (Diddy's dark room)"
        region="Forest Area 1"
        canGetLogic={vanillaFairy2.in}
        canGetBreak={vanillaFairy2.out}
      />
      <ForestCheck
        id={45005}
        checkType="Fairy"
        name="Shuffled Fairy: Above the main mill"
        region="Forest Area 1"
        canGetLogic={isInStage.in && (hasBalloon || hasClimbing) && hasCam}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={45006}
        checkType="Fairy"
        name="Shuffled Fairy: Troff 'n' Scoff portal behind Thornvine"
        region="Forest Area 1"
        canGetLogic={isNight.in && isBreathing.in}
        canGetBreak={isNight.out && isBreathing.out}
      />
      <ForestCheck
        id={45007}
        checkType="Fairy"
        name="Shuffled Fairy: Above Thornvine path"
        region="Forest Area 1"
        canGetLogic={isNight.in && isBreathing.in}
        canGetBreak={isNight.out && isBreathing.out}
      />
      <ForestCheck
        id={45008}
        checkType="Fairy"
        name="Shuffled Fairy: In the winch room"
        region="Forest Area 1"
        canGetLogic={isInStage.in && isNight.in && hasClimbing && hasSlam && hasCam}
        canGetBreak={isInStage.out && isNight.out && hasClimbing && hasSlam && hasCam}
      />
      <ForestCheck
        id={45009}
        checkType="Fairy"
        name="Shuffled Fairy: In the front mill room"
        region="Forest Area 1"
        canGetLogic={isDay.in && isBreathing.in}
        canGetBreak={isDay.out && isBreathing.out}
      />
      <ForestCheck
        id={45010}
        checkType="Fairy"
        name="Shuffled Fairy: In Lanky's attic"
        region="Forest Area 1"
        canGetLogic={isInStage.in && (hasBalloon || hasClimbing) && isNight.in && hasCam}
        canGetBreak={isInStage.out && (hasBalloon || hasClimbing) && isNight.out && hasCam}
      />
      <ForestCheck
        id={45011}
        checkType="Fairy"
        name="Shuffled Fairy: In the back mill room"
        region="Forest Area 1"
        canGetLogic={canReachSpiderBoss.in && hasCam}
        canGetBreak={canReachSpiderBoss.out && hasCam}
      />
      <ForestCheck
        id={45012}
        checkType="Fairy"
        name="Shuffled Fairy: Not afraid of spiders"
        region="Forest Area 1"
        canGetLogic={canReachSpiderBoss.in && hasCam}
        canGetBreak={canReachSpiderBoss.out && hasCam}
      />
    </FairyPool>
  )
}

const MillsFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default MillsFairies
