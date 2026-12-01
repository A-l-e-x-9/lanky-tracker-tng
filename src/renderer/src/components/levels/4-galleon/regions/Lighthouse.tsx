import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import VanillaLighthouseDirt from '../dirt/VanillaLighthouse'
import LighthouseEnemies from '../enemies/Lighthouse'
import SeasickShip from '../gold-bananas/chunky/Seasick'
import DiddyLighthouse from '../gold-bananas/diddy/Lighthouse'
import DkLighthouse from '../gold-bananas/dk/Lighthouse'
import EnguardeChest from '../gold-bananas/lanky/Chest'
import MermaidReward from '../gold-bananas/tiny/Mermaid'
import DiddyKasplat from '../kasplats/Diddy'
import EnguardeChests from '../breakable/Lighthouse'
import LighthouseBalloons from '../balloons/Lighthouse'
import { useKRoolKontracts } from '@renderer/hooks/isles'

const LighthouseChecks: React.FC = () => {
const isBlueprintSeed = useKRoolKontracts('Blueprints') ? 'foolish' : ''
const isKRoolChallengeSeed = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge)) ? 'foolish' : ''
const kasplatsInRotation = useDonkStore(useShallow((state) => state.settings.poolBlueprints)) ? '' : 'foolish'
return (
  <>
  <div className="grid">
    <DkLighthouse />
    <VanillaLighthouseDirt />
    <LighthouseEnemies />
    <DiddyLighthouse />
    <LighthouseBalloons />
    <EnguardeChests />
    <EnguardeChest />
    <MermaidReward />
    <SeasickShip />
  </div>
    <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <DiddyKasplat />
  </div>
  </>
)
}

export default LighthouseChecks
