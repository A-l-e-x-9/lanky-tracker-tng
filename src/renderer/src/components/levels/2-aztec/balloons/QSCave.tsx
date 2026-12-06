import BalloonPool from '@renderer/components/pools/Balloons'
import AztecCheck from '../check'
import { useAztecBackTunnel } from '@renderer/hooks/aztec'
import { usePeanut } from '@renderer/hooks/kongs'

const QSCaveBalloons: React.FC = () => {
const canReachQSTunnel = useAztecBackTunnel()
const hasAGun = usePeanut()
  return (
    <BalloonPool>
      <AztecCheck
        id={26905}
        checkType="Balloon"
        name="Diddy balloon in DK's quicksand cave"
        region="Aztec Caves"
        canGetLogic={canReachQSTunnel.in && hasAGun}
        canGetBreak={canReachQSTunnel.out && hasAGun}
      />
    </BalloonPool>
  )
}

export default QSCaveBalloons
