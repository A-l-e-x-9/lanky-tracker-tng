import BreakablePool from '@renderer/components/pools/Breakable'
import { useForestBarn, usePlayForest, useForestDay, useFrontMillPortal, useForestSpiderBoss } from '@renderer/hooks/forest'
import { useSlam, usePunch } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

/*Version 6 of the Randomizer now allows you to have major rewards in miscellaneous breakable stuff, like so:*/
const Area1Boxes: React.FC = () => {
const canGetToThornvine = useForestBarn()
const isBreathing = usePlayForest()
const isDay = useForestDay()
const hasDKPortal = useFrontMillPortal()
const hasAnySlam = useSlam()
const canGetToBackMill = useForestSpiderBoss()
const falconPunch = usePunch()
  return (
    <BreakablePool>
      <ForestCheck
        id={56700}
        checkType="Other Breakable"
        name="? Box in Thornvine Barn containing the switch needed to activate DK's Bonus Barrel"
        region="Forest Area 1"
        canGetLogic={canGetToThornvine.in}
        canGetBreak={canGetToThornvine.out}
      />
      <ForestCheck
        id={56701}
        checkType="Other Breakable"
        name="? Box in Front Mill containing switch to the lever room"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && (isDay.in || hasDKPortal) && hasAnySlam}
        canGetBreak={isBreathing.out && (isDay.out || hasDKPortal) && hasAnySlam}
      />
      <ForestCheck
        id={56702}
        checkType="Other Breakable"
        name="? Crate in Back Mill containing the Triangle Pad"
        region="Forest Area 1"
        canGetLogic={canGetToBackMill.in && falconPunch}
        canGetBreak={canGetToBackMill.out && falconPunch}
      />
      <ForestCheck
        id={56703}
        checkType="Other Breakable"
        name="? Crate in Back Mill blocking Tiny's secret night entrance"
        region="Forest Area 1"
        canGetLogic={canGetToBackMill.in && falconPunch}
        canGetBreak={canGetToBackMill.out && falconPunch}
      />
    </BreakablePool>
  )
}

export default Area1Boxes
