import DropPool from '@renderer/components/pools/Drops'
import { useAztecLlamaTemple, useMatchGame64Portal } from '@renderer/hooks/aztec'
import { useDefeatToughEnemy } from '@renderer/hooks/enemies'
import { useGrape } from '@renderer/hooks/kongs'
import AztecCheck from '../check'

const LlamaTempleEnemies: React.FC = () => {
  const llama = useAztecLlamaTemple()
  const klaptrap = useDefeatToughEnemy()
  const hasGrapes = useGrape()
  const DKPortal = useMatchGame64Portal()
  return (
    <DropPool>
      <AztecCheck
        id={2354}
        checkType="Enemy"
        name="Enemy at Music Pad to Free Lanky"
        region="Llama Temple"
        canGetLogic={llama.in && klaptrap}
        canGetBreak={llama.out && klaptrap}
      />
      <AztecCheck
        id={2355}
        checkType="Enemy"
        name="Enemy at Music Pad to Raise Statues"
        region="Llama Temple"
        canGetLogic={llama.in && klaptrap}
        canGetBreak={llama.out && klaptrap}
      />
      <AztecCheck
        id={2356}
        checkType="Enemy"
        name="Enemy 0 in the Matching Room"
        region="Llama Temple"
        canGetLogic={(llama.in && hasGrapes) || DKPortal}
        canGetBreak={(llama.out && hasGrapes) || DKPortal}
      />
      <AztecCheck
        id={2357}
        checkType="Enemy"
        name="Enemy 1 in the Matching Room"
        region="Llama Temple"
        canGetLogic={(llama.in && hasGrapes) || DKPortal}
        canGetBreak={(llama.out && hasGrapes) || DKPortal}
      />
      <AztecCheck
        id={2358}
        checkType="Enemy"
        name="Enemy at Right of Pool"
        region="Llama Temple"
        canGetLogic={llama.in}
        canGetBreak={llama.out}
      />
      <AztecCheck
        id={2359}
        checkType="Enemy"
        name="Enemy at Left of Pool"
        region="Llama Temple"
        canGetLogic={llama.in}
        canGetBreak={llama.out}
      />
      <AztecCheck
        id={2360}
        checkType="Enemy"
        name="Enemy at Melon Crate"
        region="Llama Temple"
        canGetLogic={llama.in && klaptrap}
        canGetBreak={llama.out && klaptrap}
      />
      <AztecCheck
        id={2361}
        checkType="Enemy"
        name="Enemy at Quicksand Tunnel Opening Switch"
        region="Llama Temple"
        canGetLogic={llama.in && klaptrap}
        canGetBreak={llama.out && klaptrap}
      />
    </DropPool>
  )
}

export default LlamaTempleEnemies
