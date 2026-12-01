import BalloonPool from '@renderer/components/pools/Balloons'
import GalleonCheck from '../check'
import { usePlayGalleon, useGalleonHighTide, useArena, useGalleonCannon } from '@renderer/hooks/galleon'
import { useCoconut, useGrape, usePineapple, useHighGrab } from '@renderer/hooks/kongs'

const CaveBalloons: React.FC = () => {
const isBreathing = usePlayGalleon()
const highTide = useGalleonHighTide()
const canReachArena = useArena()
const canReachCannonGame = useGalleonCannon()
const hasCoconuts = useCoconut()
const hasGrapes = useGrape()
const hasPineapples = usePineapple()
const highGrab = useHighGrab()
  return (
    <BalloonPool>
      <GalleonCheck
        id={46901}
        checkType="Balloon"
        name="DK's balloon in front of Chunky's three chests"
        region="Galleon Caves"
        canGetLogic={isBreathing.in && hasCoconuts}
        canGetBreak={isBreathing.out && hasCoconuts}
      />
      <GalleonCheck
        id={46906}
        checkType="Balloon"
        name="Lanky's first balloon at the Battle Arena"
        region="Galleon Caves"
        canGetLogic={canReachArena.in && hasGrapes}
        canGetBreak={canReachArena.out && hasGrapes}
      />
      <GalleonCheck
        id={46907}
        checkType="Balloon"
        name="Lanky's second balloon at the Battle Arena"
        region="Galleon Caves"
        canGetLogic={canReachArena.in && hasGrapes}
        canGetBreak={canReachArena.out && hasGrapes}
      />
      <GalleonCheck
        id={46913}
        checkType="Balloon"
        name="Chunky's balloon in front of his cannon game"
        region="Galleon Caves"
        canGetLogic={canReachCannonGame.in && highTide && hasPineapples}
        canGetBreak={canReachCannonGame.out && highGrab && hasPineapples}
      />
    </BalloonPool>
  )
}

export default CaveBalloons\
