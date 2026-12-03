import KasplatPool from '@renderer/components/pools/Kasplats'
import { useLonelyKasplat } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const TinyKasplat: React.FC = () => {
const canDoCheck = useLonelyKasplat()
return (
  <KasplatPool>
      <CastleCheck
        id={7053}
        checkType="Kasplat"
        name="Kasplat on Lone Low Platform Past Crypt Entrance"
        region="Creepy Castle Main"
        canGetLogic={canDoCheck.in}
        canGetBreak={canDoCheck.out}
      />
  </KasplatPool>
)
}

export default TinyKasplat
