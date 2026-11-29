import CratePool from '@renderer/components/pools/Crates'
import { useLlamaCrate } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const LlamaInsideCrate: React.FC = () => {
  const llama = useLlamaCrate()
  return (
    <CratePool>
        <AztecCheck
          id={2060}
          checkType="Melon Crate"
          name="Melon Crate in the Llama Temple"
          region="Llama Temple"
          canGetLogic={llama.in}
          canGetBreak={llama.out}
        />
    </CratePool>
  )
}

export default LlamaInsideCrate
