import KasplatPool from '@renderer/components/pools/Kasplats'
import { useHelmKasplat } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const DkKasplat: React.FC = () => {
  const helmKasplat = useHelmKasplat()
  return (
    <KasplatPool>
        <IslesCheck
          id={50}
          checkType="Kasplat"
          name="Kasplat in the Helm Lobby"
          region="Caves-Helm Lobbies"
          canGetLogic={helmKasplat.in}
          canGetBreak={helmKasplat.out}
        />
    </KasplatPool>
  )
}

export default DkKasplat
