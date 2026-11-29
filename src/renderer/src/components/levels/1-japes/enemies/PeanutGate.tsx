import DropPool from '@renderer/components/pools/Drops'
import { useJapesSideArea } from '@renderer/hooks/japes'
import { useAnyKong } from '@renderer/hooks/kongs'
import JapesCheck from '../check'

const PeanutGateEnemies: React.FC = () => {
  const anyKong = useAnyKong()
  const japesSide = useJapesSideArea()
  return (
    <DropPool>
      <JapesCheck
        id={1301}
        checkType="Enemy"
        name="Enemy Inside Diddy's Cavern"
        region="Japes Lowlands"
        canGetLogic={japesSide.in && anyKong}
        canGetBreak={japesSide.out && anyKong}
      />
    </DropPool>
  )
}

export default PeanutGateEnemies
