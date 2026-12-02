import BalloonPool from '@renderer/components/pools/Balloons'
import ForestCheck from '../check'
import { usePlayForest, useForestDay, useForestNight, useFrontMillPortal, useSlamForest, useDaySwitch, useNightSwitch } from '@renderer/hooks/forest'
import { useCoconut, useSlam, usePeanut, useClimbing, useFeather } from '@renderer/hooks/kongs'

export const Area1: React.FC = () => {
const isBreathing = usePlayForest()
const hasCoconuts = useCoconut()
const isDay = useForestDay() && useDaySwitch()
const isNight = useForestNight() && useNightSwitch()
const hasFrontMillDKPortal = useFrontMillPortal()
const canSlamBox = useSlam()          //have to do this stupid bullshit
const canSlamSwitch = useSlamForest() //to account for the possibility of you having Forest's slam level set to "No Slam" in Front Mill
const hasPeanuts = usePeanut()
const hasClimbing = useClimbing()
const hasFeathers = useFeather()
  return (
    <BalloonPool>
      <ForestCheck
        id={56900}
        checkType="Balloon"
        name="DK's balloon behind Diddy's Attic"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && hasCoconuts}
        canGetBreak={isBreathing.out && hasCoconuts}
      />
      <ForestCheck
        id={56901}
        checkType="Balloon"
        name="DK's balloon in the Front Mill's lever room"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && (isDay.in || hasFrontMillDKPortal) && canSlamBox && canSlamSwitch && hasCoconuts}
        canGetBreak={isBreathing.out && (isDay.out || hasFrontMillDKPortal) && canSlamBox && canSlamSwitch && hasCoconuts}
      />
      <ForestCheck
        id={56902}
        checkType="Balloon"
        name="Diddy's balloon in front of Snide's"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && hasPeanuts}
        canGetBreak={isBreathing.out && hasPeanuts}
      />
      <ForestCheck
        id={56903}
        checkType="Balloon"
        name="Diddy's balloon in the Winch Room"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in && hasClimbing && canSlamSwitch && hasPeanuts}
        canGetBreak={isBreathing.out && isNight.out && hasClimbing && canSlamSwitch && hasPeanuts}
      />
      <ForestCheck
        id={56907}
        checkType="Balloon"
        name="Tiny's balloon behind Thornvine Barn"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isNight.in && hasFeathers}
        canGetBreak={isBreathing.out && isNight.out && hasFeathers}
      />
    </BalloonPool>
  )
}

export default Area1
