import KasplatPool from '@renderer/components/pools/Kasplats'
import MainKasplats from './Main'
import IglooKasplats from './Igloo'
import CabinKasplats from './Cabins'

const Shuffled: React.FC = () => {
const diddyVanillaKasplat = useFunkyKasplat()
const isBreathing = useGeneralThing()
const canReachSnide = useCanAccessSnide()
const canDoTinyMiniGB = useTinyCaveGb()
const canDoGiantKoshaGB = useChunkyClearGb()
const hasBalloon = useBalloon()
const hasSlam = useSlamCaves()
const canHighGrab = useHighGrab()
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
