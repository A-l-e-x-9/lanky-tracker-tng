import CratePool from '@renderer/components/pools/Crates'
import CabinCrates from './Cabins'
import IglooCrates from './Igloo'
import MainCrates from './Main'

const ShuffledCrates: React.FC = () => {
  return (
    <CratePool>
      <MainCrates />
      <IglooCrates />
      <CabinCrates />
    </CratePool>
  )
}

export default ShuffledCrates
