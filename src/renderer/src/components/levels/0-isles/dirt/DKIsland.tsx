import IslesCheck from '../check'
import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useGeneralDirt, useIslesUpper, useIslesCrossFungi, useAztecDirt, useUnderCaveDirt, useIslesFungiIsland } from '@renderer/hooks/isles'
import { useDk, useTwirl, useClimbing, useVine, useShockwave } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
  const isBreathing = useGeneralDirt()
  const canReachAztecLobby = useIslesUpper()
  const canReachWaterfall = useIslesCrossFungi()
  const hasDK = useDk()
  const isHinaKagiyama = useTwirl()
  const hasClimbing = useClimbing()
  const hasVines = useVine()
  const canDoIslesDirt2 = useAztecDirt()
  const canDoIslesDirt3 = useUnderCaveDirt()
  const canDoIslesDirt5 = hasVines && hasClimbing
  const hasShockwave = useShockwave()
  const canReachFungiLobby = useIslesFungiIsland()
    return (
    <RainbowCoinPool>
      <IslesCheck
        id={30003}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Location 2 (on the Aztec Lobby roof)"
        region="DK Island"
        canGetLogic={canDoIslesDirt2.in}
        canGetBreak={canDoIslesDirt2.out}
      />
      <IslesCheck
        id={30004}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Location 3 (under the Caves Lobby entrance)"
        region="DK Island"
        canGetLogic={canDoIslesDirt3.in}
        canGetBreak={canDoIslesDirt3.out}
      />
      <IslesCheck
        id={30006}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Location 5 (at the Banana Hoard)"
        region="DK Island"
        canGetLogic={isBreathing && canDoIslesDirt5}
      />
      <IslesCheck
        id={30007}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Location 6 (tunnel next to Cranky)"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30011}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Top of the waterfall"
        region="DK Island"
        canGetLogic={canReachWaterfall.in && hasShockwave}
        canGetBreak={canReachWaterfall.out && hasShockwave}
      />
      <IslesCheck
        id={30012}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Under tree on path to Aztec Lobby"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30013}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Back of DK Island"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30014}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the Fungi cannon"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30015}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On the Fungi cannon's island"
        region="DK Island"
        canGetLogic={canReachFungiLobby && hasShockwave}
      />
      <IslesCheck
        id={30016}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Next to the Aztec Lobby Tree"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30017}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At the boulders near Caves Lobby"
        region="DK Island"
        canGetLogic={canReachAztecLobby.in && hasShockwave}
        canGetBreak={canReachAztecLobby.out && hasShockwave}
      />
      <IslesCheck
        id={30018}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In front of the Aztec Lobby entrance"
        region="DK Island"
        canGetLogic={canReachAztecLobby.in && hasShockwave}
        canGetBreak={canReachAztecLobby.out && hasShockwave}
      />
      <IslesCheck
        id={30019}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind the Aztec Lobby entrance"
        region="DK Island"
        canGetLogic={canReachAztecLobby.in && hasShockwave}
        canGetBreak={canReachAztecLobby.out && hasShockwave}
      />
      <IslesCheck
        id={30034}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 1 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30036}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 2 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30037}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 2 at Aztec Lobby"
        region="DK Island"
        canGetLogic={canReachAztecLobby.in && hasShockwave}
        canGetBreak={canReachAztecLobby.out && hasShockwave}
      />
      <IslesCheck
        id={30038}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 3 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30039}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 3 at back of DK Isle"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30040}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 4 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30042}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 5 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30066}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On the mountain next to Cranky's"
        region="DK Island"
        canGetLogic={hasClimbing && hasShockwave}
      />
      <IslesCheck
        id={30067}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On the Treehouse Area's rear hill"
        region="DK Island"
        canGetLogic={hasClimbing && hasShockwave}
      />
      <IslesCheck
        id={30068}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On the Treehouse Area's entrance hill"
        region="DK Island"
        canGetLogic={hasClimbing && isHinaKagiyama && hasShockwave}
        canGetBreak={hasClimbing && hasDK && hasShockwave}
      />
      <IslesCheck
        id={30069}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On the mountain over the Treehouse Area exit"
        region="DK Island"
        canGetLogic={hasClimbing && isHinaKagiyama && hasShockwave}
        canGetBreak={hasClimbing && hasDK && hasShockwave}
      />
      <IslesCheck
        id={30070}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In the cave next to Cranky's, behind the vanilla dirt location"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30071}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In the back of the Banana Hoard"
        region="DK Island"
        canGetLogic={hasClimbing && hasVines && hasShockwave}
      />
      <IslesCheck
        id={30073}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In front of the Treehouse's pool"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={30074}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside the Treehouse itself"
        region="DK Island"
        canGetLogic={hasClimbing && hasShockwave}
      />
    </RainbowCoinPool>
    )
}

const DKIslandDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default DKIslandDirt
