import BalloonPool from '@renderer/components/pools/Balloons'
import CaveBalloons from './Cave'
import LighthouseBalloons from './Lighthouse'
import ShipyardBalloons from './Shipyard'
import GoldBalloons from './TreasureRoom'

const GalleonBalloons: React.FC = () => {
  return (
    <BalloonPool>
      <CaveBalloons />
      <LighthouseBalloons />
      <ShipyardBalloons />
      <GoldBalloons />
    </BalloonPool>
  )
}

export default FactoryBalloons
