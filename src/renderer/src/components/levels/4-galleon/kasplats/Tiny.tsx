import KasplatPool from '@renderer/components/pools/Kasplats'
import { useVineKasplat } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const TinyKasplat: React.FC = () => {
  const galleonTop = useVineKasplat()
  return (
    <KasplatPool>
        <GalleonCheck
          id={4053}
          checkType="Kasplat"
          name="Kasplat Past the Vines"
          region="Galleon Caves"
          canGetLogic={galleonTop.in}
          canGetBreak={galleonTop.out}
        />
    </KasplatPool>
  )
}

export default TinyKasplat
