import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import MainDirt from './Main'
import CryptDirt from './Crypt'
import DungeonDirt from './Dungeon'
import RoomDirt from './Rooms'

const ShuffledDirt: React.FC = () => {
  return (
    <RainbowCoinPool>
      <MainDirt />
      <CryptDirt />
      <DungeonDirt />
      <RoomDirt />
    </RainbowCoinPool>
  )
}

export default ShuffledDirt
