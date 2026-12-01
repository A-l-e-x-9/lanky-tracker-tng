import KasplatPool from '@renderer/components/pools/Kasplats'
import { useGeneralThing, /*useBarnKasplat, useMushInteriorKasplat, useOwlKasplat, useMushExteriorKasplat, useNightKasplat, useForestBean, useForestMushroomTop, useForestOwl, useForestDay, useForestMushroomRoof, useLankyMushGb, useForestSpiderBoss, useSlamForest, useForestNight*/ } from '@renderer/hooks/forest'
import { useShuffleKasplats } from '@renderer/hooks/settings'
//import { useClimbing, useAnyGun, useAnyMusic, useOrange, useDive, useBalloon, useDiddy, useChunky } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
/*const DKVanillaKasplat = useBarnKasplat()
const diddyVanillaKasplat = useMushInteriorKasplat()
const lankyVanillaKasplat = useOwlKasplat()
const tinyVanillaKasplat = useMushExteriorKasplat()
const chunkyVanillaKasplat = useNightKasplat()*/
const isBreathing = useGeneralThing()
/*const canPlantTheBean = useForestBean()
const canReachTopOfShroom = useForestMushroomTop()
const canReachArea4 = useForestOwl()
const isDay = useForestDay()
const isNight = useForestNight()
const canReachLankySwitch = useForestMushroomRoof()
const canReachLankyRooms = useLankyMushGb()
const canReachSpydar = useForestSpiderBoss()
const hasClimbing = useClimbing()
const hasAGun = useAnyGun()
const hasAnInstrument = useAnyMusic()
const hasOranges = useOrange()
const hasDiving = useDive()
const hasBalloon = useBalloon()
const hasDiddy = useDiddy()
const hasChunky = useChunky()
const hasSlam = useSlamForest()*/
  return (
    <KasplatPool>
      <ForestCheck
        id={55011}
        name="Shuffled Kasplat: Behind the clock"
        region="Forest Central Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
    </KasplatPool>
  )
}

const CentralKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default CentralKasplats
