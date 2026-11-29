import { useTinyHiveGb } from '@renderer/hooks/japes'
import GBPool from '@renderer/components/pools/GB'
import JapesCheck from '../../check'

const HiveInside: React.FC = () => {
  const hiveGb = useTinyHiveGb()
  return (
  <GBPool>
    <JapesCheck
      id={1033}
      checkType="Golden Banana"
      name="Inside Tiny's Hive"
      region="Hive Area"
      canGetLogic={hiveGb.in}
      canGetBreak={hiveGb.out}
    />
  </GBPool>
  )
}

export default HiveInside
