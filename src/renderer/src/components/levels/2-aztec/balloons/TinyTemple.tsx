import BalloonPool from '@renderer/components/pools/Balloons'
import AztecCheck from '../check'
import { useAztecTinyTemple, useTinyTempleIce } from '@renderer/hooks/aztec'
import { useDive, useFeather, usePineapple } from '@renderer/hooks/kongs'

const TTBalloons: React.FC = () => {
const canReachTT = useAztecTinyTemple()
const TTIce = useTinyTempleIce()
const hasDiving = useDive()
const hasFeathers = useFeather()
const hasPineapples = usePineapple()
  return (
    <BalloonPool>
      <AztecCheck
        id={26909}
        checkType="Balloon"
        name="Tiny balloon 0 in her prison room"
        region="Tiny Temple"
        canGetLogic={canReachTT.in && TTIce && hasDiving.in && hasFeathers}
        canGetBreak={canReachTT.out && TTIce && hasDiving.out && hasFeathers}
      />
      <AztecCheck
        id={26910}
        checkType="Balloon"
        name="Tiny balloon 1 in her prison room"
        region="Tiny Temple"
        canGetLogic={canReachTT.in && TTIce && hasDiving.in && hasFeathers}
        canGetBreak={canReachTT.out && TTIce && hasDiving.out && hasFeathers}
      />
      <AztecCheck
        id={26912}
        checkType="Balloon"
        name="Chunky balloon in the Necky room"
        region="Tiny Temple"
        canGetLogic={canReachTT.in && TTIce && hasDiving.in && hasPineapples}
        canGetBreak={canReachTT.out && TTIce && hasDiving.out && hasPineapples}
      />
    </BalloonPool>
  )
}

export default TTBalloons
