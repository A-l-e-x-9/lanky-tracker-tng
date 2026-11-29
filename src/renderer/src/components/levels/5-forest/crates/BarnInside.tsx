import CratePool from '@renderer/components/pools/Crates'
import { useForestBarn } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const BarnInsideCrate: React.FC = () => {
  const barn = useForestBarn()
  return (
    <CratePool>
        <ForestCheck
          id={5063}
          checkType="Melon Crate"
          name="Thornvine Barn Melon Crate"
          region="Forest Area 1"
          canGetLogic={barn.in}
          canGetBreak={barn.out}
        />
    </CratePool>
  )
}

export default BarnInsideCrate
