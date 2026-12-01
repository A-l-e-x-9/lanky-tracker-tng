import KasplatPool from '@renderer/components/pools/Kasplats'
import { useCannonKasplat } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const LankyKasplat: React.FC = () => {
  const cannon = useCannonKasplat()
  return (
    <KasplatPool>
        <GalleonCheck
          id={4052}
          checkType="Kasplat"
          name="Kasplat in the Cannon Game Room"
          region="Galleon Caves"
          canGetLogic={cannon.in}
          canGetBreak={cannon.out}
        />
    </KasplatPool>
  )
}

export default LankyKasplat
