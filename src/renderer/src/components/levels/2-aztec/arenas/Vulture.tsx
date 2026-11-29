import ArenaPool from '@renderer/components/pools/Arenas'
import { useArena } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const VultureArena: React.FC = () => {
  const vulture = useArena()
  return (
    <ArenaPool>
		<AztecCheck
		  id={2090}
		  checkType="Crown"
		  name="The Necky's Battle Arena"
		  region="Tiny Temple"
		  canGetLogic={vulture}
		/>
    </ArenaPool>
  )
}

export default VultureArena
