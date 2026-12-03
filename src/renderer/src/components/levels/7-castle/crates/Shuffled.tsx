import CratePool from '@renderer/components/pools/Crates'
import CastleMainCrates from './Main'
import CryptCrates from './Crypt'
import DungeonCrates from './Dungeon'
import RoomCrates from './Rooms'

const ShuffledCrates: React.FC = () => {
  return (
    <CratePool>
      <CastleMainCrates />
      <CryptCrates />
      <DungeonCrates />
      <RoomCrates />
    </CratePool>
  )
}

export default ShuffledCrates
