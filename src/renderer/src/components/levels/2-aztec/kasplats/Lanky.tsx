import KasplatPool from '@renderer/components/pools/Kasplats'
import { useLlamaLavaKasplat } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const LankyKasplat: React.FC = () => {
  const lava = useLlamaLavaKasplat()
  return (
    <KasplatPool>
        <AztecCheck
          id={2052}
          checkType="Kasplat"
          name="Kasplat at the Lava Pedestals"
          region="Llama Temple"
          canGetLogic={lava.in}
          canGetBreak={lava.out}
        />
    </KasplatPool>
  )
}

export default LankyKasplat
