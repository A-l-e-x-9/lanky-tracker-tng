import KasplatPool from '@renderer/components/pools/Kasplats'
import { useCoconutKasplat } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const DkKasplat: React.FC = () => {
  const coconut = useCoconutKasplat()
  return (
    <KasplatPool>
        <AztecCheck
          id={2050}
          checkType="Kasplat"
          name="Kasplat Behind DK's Stone Door"
          region="Aztec Caves"
          canGetLogic={coconut.in}
          canGetBreak={coconut.out}
        />
    </KasplatPool>
  )
}

export default DkKasplat
