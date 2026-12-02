import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import MainDirt from './Main'
import IglooDirt from './Igloo'
import CabinDirt from './Cabin'

const ShuffledDirt: React.FC = () => {
  return (
    <RainbowCoinPool>
      <MainDirt />
      <IglooDirt />
      <CabinDirt />
    </RainbowCoinPool>
  )
}

export default ShuffledDirt
