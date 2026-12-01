import FairyPool from '@renderer/components/pools/Fairies'
import CenterFairies from './Center'
import MillsFairies from './Mills'
import MushExteriorFairies from './MushExterior'
import MushInteriorFairies from './MushInterior'
import Area4Fairies from './Area4'

const ShuffledFairies: React.FC = () => {
  return (
    <FairyPool>
      <CenterFairies />
      <MillsFairies />
      <MushExteriorFairies />
      <MushInteriorFairies />
      <Area4Fairies />
    </FairyPool>
  )
}

export default ShuffledFairies
