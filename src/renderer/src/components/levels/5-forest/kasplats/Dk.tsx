import KasplatPool from '@renderer/components/pools/Kasplats'
import { useBarnKasplat } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const DkKasplat: React.FC = () => {
  const barn = useBarnKasplat()
  return (
    <KasplatPool>
        <ForestCheck
          id={5050}
          checkType="Kasplat"
          name="Kasplat behind Thornvine"
          region="Forest Area 1"
          canGetLogic={barn.in}
          canGetBreak={barn.out}
        />
    </KasplatPool>
  )
}

export default DkKasplat
