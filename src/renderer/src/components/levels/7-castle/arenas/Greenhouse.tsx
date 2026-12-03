import ArenaPool from '@renderer/components/pools/Arenas'
import { useArena } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const GreenhouseArena: React.FC = () => (
  <ArenaPool>
      <CastleCheck
        id={7090}
        checkType="Crown"
        name="Arena in the Greenhouse"
        region="Creepy Castle Main"
        canGetLogic={useArena()}
      />
  </ArenaPool>
)

export default GreenhouseArena
