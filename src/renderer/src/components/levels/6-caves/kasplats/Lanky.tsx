import KasplatPool from '@renderer/components/pools/Kasplats'
import { usePillarKasplat } from '@renderer/hooks/caves'
import CavesCheck from '../check'

const LankyKasplat: React.FC = () => {
  const pillar = usePillarKasplat()
  return (
    <KasplatPool>
        <CavesCheck
          id={6052}
          checkType="Kasplat"
          name="Kasplat On the Big Pillar"
          region="Crystal Caves Main"
          canGetLogic={pillar.in}
          canGetBreak={pillar.out}
        />
    </KasplatPool>
  )
}

export default LankyKasplat
