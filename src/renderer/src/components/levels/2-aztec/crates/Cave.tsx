import { useShallow } from 'zustand/react/shallow'
import useDonkStore from '@renderer/store'
import CratePool from '@renderer/components/pools/Crates'
import { useShuffleCrates, useBananaportAll } from '@renderer/hooks/settings'
import AztecCheck from '../check'
import { useGeneralThing, useCoconutKasplat, useAztecBack, useDkTunnelGb } from '@renderer/hooks/aztec'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canReachDKKasplat = useCoconutKasplat()
const canReachArea2 = useAztecBack()
const canReachQSTunnel = useDkTunnelGb()
const [didGB] = useDonkStore(useShallow((state) => [state.checks]))
const hasAllBananaports = useBananaportAll()
  return (
    <CratePool>
      <AztecCheck
        id={22008}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In front of DK's room in the first tunnel"
        region="Aztec Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <AztecCheck
        id={22009}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In DK's room in the first tunnel"
        region="Aztec Caves"
        canGetLogic={canReachDKKasplat.in}
        canGetBreak={canReachDKKasplat.out}
      />
      <AztecCheck
        id={22017}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Chunky's barrel"
        region="Aztec Caves"
        canGetLogic={canReachArea2.in}
        canGetBreak={canReachArea2.out}
      />
      <AztecCheck
        id={22018}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Left of the caged GB"
        region="Aztec Caves"
        canGetLogic={canReachArea2.in}
        canGetBreak={canReachArea2.out}
      />
      <AztecCheck
        id={22019}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Right of the caged GB"
        region="Aztec Caves"
        canGetLogic={canReachArea2.in}
        canGetBreak={canReachArea2.out}
      />
      <AztecCheck
        id={22020}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind the caged GB"
        region="Aztec Caves"
        canGetLogic={canReachArea2.in}
        canGetBreak={canReachArea2.out}
      />
      <AztecCheck
        id={22035}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside DK's quicksand tunnel"
        region="Aztec Caves"
        canGetLogic={canReachQSTunnel.in}
        canGetBreak={canReachQSTunnel.out}
      />
      <AztecCheck
        id={22036}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 1, level start"
        region="Aztec Caves"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <AztecCheck
        id={22039}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 2, end of the middle tunnel"
        region="Aztec Caves"
        canGetLogic={canReachArea2.in}
        canGetBreak={canReachArea2.out}
      />
      <AztecCheck
        id={22040}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 3, at Cranky's"
        region="Aztec Caves"
        canGetLogic={canReachArea2.in}
        canGetBreak={canReachArea2.out}
      />
      <AztecCheck
        id={22045}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 5, at DK's quicksand tunnel"
        region="Aztec Caves"
        canGetLogic={didGB[2002] || hasAllBananaports}
      />
    </CratePool>
  )
}

const CaveCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default CaveCrates
