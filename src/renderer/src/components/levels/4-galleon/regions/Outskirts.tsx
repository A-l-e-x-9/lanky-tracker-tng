import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import CactusCrate from '../crates/Cactus'
import Mechfish from '../gold-bananas/diddy/Mech'
import FreeSeal from '../gold-bananas/dk/Blast'
import SealRace from '../gold-bananas/dk/Race'
import Lanky2Ship from '../gold-bananas/lanky/Switch'
import TinySub from '../gold-bananas/tiny/Sub'
import Tiny2Ship from '../gold-bananas/tiny/Switch'
import ChunkyKasplat from '../kasplats/Chunky'
import Chests5DS from '../breakable/Outskirts'
import Chests2DS from '../breakable/Lanky2DSRoom'
import ShipyardBalloons from '../balloons/Shipyard'
import { useKRoolKontracts } from '@renderer/hooks/isles'

const OutskirtsChecks: React.FC = () => {
const isBlueprintSeed = useKRoolKontracts('Blueprints') ? 'foolish' : ''
const isKRoolChallengeSeed = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge)) ? 'foolish' : ''
const kasplatsInRotation = useDonkStore(useShallow((state) => state.settings.poolBlueprints)) ? '' : 'foolish'
return (
  <>
  <div className="grid">
    <Lanky2Ship />
    <Chests2DS />
    <Tiny2Ship />
    <FreeSeal />
    <SealRace />
    <Mechfish />
    <CactusCrate />
    <TinySub />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <ChunkyKasplat />
  </div>
  <div className="grid">
    <Chests5DS />
    <ShipyardBalloons />
  </div>
  </>
)
}

export default OutskirtsChecks
