import BalloonPool from '@renderer/components/pools/Balloons'
import GalleonCheck from '../check'
import { useGalleonOutskirts } from '@renderer/hooks/galleon'
import { usePeanut, useGrape, usePineapple } from '@renderer/hooks/kongs'

const ShipyardBalloons: React.FC = () => {
const canReachShipyard = useGalleonOutskirts()
const hasPeanuts = usePeanut()
const hasGrapes = useGrape()
const hasPineapples = usePineapple()
  return (
    <BalloonPool>
      <GalleonCheck
        id={46903}
        checkType="Balloon"
        name="Diddy's balloon at the &quot;cactus&quot;"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in && hasPeanuts}
        canGetBreak={canReachShipyard.out && hasPeanuts}
      />
      <GalleonCheck
        id={46908}
        checkType="Balloon"
        name="Lanky's balloon over the 5DS"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in && hasGrapes}
        canGetBreak={canReachShipyard.out && hasGrapes}
      />
      <GalleonCheck
        id={46912}
        checkType="Balloon"
        name="Chunky's balloon at the &quot;cactus&quot;"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in && hasPineapples}
        canGetBreak={canReachShipyard.out && hasPineapples}
      />
      <GalleonCheck
        id={46914}
        checkType="Balloon"
        name="That Chunky balloon with broke-ass draw distance above the 2DS"
        region="Shipyard Outskirts"
        canGetLogic={canReachShipyard.in && hasPineapples}
        canGetBreak={canReachShipyard.out && hasPineapples}
      />
    </BalloonPool>
  )
}

export default ShipyardBalloons
