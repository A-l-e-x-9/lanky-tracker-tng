import KasplatPool from '@renderer/components/pools/Kasplats'
import { useOasisKasplat } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const DiddyKasplat: React.FC = () => {
  const oasis = useOasisKasplat()
  return (
    <KasplatPool>
        <AztecCheck
          id={2051}
          checkType="Kasplat"
          name="Kasplat on top of the Tiny Temple"
          region="Aztec Main Area"
          canGetLogic={oasis.in}
          canGetBreak={oasis.out}
        />
    </KasplatPool>
  )
}

export default DiddyKasplat
