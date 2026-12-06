import BalloonPool from '@renderer/components/pools/Balloons'
import FactoryCheck from '../check'
import { useFactoryTesting } from '@renderer/hooks/factory'
import { useCoconut, useFeather, usePineapple } from '@renderer/hooks/kongs'

const TestingBalloons: React.FC = () => {
const canReachTesting = useFactoryTesting()
const hasCoconuts = useCoconut()
const hasFeathers = useFeather()
const hasPineapples = usePineapple()
  return (
    <BalloonPool>
      <FactoryCheck
        id={36901}
        checkType="Balloon"
        name="DK's balloon at his number game"
        region="Testing Room"
        canGetLogic={canReachTesting.in && hasCoconuts}
        canGetBreak={canReachTesting.out && hasCoconuts}
      />
      <FactoryCheck
        id={36909}
        checkType="Balloon"
        name="Tiny's balloon at Snide's"
        region="Testing Room"
        canGetLogic={canReachTesting.in && hasFeathers}
        canGetBreak={canReachTesting.out && hasFeathers}
      />
      <FactoryCheck
        id={36910}
        checkType="Balloon"
        name="Tiny's balloon at Funky's"
        region="Testing Room"
        canGetLogic={canReachTesting.in && hasFeathers}
        canGetBreak={canReachTesting.out && hasFeathers}
      />
      <FactoryCheck
        id={36913}
        checkType="Balloon"
        name="Chunky's balloon at the hatch above Snide's"
        region="Testing Room"
        canGetLogic={canReachTesting.in && hasPineapples}
        canGetBreak={canReachTesting.out && hasPineapples}
      />
    </BalloonPool>
  )
}

export default TestingBalloons
