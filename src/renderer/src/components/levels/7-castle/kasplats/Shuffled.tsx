import KasplatPool from '@renderer/components/pools/Kasplats'
import CastleMainKasplats from './CastleMain'
import CryptKasplats from './Crypt'
import DungeonKasplats from './Dungeon'
import RoomKasplats from './Rooms'

const ShuffledKasplats: React.FC = () => {
  return (
    <KasplatPool>
      <CastleMainKasplats />
      <CryptKasplats />
      <DungeonKasplats />
      <RoomKasplats />
    </KasplatPool>
  )
}

export default ShuffledKasplats
