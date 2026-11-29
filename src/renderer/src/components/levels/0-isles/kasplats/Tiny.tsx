import KasplatPool from '@renderer/components/pools/Kasplats'
import { useFactoryKasplat } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const TinyKasplat: React.FC = () => {
const canDo = useFactoryKasplat()
return (
  <KasplatPool>
      <IslesCheck
        id={53}
        checkType="Kasplat"
        name="Kasplat in the Factory Lobby Box"
        region="Japes-Forest Lobbies"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default TinyKasplat
