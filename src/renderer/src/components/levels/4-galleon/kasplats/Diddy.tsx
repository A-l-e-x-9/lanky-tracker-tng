import KasplatPool from '@renderer/components/pools/Kasplats'
import { useKevin } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const DiddyKasplat: React.FC = () => {
const canDo = useKevin()
return (
  <KasplatPool>
      <GalleonCheck
        id={4051}
        checkType="Kasplat"
        name="Kevin the Kasplat (Lighthouse Alcove)"
        region="Lighthouse Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default DiddyKasplat
