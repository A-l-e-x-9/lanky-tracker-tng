import KasplatPool from '@renderer/components/pools/Kasplats'
import { useCavesKasplat } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const LankyKasplat: React.FC = () => {
const canDo = useCavesKasplat()
return (
  <KasplatPool>
      <IslesCheck
        id={52}
        checkType="Kasplat"
        name="Kasplat Behind Left Caves Lobby Wall"
        region="Caves-Helm Lobbies"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default LankyKasplat
