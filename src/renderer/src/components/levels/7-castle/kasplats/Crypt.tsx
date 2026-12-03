import KasplatPool from '@renderer/components/pools/Kasplats'
import { useGeneralThing, useMausoleumKasplat, useOpenCrypt } from '@renderer/hooks/castle'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import { useClimbing, useCoconut } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const diddyVanillaKasplat = useMausoleumKasplat()
const isBreathing = useGeneralThing()
const hasClimbing = useClimbing()
const hasCoconuts = useCoconut()
const cryptPreOpened = useOpenCrypt()
  return (
    <KasplatPool>
      <CastleCheck
        id={57001}
        checkType="Kasplat"
        name="Shuffled Kasplat: Diddy's Vanilla Location (between the Crypt and Mausoleum)"
        region="Castle Crypt"
        canGetLogic={diddyVanillaKasplat.in}
        canGetBreak={diddyVanillaKasplat.out}
      />
      <CastleCheck
        id={57005}
        checkType="Kasplat"
        name="Shuffled Kasplat: Where the vanilla Melon Crate would be"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={57016}
        checkType="Kasplat"
        name="Shuffled Kasplat: Outside DK's minecart game"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && (hasCoconuts || cryptPreOpened) && hasClimbing}
        canGetBreak={isBreathing.out && (hasCoconuts || cryptPreOpened)}
      />
    </KasplatPool>
  )
}

const CryptKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default CryptKasplats
