import BalloonPool from '@renderer/components/pools/Balloons'
import FactoryCheck from '../check'
import { useGeneralThing, useFoyerFromStorage } from '@renderer/hooks/factory'
import { usePineapple } from '@renderer/hooks/kongs'

const StartBalloons: React.FC = () => {
const isBreathing = useGeneralThing()
const canReach = useFoyerFromStorage()
const hasPineapples = usePineapple()
  return (
    <BalloonPool>
      <FactoryCheck
        id={36912}
        checkType="Balloon"
        name="Chunky's balloon at the top of the hatch to Prod Room"
        region="Factory Start Area"
        canGetLogic={isBreathing.in && canReach.in && hasPineapples}
        canGetBreak={isBreathing.out && canReach.out && hasPineapples}
      />
    </BalloonPool>
  )
}

export default StartBalloons
