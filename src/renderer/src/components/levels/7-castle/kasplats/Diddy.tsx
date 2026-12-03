import KasplatPool from '@renderer/components/pools/Kasplats'
import { useMausoleumKasplat } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const DiddyKasplat: React.FC = () => {
const canDoCheck = useMausoleumKasplat()
return (
  <KasplatPool>
      <CastleCheck
        id={7051}
        checkType="Kasplat"
        name="Kasplat at Crypt Center"
        region="Castle Crypt"
        canGetLogic={canDoCheck.in}
        canGetBreak={canDoCheck.out}
      />
  </KasplatPool>
  )
}

export default DiddyKasplat
