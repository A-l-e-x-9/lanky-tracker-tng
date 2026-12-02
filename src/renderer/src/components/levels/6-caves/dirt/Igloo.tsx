//import useDonkStore from '@renderer/store'
//import { useShallow } from 'zustand/react/shallow'
import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt, useKoshaDirt, useChunkyClearGb, useTinyPortGb, useCavesIgloo, useLankyIglooGb } from '@renderer/hooks/caves'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useTwirl, useShockwave, useRocket, useBongos, useGuitar, useSax } from '@renderer/hooks/kongs'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const vanillaDirt = useKoshaDirt()
const canDoKoshaGB = useChunkyClearGb()
const canDoTinyIglooGB = useTinyPortGb()
const isHinaKagiyama = useTwirl()
const canReachIgloo = useCavesIgloo()
const canDoLanky5DI = useLankyIglooGb()
const hasJetbarrel = useRocket()
const hasBongoes = useBongos()
const hasGuitar = useGuitar()
const hasSax = useSax()
  return (
    <RainbowCoinPool>
      <CavesCheck
        id={36001}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Dirt (in the Giant Kosha's area)"
        region="Caves Igloo"
        canGetLogic={vanillaDirt.in}
        canGetBreak={vanillaDirt.out}
      />
      <CavesCheck
        id={36002}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In Tiny's Monkeyport igloo"
        region="Caves Igloo"
        canGetLogic={canDoTinyIglooGB.in && hasShockwave}
        canGetBreak={canDoTinyIglooGB.out && hasShockwave}
      />
      <CavesCheck
        id={36003}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In the Giant Kosha igloo"
        region="Caves Igloo"
        canGetLogic={canDoKoshaGB.in && hasShockwave}
        canGetBreak={canDoKoshaGB.out && hasShockwave}
      />
      <CavesCheck
        id={36004}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On a pillar near the Monkeyport igloo"
        region="Caves Igloo"
        canGetLogic={isBreathing.in && (hasJetbarrel || isHinaKagiyama)}
        canGetBreak={isBreathing.out && (hasJetbarrel || isHinaKagiyama)}
      />
      <CavesCheck
        id={36005}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On top of the 5DI"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36006}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Under the 5DI area's Tag Barrel"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36041}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 1 at igloos"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36044}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 3 at igloos"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36050}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind DK's 5DI maze"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasBongoes && hasShockwave}
        canGetBreak={canReachIgloo.out && hasBongoes && hasShockwave}
      />
      <CavesCheck
        id={36051}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In Diddy's 5DI room"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasGuitar && hasShockwave}
        canGetBreak={canReachIgloo.out && hasGuitar && hasShockwave}
      />
      <CavesCheck
        id={36052}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: A high platform in Lanky's 5DI room"
        region="Caves Igloo"
        canGetLogic={canDoLanky5DI.in && hasShockwave}
        canGetBreak={canDoLanky5DI.out && hasShockwave}
      />
      <CavesCheck
        id={36053}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Opposite Tiny's 5DI room entrance"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasSax && hasShockwave}
        canGetBreak={canReachIgloo.out && hasSax && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const IglooDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default IglooDirt
