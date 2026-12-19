import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import DropPool from '@renderer/components/pools/Drops'
import { useDefeatZinger } from '@renderer/hooks/enemies'
import { usePlayFactory } from '@renderer/hooks/factory'
import { useAnyKong, usePunch, useCharge } from '@renderer/hooks/kongs'
import FactoryCheck from '../check'

const StorageEnemies: React.FC = () => {
  const inStage = usePlayFactory()
  const hasGate = useDonkStore(useShallow((state) => state.switchsanitySwitches.factoryDarkRoom))
  const punch = usePunch()
  const charge = useCharge()
  const anyKong = useAnyKong()
  const zinger = useDefeatZinger()
  return (
    <DropPool>
      <FactoryCheck
        id={3300}
        checkType="Enemy"
        name="Enemy 0 in front of Cranky/Candy"
        region="Storage and Arcade Area"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
      <FactoryCheck
        id={3301}
        checkType="Enemy"
        name="Enemy 1 in front of Cranky/Candy"
        region="Storage and Arcade Area"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
      <FactoryCheck
        id={3304}
        checkType="Enemy"
        name="Enemy patrolling Chunky's Cage"
        region="Storage and Arcade Area"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <FactoryCheck
        id={3317}
        checkType="Enemy"
        name="Dark Room Enemy 0"
        region="Storage and Arcade Area"
        canGetLogic={inStage.in && (hasGate ? charge : punch) && zinger.in}
        canGetBreak={inStage.out && (hasGate ? charge : punch) && zinger.out}
      />
      <FactoryCheck
        id={3318}
        checkType="Enemy"
        name="Dark Room Enemy 1"
        region="Storage and Arcade Area"
        canGetLogic={inStage.in && (hasGate ? charge : punch) && zinger.in}
        canGetBreak={inStage.out && (hasGate ? charge : punch) && zinger.out}
      />
    </DropPool>
  )
}

export default StorageEnemies
