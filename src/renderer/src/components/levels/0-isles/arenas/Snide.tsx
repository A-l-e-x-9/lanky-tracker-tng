import ArenaPool from '@renderer/components/pools/Arenas'
import VanillaArena from '@renderer/components/pools/VanillaArena'
import { useSnideArena } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const SnideArena: React.FC = () => (
  <ArenaPool>
    <VanillaArena>
      <IslesCheck
        id={90}
        checkType="Crown"
        name="Battle Arena at Snide's"
        region="K. Rool's Island"
        canGetLogic={useSnideArena()}
      />
    </VanillaArena>
  </ArenaPool>
)

export default SnideArena
