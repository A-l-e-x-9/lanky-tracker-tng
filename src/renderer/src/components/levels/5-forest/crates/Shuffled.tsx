import CratePool from '@renderer/components/pools/Crates'
import CentralCrates from './Central'
import Area1Crates from './Area1'
import Area2Crates from './Area2'
import Area3Crates from './Area3'
import MushInteriorCrates from './Area3Inside'
import Area4Crates from './Area4'

const ShuffledCrates: React.FC = () => {
  return (
    <CratePool>
      <CentralCrates />
      <Area1Crates />
      <Area2Crates />
      <Area3Crates />
      <MushInteriorCrates />
      <Area4Crates />
    </CratePool>
  )
}

export default ShuffledCrates
