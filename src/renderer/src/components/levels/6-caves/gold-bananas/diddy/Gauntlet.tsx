import GBPool from '@renderer/components/pools/GB'
import Miniboss from '@renderer/components/pools/Miniboss'
import { useDiddyGauntletGb } from '@renderer/hooks/caves'
import CavesCheck from '../../check'

const DiddyGauntletCabin: React.FC = () => {
  const cabinGauntlet = useDiddyGauntletGb()
  return (
  <GBPool>
  <Miniboss>
    <CavesCheck
      id={6012}
      checkType="Gauntlet/Miniboss"
      name="Diddy's Lower 5-Door Cabin"
      region="Caves Cabins"
      canGetLogic={cabinGauntlet.in}
      canGetBreak={cabinGauntlet.out}
    />
  </Miniboss>
  </GBPool>
  )
}

export default DiddyGauntletCabin
