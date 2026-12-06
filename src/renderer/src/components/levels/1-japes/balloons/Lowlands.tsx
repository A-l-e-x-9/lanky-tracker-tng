import BalloonPool from '@renderer/components/pools/Balloons'
import JapesCheck from '../check'
import { useGeneralThing, useJapesSideArea } from '@renderer/hooks/japes'
import { useCoconut } from '@renderer/hooks/kongs'

const LowlandBalloons: React.FC = () => {
const isBreathing = useGeneralThing()
const hasAGun = useCoconut()
const canReachDiddyCave = useJapesSideArea()
  return (
    <BalloonPool>
      <JapesCheck
        id={16900}
        checkType="Balloon"
        name="DK's balloon over Chunky's cave entrance"
        region="Japes Lowlands"
        canGetLogic={isBreathing.in && hasAGun}
        canGetBreak={isBreathing.out && hasAGun}
      />
      <JapesCheck
        id={16901}
        checkType="Balloon"
        name="Diddy's balloon in his early cave"
        region="Japes Lowlands"
        canGetLogic={canReachDiddyCave.in}
        canGetBreak={canReachDiddyCave.out}
      />
    </BalloonPool>
  )
}

export default LowlandBalloons
