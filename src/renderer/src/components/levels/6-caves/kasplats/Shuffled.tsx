import KasplatPool from '@renderer/components/pools/Kasplats'
import MainKasplats from './Main'
import IglooKasplats from './Igloo'
import CabinKasplats from './Cabins'

const ShuffledKasplats: React.FC = () => {
  return (
    <KasplatPool>
      <MainKasplats />
      <IglooKasplats />
      <CabinKasplats />
    </KasplatPool>
  )
}

export default ShuffledKasplats
