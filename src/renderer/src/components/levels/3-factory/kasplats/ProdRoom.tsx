import KasplatPool from '@renderer/components/pools/Kasplats'
import { useShuffleKasplats, useBananaportAll } from '@renderer/hooks/settings'
import FactoryCheck from '../check'
import { useGeneralThing, useProductionTopKasplat, useProductionBaseKasplat, useFactoryProductionEnabled, useFactoryProductionTop, useCrusherPortal } from '@renderer/hooks/factory'
import { useClimbing, useDk, useTwirl } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
const DKVanillaKasplat = useProductionTopKasplat()
const diddyVanillaKasplat = useProductionBaseKasplat()
const isBreathing = useGeneralThing()
const canDoTinyProd = useFactoryProductionTop()
const hasClimbing = useClimbing()
const hasAllBananaports = useBananaportAll()
const isHinaKagiyama = useTwirl()
const hasDK = useDk()
const prodRoomOn = useFactoryProductionEnabled()
const hasPortal = useCrusherPortal()
  return (
    <KasplatPool>
      <FactoryCheck
        id={53000}
        checkType="Kasplat"
        name="Shuffled Kasplat: DK's Vanilla Location (top of the Prod)"
        region="Prod Room"
        canGetLogic={DKVanillaKasplat.in}
        canGetBreak={DKVanillaKasplat.out}
      />
      <FactoryCheck
        id={53001}
        checkType="Kasplat"
        name="Shuffled Kasplat: Diddy's Vanilla Location (bottom of the Prod)"
        region="Prod Room"
        canGetLogic={diddyVanillaKasplat.in}
        canGetBreak={diddyVanillaKasplat.out}
      />
      <FactoryCheck
        id={53007}
        checkType="Kasplat"
        name="Shuffled Kasplat: Halfway down the hatch"
        region="Prod Room"
        canGetLogic={isBreathing.in && (hasClimbing || hasAllBananaports)}
        canGetBreak={isBreathing.out}
      />
      <FactoryCheck
        id={53009}
        checkType="Kasplat"
        name="Shuffled Kasplat: A step up in the Prod Room"
        region="Prod Room"
        canGetLogic={isBreathing.in && (canDoTinyProd.in || prodRoomOn.in || hasAllBananaports)}
        canGetBreak={isBreathing.out && (canDoTinyProd.out || prodRoomOn.out)}
      />
      <FactoryCheck
        id={53014}
        checkType="Kasplat"
        name="Shuffled Kasplat: In the crusher"
        region="Prod Room"
        canGetLogic={prodRoomOn.in || hasPortal}
        canGetBreak={prodRoomOn.out || hasPortal}
      />
      <FactoryCheck
        id={53015}
        checkType="Kasplat"
        name="Shuffled Kasplat: Past Tiny's Prod Room GB"
        region="Prod Room"
        canGetLogic={canDoTinyProd.in && isHinaKagiyama}
        canGetBreak={canDoTinyProd.out && hasDK}
      />
    </KasplatPool>
  )
}

const ProdRoomKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default ProdRoomKasplats
