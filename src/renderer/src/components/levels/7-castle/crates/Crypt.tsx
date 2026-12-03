import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing, useOpenCrypt } from '@renderer/hooks/castle'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useDk, useClimbing, useCoconut, usePeanut, usePineapple, useGrape, useFeather, useSprint } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const hasDK = useDk()
const hasClimbing = useClimbing()
const hasCoconuts = useCoconut()
const hasPeanuts = usePeanut()
const hasPineapples = usePineapple()
const cryptPreOpened = useOpenCrypt()
const hasGrapes = useGrape()
const hasFeathers = useFeather()
const hasSprint = useSprint()
  return (
    <CratePool>
      <CastleCheck
        id={27043}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Lower portion of crypt entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27044}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Location (behind mausoleum entrance)"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27045}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Also behind mausoleum entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27046}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Funky's"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27047}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: At crypt entrance"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened}
      />
      <CastleCheck
        id={27048}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Diddy's coffin"
        region="Castle Crypt"
        canGetLogic={(hasPeanuts || cryptPreOpened) && hasClimbing}
        canGetBreak={hasPeanuts || cryptPreOpened}
      />
      <CastleCheck
        id={27049}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Chunky's coffin"
        region="Castle Crypt"
        canGetLogic={(hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={hasPineapples || cryptPreOpened}
      />
      <CastleCheck
        id={27050}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Crypt Vanilla Warp 1, central area"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened}
      />
      <CastleCheck
        id={27051}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Crypt Vanilla Warp 1, outside Diddy's room"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened}
      />
      <CastleCheck
        id={27052}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Crypt Vanilla Warp 2, central area"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened}
      />
      <CastleCheck
        id={27053}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Crypt Vanilla Warp 2, outside DK's room"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened}
      />
      <CastleCheck
        id={27054}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Crypt Vanilla Warp 3, central area"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened}
      />
      <CastleCheck
        id={27055}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Crypt Vanilla Warp 3, outside Chunky's room"
        region="Castle Crypt"
        canGetLogic={(hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened) && hasClimbing}
        canGetBreak={hasCoconuts || hasPeanuts || hasPineapples || cryptPreOpened}
      />
      <CastleCheck
        id={27056}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Mausoleum entrance"
        region="Castle Crypt"
        canGetLogic={(hasGrapes || hasFeathers || cryptPreOpened) && hasClimbing}
        canGetBreak={hasGrapes || hasFeathers || cryptPreOpened}
      />
      <CastleCheck
        id={27057}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In Lanky's mausoleum tunnel"
        region="Castle Crypt"
        canGetLogic={(hasGrapes || cryptPreOpened) && hasSprint && hasClimbing}
        canGetBreak={(hasGrapes || cryptPreOpened) && hasDK}
      />
    </CratePool>
  )
}

const CryptCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default CryptCrates
