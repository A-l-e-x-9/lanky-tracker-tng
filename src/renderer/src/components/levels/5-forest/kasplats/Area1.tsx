import KasplatPool from '@renderer/components/pools/Kasplats'
import { useGeneralThing, useBarnKasplat, useForestDay, useDaySwitch, useForestSpiderBoss, useSlamForest, useForestNight, useNightSwitch } from '@renderer/hooks/forest'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import { useClimbing, useBalloon, useDiddy } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const DKVanillaKasplat = useBarnKasplat()
const isBreathing = useGeneralThing()
const isDay = useForestDay() && useDaySwitch()
const isNight = useForestNight() && useNightSwitch()
const canReachSpydar = useForestSpiderBoss()
const hasClimbing = useClimbing()
const hasBalloon = useBalloon()
const hasDiddy = useDiddy()
const hasSlam = useSlamForest()
  return (
    <KasplatPool>
      <ForestCheck
        id={55000}
        checkType="Kasplat"
        name="Shuffled Kasplat: DK's Vanilla Location (behind the Thornvine Barn)"
        region="Forest Area 1"
        canGetLogic={DKVanillaKasplat.in}
        canGetBreak={DKVanillaKasplat.out}
      />
      <ForestCheck
        id={55005}
        checkType="Kasplat"
        name="Shuffled Kasplat: Behind Diddy's barn"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={55012}
        checkType="Kasplat"
        name="Shuffled Kasplat: Inside the front mill room"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && isDay.in}
        canGetBreak={isBreathing.out && isDay.out}
      />
      <ForestCheck
        id={55015}
        checkType="Kasplat"
        name="Shuffled Kasplat: Near Lanky's attic"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && (hasClimbing || hasBalloon)}
        canGetBreak={isBreathing.out && (hasClimbing || hasBalloon)}
      />
      <ForestCheck
        id={55016}
        checkType="Kasplat"
        name="Shuffled Kasplat: At the minecart exit"
        region="Forest Area 1"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={55018}
        checkType="Kasplat"
        name="Shuffled Kasplat: Not afraid of spiders"
        region="Forest Area 1"
        canGetLogic={canReachSpydar.in}
        canGetBreak={canReachSpydar.out}
      />
      <ForestCheck
        id={55019}
        checkType="Kasplat"
        name="Shuffled Kasplat: In the winch room"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && hasClimbing && hasDiddy && hasSlam && isNight.in}
        canGetBreak={isBreathing.out && hasClimbing && hasDiddy && hasSlam && isNight.out}
      />
    </KasplatPool>
  )
}

const Area1Kasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default Area1Kasplats
