import BalloonPool from '@renderer/components/pools/Balloons'
import MainBalloons from './Main'
import IglooBalloons from './Igloo'
import CabinBalloons from './Cabin'

const CavesBalloons: React.FC = () => {
  return (
    <BalloonPool>
      <MainBalloons />
      <IglooBalloons />
      <CabinBalloons />
    </BalloonPool>
  )
}

export default CavesBalloons
