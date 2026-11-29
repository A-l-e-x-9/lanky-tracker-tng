import DropPool from '@renderer/components/pools/Drops'
import { useAztec5DoorTemple, useDK5DTPortal } from '@renderer/hooks/aztec'
import { useDefeatToughEnemy } from '@renderer/hooks/enemies'
import { useCoconut } from '@renderer/hooks/kongs'
import AztecCheck from '../check'

const Dk5Enemies: React.FC = () => {
  const door = useAztec5DoorTemple()
  const coconut = useCoconut()
  const kaboomOrKlaptrap = useDefeatToughEnemy()
  const DKPortal = useDK5DTPortal()
  return (
    <DropPool>
      <AztecCheck
        id={2322}
        checkType="Enemy"
        name="DK 5DT Start Trap Enemy 0"
        region="5 Door Temple"
        canGetLogic={((door.in && coconut) || DKPortal) && kaboomOrKlaptrap}
        canGetBreak={((door.out && coconut) || DKPortal) && kaboomOrKlaptrap}
      />
      <AztecCheck
        id={2323}
        checkType="Enemy"
        name="DK 5DT Start Trap Enemy 1"
        region="5 Door Temple"
        canGetLogic={((door.in && coconut) || DKPortal) && kaboomOrKlaptrap}
        canGetBreak={((door.out && coconut) || DKPortal) && kaboomOrKlaptrap}
      />
      <AztecCheck
        id={2324}
        checkType="Enemy"
        name="DK 5DT Start Trap Enemy 2"
        region="5 Door Temple"
        canGetLogic={((door.in && coconut) || DKPortal) && kaboomOrKlaptrap}
        canGetBreak={((door.out && coconut) || DKPortal) && kaboomOrKlaptrap}
      />
      <AztecCheck
        id={2325}
        checkType="Enemy"
        name="Enemy at DK 5DT Start Path"
        region="5 Door Temple"
        canGetLogic={door.in && coconut && kaboomOrKlaptrap}
        canGetBreak={door.out && coconut && kaboomOrKlaptrap}
      />
      <AztecCheck
        id={2326}
        checkType="Enemy"
        name="DK 5DT End Path Enemy 0"
        region="5 Door Temple"
        canGetLogic={door.in && coconut && kaboomOrKlaptrap}
        canGetBreak={door.out && coconut && kaboomOrKlaptrap}
      />
      <AztecCheck
        id={2327}
        checkType="Enemy"
        name="DK 5DT End Path Enemy 1"
        region="5 Door Temple"
        canGetLogic={door.in && coconut && kaboomOrKlaptrap}
        canGetBreak={door.out && coconut && kaboomOrKlaptrap}
      />
      <AztecCheck
        id={2328}
        checkType="Enemy"
        name="DK 5DT End Trap Enemy 0"
        region="5 Door Temple"
        canGetLogic={door.in && coconut && kaboomOrKlaptrap}
        canGetBreak={door.out && coconut && kaboomOrKlaptrap}
      />
      <AztecCheck
        id={2329}
        checkType="Enemy"
        name="DK 5DT End Trap Enemy 1"
        region="5 Door Temple"
        canGetLogic={door.in && coconut && kaboomOrKlaptrap}
        canGetBreak={door.out && coconut && kaboomOrKlaptrap}
      />
      <AztecCheck
        id={2330}
        checkType="Enemy"
        name="DK 5DT End Trap Enemy 2"
        region="5 Door Temple"
        canGetLogic={door.in && coconut && kaboomOrKlaptrap}
        canGetBreak={door.out && coconut && kaboomOrKlaptrap}
      />
    </DropPool>
  )
}

export default Dk5Enemies
