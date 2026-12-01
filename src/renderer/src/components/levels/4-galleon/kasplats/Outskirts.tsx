import KasplatPool from '@renderer/components/pools/Kasplats'
import { useCactusKasplat, useDiddyMechGb } from '@renderer/hooks/galleon'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import GalleonCheck from '../check'

const Shuffled: React.FC = () => {
const chunkyVanillaKasplat = useCactusKasplat()
const mechfishAgenda = useDiddyMechGb()
  return (
    <KasplatPool>
      <GalleonCheck
        id={54004}
        checkType="Kasplat"
        name="Shuffled Kasplat: Chunky's Vanilla Location (the &quot;cactus&quot;)"
        region="Shipyard Outskirts"
        canGetLogic={chunkyVanillaKasplat.in}
        canGetBreak={chunkyVanillaKasplat.out}
      />
      <GalleonCheck
        id={54009}
        checkType="Kasplat"
        name="Shuffled Kasplat: Inside the Mechfish"
        region="Shipyard Outskirts"
        canGetLogic={mechfishAgenda.in}
        canGetBreak={mechfishAgenda.out}
      />
      <GalleonCheck
        id={54015}
        checkType="Kasplat"
        name="Shuffled Kasplat: Also on the &quot;cactus&quot;"
        region="Shipyard Outskirts"
        canGetLogic={chunkyVanillaKasplat.in}
        canGetBreak={chunkyVanillaKasplat.out}
      />
    </KasplatPool>
  )
}

const OutskirtKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default OutskirtKasplats
