import FairyPool from '@renderer/components/pools/Fairies'
import MainFairies from './Main'
import IglooFairies from './igloo-shuffled'
import CabinFairies from './cabin-shuffled'

const ShuffledFairies: React.FC = () => {
  return (
    <FairyPool>
      <MainFairies />
      <IglooFairies />
      <CabinFairies />
    </FairyPool>
  )
}

export default ShuffledFairies
