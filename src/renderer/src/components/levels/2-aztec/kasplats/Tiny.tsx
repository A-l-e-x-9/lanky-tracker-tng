import KasplatPool from '@renderer/components/pools/Kasplats'
import { useTunnelKasplat } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const TinyKasplat: React.FC = () => {
  const tunnel = useTunnelKasplat()
  return (
    <KasplatPool>
        <AztecCheck
          id={2053}
          checkType="Kasplat"
          name="Kasplat near Cranky's"
          region="Aztec Caves"
          canGetLogic={tunnel.in}
          canGetBreak={tunnel.out}
        />
    </KasplatPool>
  )
}

export default TinyKasplat
