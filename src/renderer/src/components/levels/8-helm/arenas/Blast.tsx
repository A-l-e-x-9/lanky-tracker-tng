import ArenaPool from '@renderer/components/pools/Arenas'
import { useHelmMachine } from '@renderer/hooks/helm'
import { useRocket } from '@renderer/hooks/kongs'
import HelmCheck from '../check'

const BlastArena: React.FC = () => {
  const helmMachine = useHelmMachine()
  const rocket = useRocket()
  return (
    <ArenaPool>
        <HelmCheck
          id={8090}
          checkType="Crown"
          name="Battle Arena"
          canGetLogic={helmMachine.in && rocket}
          canGetBreak={helmMachine.out && rocket}
        />
    </ArenaPool>
  )
}

export default BlastArena
