import BalloonPool from '@renderer/components/pools/Balloons'
import AztecCheck from '../check'
import { useAztecLlamaTemple, useDkFreeLankyGb } from '@renderer/hooks/aztec'
import { useFeather, useGrape } from '@renderer/hooks/kongs'

const LlamaBalloons: React.FC = () => {
const canReachLankyJail = useDkFreeLankyGb()
const canReachLlamaTemple = useAztecLlamaTemple()
const hasGrapes = useGrape()
const hasFeathers = useFeather()
  return (
    <BalloonPool>
      <AztecCheck
        id={26906}
        checkType="Balloon"
        name="Lanky balloon 0 at his prison"
        region="Llama Temple"
        canGetLogic={canReachLankyJail.in && hasGrapes}
        canGetBreak={canReachLankyJail.out && hasGrapes}
      />
      <AztecCheck
        id={26907}
        checkType="Balloon"
        name="Lanky balloon 1 at his prison"
        region="Llama Temple"
        canGetLogic={canReachLankyJail.in && hasGrapes}
        canGetBreak={canReachLankyJail.out && hasGrapes}
      />
      <AztecCheck
        id={26911}
        checkType="Balloon"
        name="Tiny balloon over the Llama's swimming pool"
        region="Llama Temple"
        canGetLogic={canReachLlamaTemple.in && hasFeathers}
        canGetBreak={canReachLlamaTemple.out && hasFeathers}
      />
    </BalloonPool>
  )
}

export default LlamaBalloons
