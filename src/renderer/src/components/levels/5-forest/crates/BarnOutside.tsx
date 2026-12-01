import CratePool from '@renderer/components/pools/Crates'
import { useNightSwitch, useForestNight } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const BarnOutsideCrate: React.FC = () => {
  const night = useForestNight() && useNightSwitch()
  return (
    <CratePool>
        <ForestCheck
          id={5062}
          checkType="Melon Crate"
          name="Melon Crate Outside Thornvine Barn"
          region="Forest Area 1"
          canGetLogic={night.in}
          canGetBreak={night.out}
        />
    </CratePool>
  )
}

export default BarnOutsideCrate
