import FairyPool from '@renderer/components/pools/Fairies'
import { useLlamaFairy } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const LlamaFairy: React.FC = () => {
  const llama = useLlamaFairy()
  return (
    <FairyPool>
        <AztecCheck
          id={2080}
          checkType="Fairy"
          name="That Damn Methed-Out Llama Temple Fairy"
          region="Llama Temple"
          canGetLogic={llama.in}
          canGetBreak={llama.out}
        />
    </FairyPool>
  )
}

export default LlamaFairy
