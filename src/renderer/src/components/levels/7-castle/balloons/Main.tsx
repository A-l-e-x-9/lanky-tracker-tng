import BalloonPool from '@renderer/components/pools/Balloons'
import { useGeneralThing, useCastleTree, useChunkyTreeGb } from '@renderer/hooks/castle'
import { useCoconut, usePunch, usePineapple } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const MainBalloons: React.FC = () => {
const isBreathing = useGeneralThing()
const canReachTree = useCastleTree()
const hasCoconuts = useCoconut()
const canDoChunkyTreeGB = useChunkyTreeGb()
const falconPunch = usePunch()
const hasPineapples = usePineapple()
  return (
    <BalloonPool>
      <CastleCheck
        id={76901}
        checkType="Balloon"
        name="DK's balloon in the tree"
        region="Creepy Castle Main"
        canGetLogic={canReachTree.in && hasCoconuts}
        canGetBreak={canReachTree.out && hasCoconuts}
      />
      <CastleCheck
        id={76915}
        checkType="Balloon"
        name="Chunky's balloon in the tree"
        region="Creepy Castle Main"
        canGetLogic={canDoChunkyTreeGB.out}
        canGetBreak={canDoChunkyTreeGB.out}
      />
      <CastleCheck
        id={76916}
        checkType="Balloon"
        name="Chunky's balloon in his tool shed"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && falconPunch && hasPineapples}
        canGetBreak={isBreathing.out && falconPunch && hasPineapples}
      />
    </BalloonPool>
  )
}

export default MainBalloons
