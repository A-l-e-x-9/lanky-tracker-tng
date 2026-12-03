import FairyPool from '@renderer/components/pools/Fairies'
import { useHelmDoors, useEOHDoor1, useEOHDoor2 } from '@renderer/hooks/helm'
import { useAnyKong, useCamera } from '@renderer/hooks/kongs'
import HelmCheck from '../check'

const EndOfHelmFairies: React.FC = () => {
  const helmDoors = useHelmDoors()
  const canGetPastDoor1 = useEOHDoor1()
  const canGetPastDoor2 = useEOHDoor2()
  const camera = useCamera()
  const anyKong = useAnyKong()
  return (
    <FairyPool>
        <HelmCheck
          id={8110}
          checkType="Fairy"
          name="Fairy 1 in Key 8's room"
          canGetLogic={helmDoors.in && canGetPastDoor1.in && canGetPastDoor2.in && camera && anyKong}
          canGetBreak={helmDoors.out && canGetPastDoor1.out && camera && anyKong}
        />
        <HelmCheck
          id={8111}
          checkType="Fairy"
          name="Fairy 2 in Key 8's room"
          canGetLogic={helmDoors.in && canGetPastDoor1.in && canGetPastDoor2.in && camera && anyKong}
          canGetBreak={helmDoors.out && canGetPastDoor1.out && camera && anyKong}
        />
    </FairyPool>

  )
}

export default EndOfHelmFairies
