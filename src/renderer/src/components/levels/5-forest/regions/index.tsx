import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import BeanstalkChecks from './Beanstalk'
import BeanstalkArenas from '../arenas/Beanstalk'
import Area2Crates from '../crates/Area2'
import Area2Dirt from '../dirt/Area2'
import Area2Kasplats from '../kasplats/Area2'
import BossCheck from '../boss'
import ChunkyMedal from '../medals/ChunkyMedal'
import DiddyMedal from '../medals/DiddyMedal'
import DkMedal from '../medals/DkMedal'
import LankyMedal from '../medals/LankyMedal'
import TinyMedal from '../medals/TinyMedal'
import ShopLocations from '../shops'
import CenterChecks from './Center'
import CenterArenas from '../arenas/Center'
import CentralCrates from '../crates/Central'
import CentralDirt from '../dirt/Central'
import CenterFairies from '../fairies/Center'
import CentralKasplats from '../kasplats/Central'
import MushExteriorChecks from './MushExterior'
import MushExteriorArenas from '../arenas/MushExterior'
import Area3Crates from '../crates/Area3'
import Area3Dirt from '../dirt/Area3'
import MushExteriorFairies from '../fairies/MushExterior'
import Area3Kasplats from '../kasplats/Area3'
import MushInteriorChecks from './MushInterior'
import MushInteriorArenas from '../arenas/MushInterior'
import MushInteriorCrates from '../crates/Area3Inside'
import MushInteriorDirt from '../dirt/Area3Inside'
import MushInteriorFairies from '../fairies/MushInterior'
import MushInteriorKasplats from '../kasplats/Area3Inside'
import OwlChecks from './Owl'
import OwlTreeArenas from '../arenas/OwlTree'
import Area4Crates from '../crates/Area4'
import Area4Dirt from '../dirt/Area4'
import Area4Fairies from '../fairies/Area4'
import Area4Kasplats from '../kasplats/Area4'
import MillsChecks from './Mills'
import MillsArenas from '../arenas/Mills'
import Area1Crates from '../crates/Area1'
import Area1Dirt from '../dirt/Area1'
import Area1Kasplats from '../kasplats/Area1'
import MillsFairies from '../fairies/Mills'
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
    <CentralCrates />
    <CentralDirt />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <CenterFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <CentralKasplats />
  </div>
    <MillsChecks />
  <div className="grid">
    <MillsArenas />
    <Area1Boxes />
    <Area1Crates />
    <Area1Dirt />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <MillsFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <Area1Kasplats />
  </div>
  <div className="grid">
    <BeanstalkChecks />
    <BeanstalkArenas />
    <Area2Crates />
    <Area2Dirt />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <Area2Kasplats />
  </div>
    <MushExteriorChecks />
  <div className="grid">
    <MushExteriorArenas />
    <Area3Crates />
    <Area3Dirt />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <MushExteriorFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <Area3Kasplats />
  </div>
    <MushInteriorChecks />
  <div className="grid">
    <MushInteriorArenas />
    <MushInteriorCrates />
    <MushInteriorDirt />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <MushInteriorFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <MushInteriorKasplats />
  </div>
    <OwlChecks />
  <div className="grid">
    <OwlTreeArenas />
    <Area4Crates />
    <Area4Dirt />
    <Area4Fairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <Area4Kasplats />
  </div>
  <div className="grid">
    <ShopLocations />
    <BossCheck />
  </div>
</>
)
}

export default ForestRegionChecks
