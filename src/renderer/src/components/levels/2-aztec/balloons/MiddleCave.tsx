import BalloonPool from '@renderer/components/pools/Balloons'
import AztecCheck from '../check'
import { useAztecBack } from '@renderer/hooks/aztec'
import { useCoconut } from '@renderer/hooks/kongs'

const MiddleCaveBalloons: React.FC = () => {
const hasAGun = useCoconut()
const canReachAztecBack = useAztecBack()
  return (
    <BalloonPool>
      <AztecCheck
        id={26900}
        checkType="Balloon"
        name="DK balloon to the left of Cranky's"
        region="Aztec Caves"
        canGetLogic={canReachAztecBack.in && hasAGun}
        canGetBreak={canReachAztecBack.out && hasAGun}
      />
      <AztecCheck
        id={26901}
        checkType="Balloon"
        name="DK balloon to the right of Cranky's"
        region="Aztec Caves"
        canGetLogic={canReachAztecBack.in && hasAGun}
        canGetBreak={canReachAztecBack.out && hasAGun}
      />
    </BalloonPool>
  )
}

export default MiddleCaveBalloons
