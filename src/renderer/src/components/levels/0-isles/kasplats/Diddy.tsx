import KasplatPool from '@renderer/components/pools/Kasplats'
import { useCastleKasplat } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const DiddyKasplat: React.FC = () => {
const canDo = useCastleKasplat()
return (
  <KasplatPool>
      <IslesCheck
        id={51}
        checkType="Kasplat"
        name="Kasplat in the Castle Lobby"
        region="Caves-Helm Lobbies"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default DiddyKasplat
