import BalloonPool from '@renderer/components/pools/Balloons'
import Area1 from './Area1'
import Area3 from './Area3'

const ForestBalloons: React.FC = () => {
  return (
    <BalloonPool>
      <Area1 />
      <Area3 />
    </BalloonPool>
  )
}

export default ForestBalloons
