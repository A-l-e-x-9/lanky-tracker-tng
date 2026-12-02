import KasplatPool from '@renderer/components/pools/Kasplats'
import CentralKasplats from './Central'
import Area1Kasplats from './Area1'
import Area2Kasplats from './Area2'
import Area3Kasplats from './Area3'
import MushInteriorKasplats from './Area3Inside'
import Area4Kasplats from './Area4'

const ShuffledKasplats: React.FC = () => {
  return (
    <KasplatPool>
      <CentralKasplats />
      <Area1Kasplats />
      <Area2Kasplats />
      <Area3Kasplats />
      <MushInteriorKasplats />
      <Area4Kasplats />
    </KasplatPool>
  )
}

export default ShuffledKasplats
