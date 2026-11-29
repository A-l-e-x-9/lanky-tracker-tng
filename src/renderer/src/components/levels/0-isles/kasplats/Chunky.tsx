import KasplatPool from '@renderer/components/pools/Kasplats'
import { useGalleonKasplat } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const ChunkyKasplat: React.FC = () => {
const canDo = useGalleonKasplat()
return (
  <KasplatPool>
      <IslesCheck
        id={54}
        checkType="Kasplat"
        name="Galleon Lobby Kasplat"
        region="Japes-Forest Lobbies"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default ChunkyKasplat
