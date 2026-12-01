import { PearlPool } from '@renderer/components/pools/Misc'
import { useTinyClams } from '@renderer/hooks/galleon'
import GalleonCheck from '../../check'

const TreasureClams: React.FC = () => {
  const clams = useTinyClams()
  return (
    <PearlPool>
      <GalleonCheck
        id={4034}
        checkType="Pearl"
        name="Treasure Chest, Center Clam"
        region="Treasure Room"
        canGetLogic={clams.in}
        canGetBreak={clams.out}
      />
      <GalleonCheck
        id={4035}
        checkType="Pearl"
        name="Treasure Chest, Front Left Clam"
        region="Treasure Room"
        canGetLogic={clams.in}
        canGetBreak={clams.out}
      />
      <GalleonCheck
        id={4036}
        checkType="Pearl"
        name="Treasure Chest, Back Left Clam"
        region="Treasure Room"
        canGetLogic={clams.in}
        canGetBreak={clams.out}
      />
      <GalleonCheck
        id={4037}
        checkType="Pearl"
        name="Treasure Chest, Back Right Clam"
        region="Treasure Room"
        canGetLogic={clams.in}
        canGetBreak={clams.out}
      />
      <GalleonCheck
        id={4038}
        checkType="Pearl"
        name="Treasure Chest, Front Right Clam"
        region="Treasure Room"
        canGetLogic={clams.in}
        canGetBreak={clams.out}
      />
    </PearlPool>
  )
}

export default TreasureClams
