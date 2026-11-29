import DropPool from '@renderer/components/pools/Drops'
import { useDefeatToughEnemy, useDefeatZinger } from '@renderer/hooks/enemies'
import { useFactoryTesting } from '@renderer/hooks/factory'
import { useAnyKong } from '@renderer/hooks/kongs'
import FactoryCheck from '../check'

const TestingEnemies: React.FC = () => {
  const testing = useFactoryTesting()
  const anyKong = useAnyKong()
  const robo = useDefeatToughEnemy()
  const zinger = useDefeatZinger()
  return (
    <DropPool>
      <FactoryCheck
        id={3305}
        checkType="Enemy"
        name="Block Tower Enemy 0"
        region="Testing Room"
        canGetLogic={testing.in && anyKong}
        canGetBreak={testing.out && anyKong}
      />
      <FactoryCheck
        id={3306}
        checkType="Enemy"
        name="Block Tower Enemy 1"
        region="Testing Room"
        canGetLogic={testing.in && anyKong}
        canGetBreak={testing.out && anyKong}
      />
      <FactoryCheck
        id={3307}
        checkType="Enemy"
        name="Block Tower Enemy 2"
        region="Testing Room"
        canGetLogic={testing.in && anyKong}
        canGetBreak={testing.out && anyKong}
      />
      <FactoryCheck
        id={3311}
        checkType="Enemy"
        name="Enemy at T-intersection between Snide's and block tower"
        region="Testing Room"
        canGetLogic={testing.in && robo}
        canGetBreak={testing.out && robo}
      />
      <FactoryCheck
        id={3316}
        checkType="Enemy"
        name="Enemy at pole to block tower"
        region="Testing Room"
        canGetLogic={testing.in && zinger.in}
        canGetBreak={testing.out && zinger.out}
      />
    </DropPool>
  )
}

export default TestingEnemies
