import KasplatPool from '@renderer/components/pools/Kasplats'
import { useDiddyKasplat } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const DiddyKasplat: React.FC = () => {
const canDo = useDiddyKasplat()
return (
  <KasplatPool>
      <JapesCheck
        id={1051}
        checkType="Kasplat"
        name="Kasplat Near the Painting Room"
        region="Stormy Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default DiddyKasplat
