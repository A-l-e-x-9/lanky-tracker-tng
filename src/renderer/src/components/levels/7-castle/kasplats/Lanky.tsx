import KasplatPool from '@renderer/components/pools/Kasplats'
import { usePathKasplat } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const LankyKasplat: React.FC = () => {
const canDo = usePathKasplat()
return (
  <KasplatPool>
      <CastleCheck
        id={7052}
        checkType="Kasplat"
        name="Kasplat Near Upper Warp 2"
        region="Creepy Castle Main"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default LankyKasplat
