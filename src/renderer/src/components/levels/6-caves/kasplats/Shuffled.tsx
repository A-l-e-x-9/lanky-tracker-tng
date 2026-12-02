import KasplatPool from '@renderer/components/pools/Kasplats'
import MainKasplats from './Main'
import IglooKasplats from './Igloo'
import CabinKasplats from './Cabins'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canDoGiantKoshaGB = useChunkyClearGb()
const hasMonkeyport = useMonkeyport()
  return (
    <KasplatPool>
      <MainKasplats />
      <IglooKasplats />
      <CabinKasplats />
    </KasplatPool>
  )
}

const ShuffledKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default ShuffledKasplats
