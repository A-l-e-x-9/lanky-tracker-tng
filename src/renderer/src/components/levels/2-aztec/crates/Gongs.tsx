import CratePool from '@renderer/components/pools/Crates'
import { useAztecBack } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const GongCrate: React.FC = () => {
  const aztecBack = useAztecBack()
  return (
    <CratePool>
        <AztecCheck
          id={2062}
          checkType="Melon Crate"
          name="Crate Near the Gong Tower"
          region="Aztec Main Area"
          canGetLogic={aztecBack.in}
          canGetBreak={aztecBack.out}
        />
    </CratePool>
  )
}

export default GongCrate
