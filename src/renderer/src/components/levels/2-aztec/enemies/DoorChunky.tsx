import DropPool from '@renderer/components/pools/Drops'
import { useAztec5DoorTemple, useChunky5DTPortal } from '@renderer/hooks/aztec'
import { useDefeatToughEnemy, useDefeatZinger } from '@renderer/hooks/enemies'
import { usePineapple } from '@renderer/hooks/kongs'
import AztecCheck from '../check'

const Chunky5Enemies: React.FC = () => {
  const door = useAztec5DoorTemple()
  const DKPortal = useChunky5DTPortal()
  const pineapple = usePineapple()
  const zinger = useDefeatZinger()
  const klobber = useDefeatToughEnemy()
  return (
    <DropPool>
      <AztecCheck
        id={2349}
        checkType="Enemy"
        name="Chunky 5DT Start Left Enemy"
        region="5 Door Temple"
        canGetLogic={((door.in && pineapple) || DKPortal) && klobber}
        canGetBreak={((door.out && pineapple) || DKPortal) && klobber}
      />
      <AztecCheck
        id={2350}
        checkType="Enemy"
        name="Chunky 5DT Start Right Enemy"
        region="5 Door Temple"
        canGetLogic={((door.in && pineapple) || DKPortal) && klobber}
        canGetBreak={((door.out && pineapple) || DKPortal) && klobber}
      />
      <AztecCheck
        id={2351}
        checkType="Enemy"
        name="Chunky 5DT Second Left Enemy"
        region="5 Door Temple"
        canGetLogic={((door.in && pineapple) || DKPortal) && klobber}
        canGetBreak={((door.out && pineapple) || DKPortal) && klobber}
      />
      <AztecCheck
        id={2352}
        checkType="Enemy"
        name="Chunky 5DT Second Right Enemy"
        region="5 Door Temple"
        canGetLogic={((door.in && pineapple) || DKPortal) && klobber}
        canGetBreak={((door.out && pineapple) || DKPortal) && klobber}
      />
      <AztecCheck
        id={2353}
        checkType="Enemy"
        name="Enemy at Chunky 5DT Reward"
        region="5 Door Temple"
        canGetLogic={(door.in || DKPortal) && pineapple && zinger.in}
        canGetBreak={(door.out || DKPortal) && pineapple && zinger.out}
      />
    </DropPool>
  )
}

export default Chunky5Enemies
