import ArenaPool from '@renderer/components/pools/Arenas'
import { useGeneralThing, useLankyGreenhouseGb, useArena, useSlamCastle, useOpenCrypt } from '@renderer/hooks/castle'
import { useShuffledArenas } from '@renderer/hooks/settings'
import { useClimbing, useRocket, useDiddy, useDk, usePunch, useCoconut, usePeanut, usePineapple, useGrape, useFeather, useSprint, useMonkeyport, useMini, useBlast } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canReachVanillaArena = useArena()
const canDoGreenhouse = useLankyGreenhouseGb()
const hasClimbing = useClimbing()
const hasJetbarrel = useRocket()
const hasDiddy = useDiddy()
const hasSlam = useSlamCastle()
const hasDK = useDk()
const hasPunch = usePunch()
const hasCoconuts = useCoconut()
const hasPeanuts = usePeanut()
const hasPineapples = usePineapple()
const cryptPreOpened = useOpenCrypt()
const hasGrapes = useGrape()
const hasFeathers = useFeather()
const hasSprint = useSprint()
const hasMonkeyport = useMonkeyport()
const hasMini = useMini()
const hasBlast = useBlast()
  return (
    <ArenaPool>
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Lower portion of crypt entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Behind mausoleum entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Also behind mausoleum entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Funky's"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: At crypt entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Diddy's coffin"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasPeanuts || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasPeanuts || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Chunky's coffin"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasPineapples || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Crypt Vanilla Warp 1, central area"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Crypt Vanilla Warp 1, outside Diddy's room"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Crypt Vanilla Warp 2, central area"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Crypt Vanilla Warp 2, outside DK's room"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Crypt Vanilla Warp 3, central area"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Crypt Vanilla Warp 3, outside Chunky's room"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Mausoleum entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasGrapes || hasFeathers || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasGrapes || hasFeathers || cryptPreOpened)}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: In Lanky's mausoleum tunnel"
        region="Castle Crypt"
        canGetLogic={(hasGrapes || cryptPreOpened) && hasSprint && hasClimbing}
        canGetBreak={(hasGrapes || cryptPreOpened) && hasDK}
      />
    </ArenaPool>
  )
}

const CryptArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default CryptArenas
