import CratePool from '@renderer/components/pools/Crates'
import { useLlamaOutsideCrate } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const LlamaOutsideCrate: React.FC = () => {
  const outside = useLlamaOutsideCrate()
  return (
    <CratePool>
        <AztecCheck
          id={2061}
          checkType="Melon Crate"
          name="Crate on top of the Llama Temple"
          region="Aztec Main Area"
          canGetLogic={outside.in}
          canGetBreak={outside.out}
        />
    </CratePool>
  )
}

export default LlamaOutsideCrate
