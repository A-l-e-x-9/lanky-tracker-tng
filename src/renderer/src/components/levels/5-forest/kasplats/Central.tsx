import KasplatPool from '@renderer/components/pools/Kasplats'
import { useGeneralThing } from '@renderer/hooks/forest'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
  return (
    <KasplatPool>
      <ForestCheck
        id={55011}
        checkType="Kasplat"
        name="Shuffled Kasplat: Behind the clock"
        region="Forest Central Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
    </KasplatPool>
  )
}

const CentralKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default CentralKasplats
