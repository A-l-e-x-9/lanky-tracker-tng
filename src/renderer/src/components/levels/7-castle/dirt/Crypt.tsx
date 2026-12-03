import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt, useSlamCastle, useOpenCrypt } from '@renderer/hooks/castle'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useShockwave, useClimbing, useRocket, useDiddy, useDk, usePunch, useCoconut, usePeanut, usePineapple, useGrape, useFeather, useSprint, useStrong, useMonkeyport, useChunky, useMini, useBlast } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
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
const hasStrongKong = useStrong()
const hasMonkeyport = useMonkeyport()
const hasChunky = useChunky()
const hasMini = useMini()
const hasBlast = useBlast()
  return (
    <RainbowCoinPool>
      <CastleCheck
        id={37043}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Lower portion of crypt entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37044}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind mausoleum entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37045}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Also behind mausoleum entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37046}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Funky's"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37047}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At crypt entrance"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37048}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Diddy's coffin"
        region="Castle Crypt"
        canGetLogic={(hasPeanuts || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasPeanuts || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37049}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Chunky's coffin"
        region="Castle Crypt"
        canGetLogic={(hasPineapples || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasPineapples || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37050}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Crypt Vanilla Warp 1, central area"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37051}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Crypt Vanilla Warp 1, outside Diddy's room"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37052}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Crypt Vanilla Warp 2, central area"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37053}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Crypt Vanilla Warp 2, outside DK's room"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37054}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Crypt Vanilla Warp 3, central area"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37055}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Crypt Vanilla Warp 3, outside Chunky's room"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37056}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Mausoleum entrance"
        region="Castle Crypt"
        canGetLogic={(hasGrapes || hasFeathers || cryptPreOpened) && hasClimbing && hasShockwave}
        canGetBreak={(hasGrapes || hasFeathers || cryptPreOpened) && hasShockwave}
      />
      <CastleCheck
        id={37057}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In Lanky's mausoleum tunnel"
        region="Castle Crypt"
        canGetLogic={(hasGrapes || cryptPreOpened) && hasSprint && hasClimbing && hasShockwave}
        canGetBreak={(hasGrapes || cryptPreOpened) && hasDK && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const CryptDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default CryptDirt
