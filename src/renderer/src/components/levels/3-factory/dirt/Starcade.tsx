import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useShuffleDirt, useBananaportAll } from '@renderer/hooks/settings'
import FactoryCheck from '../check'
import { useGeneralDirt, useFactoryDirt, useFactoryHut } from '@renderer/hooks/factory'
import { useShockwave, useCoconut, useClimbing, usePunch } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const canDoVanillaDirt = useFactoryDirt()
const canReachHut = useFactoryHut()
const hasCoconuts = useCoconut()
const hasClimbing = useClimbing()
const hasPrimatePunch = usePunch()
const hasAllBananaports = useBananaportAll()
  return (
    <RainbowCoinPool>
      <FactoryCheck
        id={33001}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Dirt (in Chunky's dark room)"
        region="Storage and Arcade Area"
        canGetLogic={canDoVanillaDirt.in}
        canGetBreak={canDoVanillaDirt.out}
      />
      <FactoryCheck
        id={33014}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Corner of the Storage Room"
        region="Storage and Arcade Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <FactoryCheck
        id={33015}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In front of Cranky's"
        region="Storage and Arcade Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <FactoryCheck
        id={33016}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In front of Candy's"
        region="Storage and Arcade Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <FactoryCheck
        id={33017}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Corner of Chunky's dark room"
        region="Storage and Arcade Area"
        canGetLogic={isBreathing.in && hasPrimatePunch}
        canGetBreak={isBreathing.out && hasPrimatePunch}
      />
      <FactoryCheck
        id={33018}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Bench in the arcade room"
        region="Storage and Arcade Area"
        canGetLogic={isBreathing.in && (hasClimbing || hasAllBananaports)}
        canGetBreak={isBreathing.out && (hasClimbing || hasAllBananaports)}
      />
      <FactoryCheck
        id={33019}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Next to the arcade game"
        region="Storage and Arcade Area"
        canGetLogic={isBreathing.in && (hasClimbing || hasAllBananaports)}
        canGetBreak={isBreathing.out && (hasClimbing || hasAllBananaports)}
      />
      <FactoryCheck
        id={33042}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 1, in storage"
        region="Storage and Arcade Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <FactoryCheck
        id={33049}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 5, in the arcade"
        region="Storage and Arcade Area"
        canGetLogic={isBreathing.in && (hasClimbing || hasAllBananaports)}
        canGetBreak={isBreathing.out && (hasClimbing || hasAllBananaports)}
      />
      <FactoryCheck
        id={33052}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside DK's power hut"
        region="Storage and Arcade Area"
        canGetLogic={canReachHut.in && hasCoconuts && hasShockwave}
        canGetBreak={canReachHut.out && hasCoconuts && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const StarcadeDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default StarcadeDirt
