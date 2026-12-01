import KasplatPool from '@renderer/components/pools/Kasplats'
import { useTreasureKasplat } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const DkKasplat: React.FC = () => {
  const treasure = useTreasureKasplat()
  return (
    <KasplatPool>
        <GalleonCheck
          id={4050}
          checkType="Kasplat"
          name="Kasplat on Diddy's Gold Tower"
          region="Treasure Room"
          canGetLogic={treasure.in}
          canGetBreak={treasure.out}
        />
    </KasplatPool>
  )
}

export default DkKasplat
