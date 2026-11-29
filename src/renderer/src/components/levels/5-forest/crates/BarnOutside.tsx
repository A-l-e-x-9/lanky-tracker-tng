import CratePool from '@renderer/components/pools/Crates'
import { useForestDusk, useForestNight } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const BarnOutsideCrate: React.FC = () => {
  const night = useForestNight()
  const dusk = useForestDusk()
  return (
    <CratePool>
        <ForestCheck
          id={5062}
          checkType="Melon Crate"
          name="Melon Crate Outside Thornvine Barn"
          region="Forest Area 1"
          canGetLogic={dusk.in || night.in}
          canGetBreak={dusk.out || night.out}
        />
      </VanillaCrate>
    </CratePool>
  )
}

export default BarnOutsideCrate
