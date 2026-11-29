import IslesCheck from '../check'
import ArenaPool from '@renderer/components/pools/Arenas'
import { useShuffledArenas } from '@renderer/hooks/settings'
import { useIslesRocket, useIslesFungiIsland, useIslesUpper, useIslesCrossFungi } from '@renderer/hooks/isles'
import { useAnyKong, useRocket, useBoulderTech, useDiddy, useTiny, useDk, useTwirl, useClimbing, useVine } from '@renderer/hooks/kongs'
import { useBananaport } from '@renderer/hooks/settings'

const Shuffled: React.FC = () => {
  const isBreathing = useAnyKong()
  const jetbarrelExists = useIslesRocket()
  const canReachFungiLobby = useIslesFungiIsland()
  const hasJetbarrel = useRocket()
  const canReachAztecLobby = useIslesUpper()
  const hasBoulderTech = useBoulderTech()
  const hasDiddy = useDiddy()
  const hasTiny = useTiny()
  const canReachWaterfall = useIslesCrossFungi()
  const hasDK = useDk()
  const isHinaKagiyama = useTwirl()
  const hasClimbing = useClimbing()
  const bananaportSettings = useBananaport()
  const hasVines = useVine()
    return (
    <ArenaPool>
      <IslesCheck
        id={10003}
        checkType="Crown"
        name="Shuffled Battle Arena: On the Aztec Lobby roof"
        region="DK Island"
        canGetLogic={jetbarrelExists && canReachFungiLobby && hasJetbarrel}
        canGetBreak={((canReachAztecLobby.out && hasBoulderTech && (hasDiddy || hasTiny)) || (canReachWaterfall && (hasDK || isHinaKagiyama)))}
      />
      <IslesCheck
        id={10004}
        checkType="Crown"
        name="Shuffled Battle Arena: Under the Caves Lobby entrance"
        region="DK Island"
        canGetLogic={isBreathing && (hasClimbing || bananaportSettings != 0 || canReachWaterfall.in)}
        canGetBreak={isBreathing && canReachWaterfall.out}
      />
      <IslesCheck
        id={10006}
        checkType="Crown"
        name="Shuffled Battle Arena: At the Banana Hoard"
        region="DK Island"
        canGetLogic={hasVines && hasClimbing}
      />
      <IslesCheck
        id={10007}
        checkType="Crown"
        name="Shuffled Battle Arena: Tunnel next to Cranky"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10011}
        checkType="Crown"
        name="Shuffled Battle Arena: Top of the waterfall"
        region="DK Island"
        canGetLogic={canReachWaterfall.in}
        canGetBreak={canReachWaterfall.out}
      />
      <IslesCheck
        id={10012}
        checkType="Crown"
        name="Shuffled Battle Arena: Under tree on path to Aztec Lobby"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10013}
        checkType="Crown"
        name="Shuffled Battle Arena: Back of DK Island"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10014}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the Fungi cannon"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10015}
        checkType="Crown"
        name="Shuffled Battle Arena: On the Fungi cannon's island"
        region="DK Island"
        canGetLogic={isBreathing && canReachFungiLobby}
      />
      <IslesCheck
        id={10016}
        checkType="Crown"
        name="Shuffled Battle Arena: Next to the Aztec Lobby Tree"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10017}
        checkType="Crown"
        name="Shuffled Battle Arena: At the boulders near Caves Lobby"
        region="DK Island"
        canGetLogic={isBreathing && canReachAztecLobby.in}
        canGetBreak={isBreathing && canReachAztecLobby.out}
      />
      <IslesCheck
        id={10018}
        checkType="Crown"
        name="Shuffled Battle Arena: In front of the Aztec Lobby entrance"
        region="DK Island"
        canGetLogic={isBreathing && canReachAztecLobby.in}
        canGetBreak={isBreathing && canReachAztecLobby.out}
      />
      <IslesCheck
        id={10019}
        checkType="Crown"
        name="Shuffled Battle Arena: Behind the Aztec Lobby entrance"
        region="DK Island"
        canGetLogic={isBreathing && canReachAztecLobby.in}
        canGetBreak={isBreathing && canReachAztecLobby.out}
      />
      <IslesCheck
        id={10034}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 1 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10036}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 2 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10037}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 2 at Aztec Lobby"
        region="DK Island"
        canGetLogic={isBreathing && canReachAztecLobby.in}
        canGetBreak={isBreathing && canReachAztecLobby.out}
      />
      <IslesCheck
        id={10038}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 3 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10039}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 3 at back of DK Isle"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10040}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 4 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10042}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 5 at DK Isle start"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10066}
        checkType="Crown"
        name="Shuffled Battle Arena: On the mountain next to Cranky's"
        region="DK Island"
        canGetLogic={isBreathing && hasClimbing}
      />
      <IslesCheck
        id={10067}
        checkType="Crown"
        name="Shuffled Battle Arena: On the Treehouse Area's rear hill"
        region="DK Island"
        canGetLogic={isBreathing && hasClimbing}
      />
      <IslesCheck
        id={10068}
        checkType="Crown"
        name="Shuffled Battle Arena: On the Treehouse Area's entrance hill"
        region="DK Island"
        canGetLogic={hasClimbing && isHinaKagiyama}
        canGetBreak={hasClimbing && hasDK}
      />
      <IslesCheck
        id={10069}
        checkType="Crown"
        name="Shuffled Battle Arena: On the mountain over the Treehouse Area exit"
        region="DK Island"
        canGetLogic={hasClimbing && isHinaKagiyama}
        canGetBreak={hasClimbing && hasDK}
      />
      <IslesCheck
        id={10070}
        checkType="Crown"
        name="Shuffled Battle Arena: In the cave next to Cranky's, behind the vanilla dirt location"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10071}
        checkType="Crown"
        name="Shuffled Battle Arena: In the back of the Banana Hoard"
        region="DK Island"
        canGetLogic={hasClimbing && hasVines}
      />
      <IslesCheck
        id={10073}
        checkType="Crown"
        name="Shuffled Battle Arena: In front of the Treehouse's pool"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={10074}
        checkType="Crown"
        name="Shuffled Battle Arena: Inside the Treehouse itself"
        region="DK Island"
        canGetLogic={isBreathing && hasClimbing}
      />
    </ArenaPool>
    )
}

const DKIslandArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default DKIslandArenas
