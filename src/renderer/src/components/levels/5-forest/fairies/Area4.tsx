import FairyPool from '@renderer/components/pools/Fairies'
import { useForestOwl, useTinyAntGb } from '@renderer/hooks/forest'
import { useShuffleFairies } from '@renderer/hooks/settings'
import ForestCheck from '../check'
import { useCamera } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const canReachArea4 = useForestOwl()
  const canReachTreeStump = useTinyAntGb()
  return (
    <FairyPool>
      <ForestCheck
        id={45018}
        checkType="Fairy"
        name="Shuffled Fairy: In the big tree's tunnel"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasCam}
        canGetBreak={canReachArea4.out && hasCam}
      />
      <ForestCheck
        id={45019}
        checkType="Fairy"
        name="Shuffled Fairy: Twying to KILL THE WABBIT"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasCam}
        canGetBreak={canReachArea4.out && hasCam}
      />
      <ForestCheck
        id={45020}
        checkType="Fairy"
        name="Shuffled Fairy: At Area 4's Troff 'n' Scoff portal"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasCam}
        canGetBreak={canReachArea4.out && hasCam}
      />
      <ForestCheck
        id={45021}
        checkType="Fairy"
        name="Shuffled Fairy: Looking for The Bean™"
        region="Forest Area 4"
        canGetLogic={canReachTreeStump.in && hasCam}
        canGetBreak={canReachTreeStump.out && hasCam}
      />
    </FairyPool>
  )
}

const Area4Fairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default Area4Fairies
