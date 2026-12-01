import DropPool from '@renderer/components/pools/Drops'
import { useDefeatToughEnemy } from '@renderer/hooks/enemies'
import { usePlayGalleon } from '@renderer/hooks/galleon'
import { useAnyKong } from '@renderer/hooks/kongs'
import GalleonCheck from '../check'

const CavernsEnemies: React.FC = () => {
  const inStage = usePlayGalleon()
  const toughEnemy = useDefeatToughEnemy()
  const anyKong = useAnyKong()
  return (
    <DropPool>
      <GalleonCheck
        id={4300}
        checkType="Enemy"
        name="Chest Room Enemy 0"
        region="Galleon Caves"
        canGetLogic={inStage.in && toughEnemy}
        canGetBreak={inStage.out && toughEnemy}
      />
      <GalleonCheck
        id={4301}
        checkType="Enemy"
        name="Chest Room Enemy 1"
        region="Galleon Caves"
        canGetLogic={inStage.in && toughEnemy}
        canGetBreak={inStage.out && toughEnemy}
      />
      <GalleonCheck
        id={4302}
        checkType="Enemy"
        name="Vine Cannon Enemy"
        region="Galleon Caves"
        canGetLogic={inStage.in && toughEnemy}
        canGetBreak={inStage.out && toughEnemy}
      />
      <GalleonCheck
        id={4303}
        checkType="Enemy"
        name="Cranky Cannon Enemy"
        region="Galleon Caves"
        canGetLogic={inStage.in && toughEnemy}
        canGetBreak={inStage.out && toughEnemy}
      />
      <GalleonCheck
        id={4304}
        checkType="Enemy"
        name="Peanut Tunnel Enemy"
        region="Galleon Caves"
        canGetLogic={inStage.in && toughEnemy}
        canGetBreak={inStage.out && toughEnemy}
      />
      <GalleonCheck
        id={4306}
        checkType="Enemy"
        name="Coconut Tunnel Enemy"
        region="Galleon Caves"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
    </DropPool>
  )
}

export default CavernsEnemies
