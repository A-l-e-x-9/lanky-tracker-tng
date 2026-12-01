import BalloonPool from '@renderer/components/pools/Balloons'
import GalleonCheck from '../check'
import { useGalleonTreasureRoom } from '@renderer/hooks/galleon'
import { usePeanut, useFeather } from '@renderer/hooks/kongs'

const GoldBalloons: React.FC = () => {
const canReachTreasureRoom = useGalleonTreasureRoom()
const hasPeanuts = usePeanut()
const hasFeathers = useFeather()
  return (
    <BalloonPool>
      <GalleonCheck
        id={46905}
        checkType="Balloon"
        name="Diddy's balloon near his gold tower"
        region="Treasure Room"
        canGetLogic={canReachTreasureRoom.in && hasPeanuts}
        canGetBreak={canReachTreasureRoom.out && hasPeanuts}
      />
      <GalleonCheck
        id={46911}
        checkType="Balloon"
        name="Tiny's Gold Tower balloon"
        region="Treasure Room"
        canGetLogic={canReachTreasureRoom.in && hasFeathers}
        canGetBreak={canReachTreasureRoom.out && hasFeathers}
      />
    </BalloonPool>
  )
}

export default GoldBalloons
