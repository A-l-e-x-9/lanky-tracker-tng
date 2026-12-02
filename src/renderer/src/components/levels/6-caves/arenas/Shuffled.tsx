import ArenaPool from '@renderer/components/pools/Arenas'
import MainArenas from './Main'
import IglooArenas from './Igloo'
import CabinArenas from './Cabins'

const ShuffledArenas: React.FC = () => {
  return (
    <ArenaPool>
      <MainArenas />
      <IglooArenas />
      <CabinArenas />
    </ArenaPool>
  )
}

export default ShuffledArenas
