import DropPool from '@renderer/components/pools/Drops'
import { useDefeatZinger } from '@renderer/hooks/enemies'
import { useJapesHive } from '@renderer/hooks/japes'
import { useAnyKong } from '@renderer/hooks/kongs'
import JapesCheck from '../check'

const HiveOutsideEnemies: React.FC = () => {
  const anyKong = useAnyKong()
  const hiveOut = useJapesHive()
  const zinger = useDefeatZinger()
  return (
    <DropPool>
      <JapesCheck
        id={1307}
        checkType="Enemy"
        name="Enemy 0 Outside the Hive"
        region="Hive Area"
        canGetLogic={hiveOut.in && zinger.in}
        canGetBreak={hiveOut.out && zinger.out}
      />
      <JapesCheck
        id={1308}
        checkType="Enemy"
        name="Enemy 1 Outside the Hive"
        region="Hive Area"
        canGetLogic={hiveOut.in && zinger.in}
        canGetBreak={hiveOut.out && zinger.out}
      />
      <JapesCheck
        id={1309}
        checkType="Enemy"
        name="Enemy 2 Outside the Hive"
        region="Hive Area"
        canGetLogic={hiveOut.in && zinger.in}
        canGetBreak={hiveOut.out && zinger.out}
      />
      <JapesCheck
        id={1310}
        checkType="Enemy"
        name="Enemy 3 Outside the Hive"
        region="Hive Area"
        canGetLogic={hiveOut.in && anyKong}
        canGetBreak={hiveOut.out && anyKong}
      />
      <JapesCheck
        id={1311}
        checkType="Enemy"
        name="Enemy 4 Outside the Hive"
        region="Hive Area"
        canGetLogic={hiveOut.in && anyKong}
        canGetBreak={hiveOut.out && anyKong}
      />
    </DropPool>
  )
}

export default HiveOutsideEnemies
