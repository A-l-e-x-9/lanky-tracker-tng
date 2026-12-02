import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import BossCheck from '../boss'
import ChunkyMedal from '../medals/ChunkyMedal'
import DiddyMedal from '../medals/DiddyMedal'
import DkMedal from '../medals/DkMedal'
import LankyMedal from '../medals/LankyMedal'
import TinyMedal from '../medals/TinyMedal'
import ShopLocations from '../shops'
import MainChecks from './Main'
import MainArenas from '../arenas/Main'
import MainCrates from '../crates/Main'
import MainDirt from '../dirt/Main'
import MainKasplats from '../kasplats/Main'
import MainFairies from '../fairies/Main'
import IglooChecks from './Igloo'
import IglooArenas from '../arenas/Igloo'
import IglooCrates from '../crates/Igloo'
import IglooDirt from '../dirt/Igloo'
import IglooFairies from '../fairies/igloo-shuffled'
import IglooKasplats from '../kasplats/Igloo'
import CabinsChecks from './Cabins'
import CabinArenas from '../arenas/Cabins'
import CabinCrates from '../crates/Cabins'
import CabinDirt from '../dirt/Cabin'
import CabinFairies from '../fairies/cabin-shuffled'
import CabinKasplats from '../kasplats/Cabins'
import { useKRoolKontracts } from '@renderer/hooks/isles'

const CavesRegionChecks: React.FC = () => {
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
  </div>
    <MainChecks />
  <div className="grid">
    <MainArenas />
    <MainCrates />
    <MainDirt />
  </div>
  <div className={`grid ${(isFairySeed && fairiesInRotation)}`}>
    <MainFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <MainKasplats />
  </div>
    <IglooChecks />
  <div className="grid">
    <IglooArenas />
    <IglooCrates />
    <IglooDirt />
  </div>
  <div className={`grid ${(isFairySeed && fairiesInRotation)}`}>
    <IglooFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <IglooKasplats />
  </div>
    <CabinsChecks />
  <div className="grid">
    <CabinArenas />
    <CabinCrates />
    <CabinDirt />
  </div>
  <div className={`grid ${(isFairySeed && fairiesInRotation)}`}>
    <CabinFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <CabinKasplats />
  </div>
  <div className="grid">
    <ShopLocations />
    <BossCheck />
  </div>
</>
)
}

export default CavesRegionChecks
