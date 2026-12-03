import { useHelmDoors } from '@renderer/hooks/helm'
import { useAnyKong } from '@renderer/hooks/kongs'
import HelmCheck from '../check'

const HelmDoorsEnemies: React.FC = () => {
  const helmDoors = useHelmDoors()
  const anyKong = useAnyKong()
  return (
    <>
      <HelmCheck
        id={8317}
        checkType="Enemy"
        name="Nav Room Enemy Left"
        canGetLogic={helmDoors.in && anyKong}
        canGetBreak={helmDoors.out && anyKong}
      />
      <HelmCheck
        id={8318}
        checkType="Enemy"
        name="Nav Room Enemy Right"
        canGetLogic={helmDoors.in && anyKong}
        canGetBreak={helmDoors.out && anyKong}
      />
    </>
  )
}

export default HelmDoorsEnemies
