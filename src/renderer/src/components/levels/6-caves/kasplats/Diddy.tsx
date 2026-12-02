import KasplatPool from '@renderer/components/pools/Kasplats'
import { useFunkyKasplat } from '@renderer/hooks/caves'
import CavesCheck from '../check'

const DiddyKasplat: React.FC = () => {
  const miniFunky = useFunkyKasplat()
  return (
    <KasplatPool>
        <CavesCheck
          id={6051}
          checkType="Kasplat"
          name="Kasplat in the Mini/Warp 4 Room by Funky's"
          region="Crystal Caves Main"
          canGetLogic={miniFunky.in}
          canGetBreak={miniFunky.out}
        />
    </KasplatPool>
  )
}

export default DiddyKasplat
