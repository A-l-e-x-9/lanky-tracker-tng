import BalloonPool from '@renderer/components/pools/Balloons'
import { useBananaportAll } from '@renderer/hooks/settings'
import JapesCheck from '../check'
import { useJapesMine, useJapesHive } from '@renderer/hooks/japes'
import { useCoconut, usePeanut } from '@renderer/hooks/kongs'

const HillsideBalloons: React.FC = () => {
const canReachMtn = useJapesMine()
const canReachHive = useJapesHive()
const hasAllBananaports = useBananaportAll()
const hasCoconuts = useCoconut()
const hasPeanuts = usePeanut()
  return (
    <BalloonPool>
      <JapesCheck
        id={16902}
        checkType="Balloon"
        name="DK balloon in front of Snide"
        region="Japes Hillside"
        canGetLogic={canReachMtn.in && hasCoconuts}
        canGetBreak={canReachMtn.out && hasCoconuts}
      />
      <JapesCheck
        id={16903}
        checkType="Balloon"
        name="Diddy balloon on top of his mine"
        region="Japes Hillside"
        canGetLogic={(canReachMtn.in || (canReachHive.in && hasAllBananaports)) && hasPeanuts} //You don't actually need to be on top of the mountain to get this one, but for "in logic", it helps. :D
        canGetBreak={canReachMtn.out && hasPeanuts}
      />
    </BalloonPool>
  )
}

export default HillsideBalloons
