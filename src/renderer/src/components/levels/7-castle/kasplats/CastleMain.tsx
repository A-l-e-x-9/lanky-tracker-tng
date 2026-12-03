import KasplatPool from '@renderer/components/pools/Kasplats'
import { useGeneralThing, useTreeKasplat, usePathKasplat, useLonelyKasplat, useSlamCastle } from '@renderer/hooks/castle'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import { useAnyGun, useAnyMusic, useDive, useLanky, useRocket, useOrange, useClimbing } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const DKVanillaKasplat = useTreeKasplat()
const lankyVanillaKasplat = usePathKasplat()
const tinyVanillaKasplat = useLonelyKasplat()
const isBreathing = useGeneralThing()
const hasAGun = useAnyGun()
const hasAnInstrument = useAnyMusic()
const hasDiving = useDive()
const hasSlam = useSlamCastle()
const hasLanky = useLanky()
const hasJetbarrel = useRocket()
const hasOranges = useOrange()
const hasClimbing = useClimbing()
  return (
    <KasplatPool>
      <CastleCheck
        id={57000}
        checkType="Kasplat"
        name="Shuffled Kasplat: DK's Vanilla Location (in the tree)"
        region="Creepy Castle Main"
        canGetLogic={DKVanillaKasplat.in}
        canGetBreak={DKVanillaKasplat.out}
      />
      <CastleCheck
        id={57002}
        checkType="Kasplat"
        name="Shuffled Kasplat: Lanky's Vanilla Location (by upper vanilla warp 2)"
        region="Creepy Castle Main"
        canGetLogic={lankyVanillaKasplat.in}
        canGetBreak={lankyVanillaKasplat.out}
      />
      <CastleCheck
        id={57003}
        checkType="Kasplat"
        name="Shuffled Kasplat: Tiny's Vanilla Location (past the Crypt, almost to the vanilla level start)"
        region="Creepy Castle Main"
        canGetLogic={tinyVanillaKasplat.in}
        canGetBreak={tinyVanillaKasplat.out}
      />
      <CastleCheck
        id={57007}
        checkType="Kasplat"
        name="Shuffled Kasplat: At the lowest Troff 'n' Scoff portal"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={57009}
        checkType="Kasplat"
        name="Shuffled Kasplat: Behind Lanky's wind tunnel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={57010}
        checkType="Kasplat"
        name="Shuffled Kasplat: In the pool near the big tree"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && (hasAGun || hasAnInstrument) && hasDiving.in}
        canGetBreak={isBreathing.out && hasOranges && hasDiving.out}
      />
      <CastleCheck
        id={57011}
        checkType="Kasplat"
        name="Shuffled Kasplat: In front of Cranky's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={57012}
        checkType="Kasplat"
        name="Shuffled Kasplat: At the Jetbarrel near the central warp area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={57013}
        checkType="Kasplat"
        name="Shuffled Kasplat: Inside Lanky's greenhouse"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasLanky && hasSlam}
        canGetBreak={isBreathing.out && hasLanky && hasSlam}
      />
      <CastleCheck
        id={57018}
        checkType="Kasplat"
        name="Shuffled Kasplat: The cloud platforms near Diddy's Bonus Barrel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasJetbarrel}
        canGetBreak={isBreathing.out && hasJetbarrel}
      />
    </KasplatPool>
  )
}

const CastleMainKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default CastleMainKasplats
