import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useShuffleDirt } from '@renderer/hooks/settings'
import JapesCheck from '../check'
import { useJapesKongGates, useJapesRambi, useRambiCrate } from '@renderer/hooks/japes'
import { useStand, useShockwave } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
const hasShockwave = useShockwave()
const canReachStormyZone = useJapesKongGates()
const hasOStand = useStand()
const hasRambi = useJapesRambi()
const canDoVanillaCrate2 = useRambiCrate()
  return (
    <RainbowCoinPool>
      <JapesCheck
        id={31012}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the vine pit"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31013}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In the vine pit"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31014}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On Lanky's &quot;useless&quot; slope"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasOStand && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31015}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On the left of Lanky's &quot;useless&quot; slope"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasOStand && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31016}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: The Stormy Tunnel's 4-way intersection"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31017}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind Chunky's hut switch"
        region="Stormy Area"
        canGetLogic={canDoVanillaCrate2.in && hasShockwave}
        canGetBreak={canDoVanillaCrate2.out && hasShockwave}
      />
      <JapesCheck
        id={31018}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: The Banana Fairy's pool"
        region="Stormy Area"
        canGetLogic={hasRambi.in && hasShockwave}
        canGetBreak={hasRambi.out && hasShockwave}
      />
      <JapesCheck
        id={31019}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind Lanky's Hut"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31020}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind DK's hut"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31021}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Rambi's cage"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31022}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind Cranky's"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31038}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 4, Stormy Tunnel entrance"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
      <JapesCheck
        id={31039}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 4, in front of Cranky's"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasShockwave}
        canGetBreak={canReachStormyZone.out && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const StormyDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default StormyDirt
