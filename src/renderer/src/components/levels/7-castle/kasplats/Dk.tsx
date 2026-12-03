import KasplatPool from '@renderer/components/pools/Kasplats'
import { useTreeKasplat } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const DkKasplat: React.FC = () => {
const canDo = useTreeKasplat()
return (
  <KasplatPool>
      <CastleCheck
        id={7050}
        checkType="Kasplat"
        name="Kasplat in the Tree"
        region="Creepy Castle Main"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default DkKasplat
