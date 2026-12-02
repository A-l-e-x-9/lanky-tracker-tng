import KasplatPool from '@renderer/components/pools/Kasplats'
import { useGeneralThing, useIceCastleKasplat, usePillarKasplat, useFunkyKasplat, useCanAccessSnide, useTinyCaveGb, useSlamCaves } from '@renderer/hooks/caves'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import { useAnyGun, useAnyMusic, useDive, useBalloon, useHighGrab } from '@renderer/hooks/kongs'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
const DKVanillaKasplat = useIceCastleKasplat()
const diddyVanillaKasplat = useFunkyKasplat()
const lankyVanillaKasplat = usePillarKasplat()
const isBreathing = useGeneralThing()
const hasAGun = useAnyGun()
const hasAnInstrument = useAnyMusic()
const hasDiving = useDive()
const canReachSnide = useCanAccessSnide()
const canDoTinyMiniGB = useTinyCaveGb()
const hasSlam = useSlamCaves()
const hasBalloon = useBalloon()
const canHighGrab = useHighGrab()
  return (
    <KasplatPool>
      <CavesCheck
        id={56000}
        checkType="Kasplat"
        name="Shuffled Kasplat: DK's Vanilla Location (behind the Ice Castle)"
        region="Crystal Caves Main"
        canGetLogic={DKVanillaKasplat.in}
        canGetBreak={DKVanillaKasplat.out}
      />
      <CavesCheck
        id={56001}
        checkType="Kasplat"
        name="Shuffled Kasplat: Diddy's Vanilla Location (in Tiny's room near Funky's)"
        region="Crystal Caves Main"
        canGetLogic={diddyVanillaKasplat.in}
        canGetBreak={diddyVanillaKasplat.out}
      />
      <CavesCheck
        id={56002}
        checkType="Kasplat"
        name="Shuffled Kasplat: Lanky's Vanilla Location (a high platform near Funky's)"
        region="Crystal Caves Main"
        canGetLogic={lankyVanillaKasplat.in}
        canGetBreak={lankyVanillaKasplat.out}
      />
      <CavesCheck
        id={56005}
        checkType="Kasplat"
        name="Shuffled Kasplat: Why doesn't Snide kill this one himself?"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && canReachSnide}
        canGetBreak={isBreathing.out && canReachSnide}
      />
      <CavesCheck
        id={56006}
        checkType="Kasplat"
        name="Shuffled Kasplat: Stuck in Tiny's cave near the 5DI"
        region="Crystal Caves Main"
        canGetLogic={canDoTinyMiniGB.in}
        canGetBreak={canDoTinyMiniGB.out}
      />
      <CavesCheck
        id={56010}
        checkType="Kasplat"
        name="Shuffled Kasplat: In the big rock room"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && canReachSnide}
        canGetBreak={isBreathing.out && canReachSnide}
      />
      <CavesCheck
        id={56011}
        checkType="Kasplat"
        name="Shuffled Kasplat: In the water, under DK's Blast pad"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && hasDiving.in && hasAnInstrument}
        canGetBreak={isBreathing.out && hasDiving.out}
      />
      <CavesCheck
        id={56012}
        checkType="Kasplat"
        name="Shuffled Kasplat: In the water, anchored to vanilla warp 4 near Cranky's"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && hasDiving.in && (hasAGun || hasAnInstrument)}
        canGetBreak={isBreathing.out && hasDiving.out}
      />
      <CavesCheck
        id={56013}
        checkType="Kasplat"
        name="Shuffled Kasplat: In between Funky's and the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={56014}
        checkType="Kasplat"
        name="Shuffled Kasplat: In Lanky's beetle race! D:"
        region="Crystal Caves Main"
        canGetBreak={(isBreathing.in || isBreathing.out) && hasSlam && (hasBalloon || canHighGrab)}
      />
      <CavesCheck
        id={56018}
        checkType="Kasplat"
        name="Shuffled Kasplat: In Chunky's cave at the start"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && canReachSnide}
        canGetBreak={isBreathing.out && canReachSnide}
      />
      <CavesCheck
        id={56019}
        checkType="Kasplat"
        name="Shuffled Kasplat: At the vanilla level entrance"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
    </KasplatPool>
  )
}

const MainKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default MainKasplats
