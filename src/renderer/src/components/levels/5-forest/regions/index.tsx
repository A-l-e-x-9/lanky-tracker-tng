import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import BeanstalkChecks from './Beanstalk'
import BeanstalkArenas from '../arenas/Beanstalk'
import BossCheck from '../boss'
import ChunkyMedal from '../medals/ChunkyMedal'
import DiddyMedal from '../medals/DiddyMedal'
import DkMedal from '../medals/DkMedal'
import LankyMedal from '../medals/LankyMedal'
import TinyMedal from '../medals/TinyMedal'
import ShopLocations from '../shops'
import CenterChecks from './Center'
import CenterArenas from '../arenas/Center'
import CenterFairies from '../fairies/Center'
import MushExteriorChecks from './MushExterior'
import MushExteriorArenas from '../arenas/MushExterior'
import MushExteriorFairies from '../fairies/MushExterior'
import MushInteriorChecks from './MushInterior'
import MushInteriorArenas from '../arenas/MushInterior'
import MushInteriorFairies from '../fairies/MushInterior'
import OwlChecks from './Owl'
import OwlTreeArenas from '../arenas/OwlTree'
import MillsChecks from './Mills'
import MillsArenas from '../arenas/Mills'
import MillsFairies from '../fairies/Mills'
import ShuffledCrates from '../crates/Shuffled'
import ShuffledDirt from '../dirt/Shuffled'
import ShuffledFairies from '../fairies/Shuffled'
import ShuffledKasplats from '../kasplats/Shuffled'
import Area1Boxes from '../breakable/Area1'
import { useKRoolKontracts } from '@renderer/hooks/isles'

const ForestRegionChecks: React.FC = () => {
const isFairySeed = useKRoolKontracts('Fairies') ? 'foolish' : ''
const isBlueprintSeed = useKRoolKontracts('Blueprints') ? 'foolish' : ''
const isKRoolChallengeSeed = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge)) ? 'foolish' : ''
const fairiesInRotation = useDonkStore(useShallow((state) => state.settings.poolFairies)) ? '' : 'foolish'
const kasplatsInRotation = useDonkStore(useShallow((state) => state.settings.poolBlueprints)) ? '' : 'foolish'
return (
<>
  <div className="grid">
    <DkMedal />
    <DiddyMedal />
    <LankyMedal />
    <TinyMedal />
    <ChunkyMedal />
    <CenterChecks />
    <CenterArenas />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <CenterFairies />
  </div>
    <MillsChecks />
  <div className="grid">
    <MillsArenas />
    <Area1Boxes />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <MillsFairies />
  </div>
  <div className="grid">
    <BeanstalkChecks />
    <BeanstalkArenas />
  </div>
    <MushExteriorChecks />
  <div className="grid">
    <MushExteriorArenas />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <MushExteriorFairies />
  </div>
    <MushInteriorChecks />
  <div className="grid">
    <MushInteriorArenas />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <MushInteriorFairies />
  </div>
    <OwlChecks />
  <div className="grid">
    <OwlTreeArenas />
    <ShopLocations />
    <BossCheck />
    <ShuffledCrates />
    <ShuffledDirt />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <ShuffledFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <ShuffledKasplats />
  </div>
</>
)
}

export default ForestRegionChecks
