import { useAnyKong, usePineapple, usePunch, useVine, useMini } from '@renderer/hooks/kongs'
import { useShuffleColoredBananas } from '@renderer/hooks/settings'
import {
  useForestBean,
  useForestDay,
  useDaySwitch,
  useForestMushroomTop,
  useForestNight,
  useNightSwitch,
  usePlayForest,
  useSlamForest,
  useFrontMillPortal
} from '..'

const useChunkyMedalCommonLogic = (): number => {
  const bean = useForestBean()
  const canSlam = useSlamForest()
  const top = useForestMushroomTop()
  const gun = usePineapple()

  let bananas = 40 // warp 2 (5), mine (5), low mushroom (16), high mushroom until vine (14)
  if (top.in || top.out) {
    bananas += 11 // high mushroom past vine
    if (gun) {
      bananas += 10 // balloon by night Kasplat
    }
    if (canSlam) {
      bananas += 5 // Chunky Face Room
      if (gun) {
        bananas += 10 // balloon in face room
      }
    }
  }
  if (bean.in || bean.out) {
    bananas += 14 // bean area
  }
  return bananas
}

export const useChunkyMedalInLogic = (): number => {
  const inStage = usePlayForest()
  const day = useForestDay() && useDaySwitch()
  const night = useForestNight() && useNightSwitch()
  const top = useForestMushroomTop()
  const kong = useAnyKong()
  const move = usePunch()
  const vine = useVine()
  const shuffleBananas = useShuffleColoredBananas()
  const hasDaySwitch = useDaySwitch()
  const DKPortal = useFrontMillPortal()
  const hasMiniMonkey = useMini()
  let bananas = useChunkyMedalCommonLogic()

  if (!inStage.in) {
    return 0
  }
  if (!kong) {
    return 0
  }
  if (DKPortal && !hasDaySwitch.in && (!hasMiniMonkey && !move)) {
    return 0 //Bizarre ALEX EDIT to address an edge case of getting a DK Portal in the Front Mill and not having Day (with Time of Day in the rotation) or Back Mill access to get out
  }
  if (shuffleBananas) {
    return 100
  }

  if (night.in && top.in && vine) {
    bananas += 5 // bunch by night door in mushroom
  }
  if (day.in && kong && move) {
    bananas += 5 // mills back (needs punch)
  }

  return bananas
}

export const useChunkyMedalOutLogic = (): number => {
  const inStage = usePlayForest()
  const day = useForestDay() && useDaySwitch()
  const night = useForestNight() && useNightSwitch()
  const top = useForestMushroomTop()
  const kong = useAnyKong()
  const move = usePunch()
  const vine = useVine()
  const shuffleBananas = useShuffleColoredBananas()
  const hasDaySwitch = useDaySwitch()
  const DKPortal = useFrontMillPortal()
  const hasMiniMonkey = useMini()
  let bananas = useChunkyMedalCommonLogic()

  if (!inStage.out) {
    return 0
  }
  if (!kong) {
    return 0
  }
  if (DKPortal && !hasDaySwitch.out && (!hasMiniMonkey && !move)) {
    return 0 //Bizarre ALEX EDIT to address an edge case of getting a DK Portal in the Front Mill and not having Day (with Time of Day in the rotation) or Back Mill access to get out
  }
  if (shuffleBananas) {
    return 100
  }

  if (night.out && top.out && vine) {
    bananas += 5 // bunch by night door in mushroom
  }
  if (day.out && kong && move) {
    bananas += 5 // mills back (needs punch)
  }

  return bananas
}
