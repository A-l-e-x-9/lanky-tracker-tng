import KasplatPool from '@renderer/components/pools/Kasplats'
import { useMushInteriorKasplat } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const DiddyKasplat: React.FC = () => {
const canDo = useMushInteriorKasplat()
return (
  <KasplatPool>
      <ForestCheck
        id={5051}
        checkType="Kasplat"
        name="Kasplat in the Giant Mushroom"
        region="Inside the Giant Mushroom"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default DiddyKasplat
