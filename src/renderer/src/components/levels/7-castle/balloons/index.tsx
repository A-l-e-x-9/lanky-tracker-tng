import BalloonPool from '@renderer/components/pools/Balloons'
import MainBalloons from './Main'
import CryptBalloons from './Crypt'
import DungeonBalloons from './Dungeon'
import RoomBalloons from './Rooms'

const CastleBalloons: React.FC = () => {
  return (
    <BalloonPool>
      <MainBalloons />
      <CryptBalloons />
      <DungeonBalloons />
      <RoomBalloons />
    </BalloonPool>
  )
}

export default CastleBalloons
