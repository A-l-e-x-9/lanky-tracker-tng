import ArenaPool from '@renderer/components/pools/Arenas'
import MainArenas from './Main'
import CryptArenas from './Crypt'
import DungeonArenas from './Dungeon'
import RoomArenas from './Rooms'

const ShuffledArenas: React.FC = () => {
  return (
    <ArenaPool>
      <MainArenas />
      <CryptArenas />
      <DungeonArenas />
      <RoomArenas />
    </ArenaPool>
  )
}

export default ShuffledArenas
