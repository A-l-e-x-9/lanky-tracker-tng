import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import BarnInsideCrate from '../crates/BarnInside'
import BarnOutsideCrate from '../crates/BarnOutside'
import RaftersCrate from '../crates/Rafters'
import MillsGrassDirt from '../dirt/MillsGrass'
import MillsEnemies from '../enemies/Mills'
import BarnFairy from '../fairies/Barn'
import RaftersFairy from '../fairies/Rafters'
import ChunkyMill from '../gold-bananas/chunky/Mill'
import DarkRafters from '../gold-bananas/diddy/Rafters'
import MillWinch from '../gold-bananas/diddy/Winch'
import DkBarn from '../gold-bananas/dk/Barn'
import DkMill from '../gold-bananas/dk/Mill'
import LankyMill from '../gold-bananas/lanky/Mill'
import SpiderBoss from '../gold-bananas/tiny/Spider'
import DkKasplat from '../kasplats/Dk'
import MillBackKeg from '../boulders/MillBackKeg'
import MillFrontKeg1 from '../boulders/MillFrontKeg1'
import MillFrontKeg2 from '../boulders/MillFrontKeg2'
import { useKRoolKontracts } from '@renderer/hooks/isles'
import { Area1 as Area1Balloons } from '../balloons/Area1'

const MillsChecks: React.FC = () => {
const isFairySeed = useKRoolKontracts('Fairies') ? 'foolish' : ''
const isBlueprintSeed = useKRoolKontracts('Blueprints') ? 'foolish' : ''
const isKRoolChallengeSeed = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge)) ? 'foolish' : ''
const fairiesInRotation = useDonkStore(useShallow((state) => state.settings.poolFairies)) ? '' : 'foolish'
const kasplatsInRotation = useDonkStore(useShallow((state) => state.settings.poolBlueprints)) ? '' : 'foolish'
return (
  <>
  <div className="grid">
    <MillsGrassDirt />
    <RaftersCrate />
    <DarkRafters />
    <MillWinch />
    <DkMill />
    <ChunkyMill />
    <MillBackKeg />
    <MillFrontKeg1 />
    <MillFrontKeg2 />
    <BarnOutsideCrate />
    <DkBarn />
    <BarnInsideCrate />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <RaftersFairy />
    <BarnFairy />
  </div>
  <div className="grid">
    <LankyMill />
    <SpiderBoss />
    <MillsEnemies />
    <Area1Balloons />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <DkKasplat />
  </div>
  </>
)
}

export default MillsChecks
