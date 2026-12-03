import FairyPool from '@renderer/components/pools/Fairies'
import MainFairies from './Main'
import CryptFairies from './Crypt'
import DungeonFairies from './Dungeon'
import ShuffledRoomFairies from './room-shuffled'

const ShuffledFairies: React.FC = () => {
  return (
    <FairyPool>
      <MainFairies />
      <CryptFairies />
      <DungeonFairies />
      <ShuffledRoomFairies />
    </FairyPool>
  )
}

export default ShuffledFairies
