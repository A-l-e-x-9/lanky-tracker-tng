import ArenaPool from '@renderer/components/pools/Arenas'
import { useSnideArena } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const SnideArena: React.FC = () => (
  <ArenaPool>
      <IslesCheck
        id={90}
        checkType="Crown"
        name="Battle Arena at Snide's"
        region="K. Rool's Island"
        canGetLogic={useSnideArena()}
      />
  </ArenaPool>
)

export default SnideArena
