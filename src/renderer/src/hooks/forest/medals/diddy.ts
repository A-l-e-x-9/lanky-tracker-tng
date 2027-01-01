import {
  useAnyKong,
  useGuitar,
  useHighGrab,
  usePeanut,
  useRocket,
  useSpring,
  useMini,
  usePunch
} from '@renderer/hooks/kongs'
import { useShuffleColoredBananas } from '@renderer/hooks/settings'
import {
  useForestDay,
  useDaySwitch,
  useForestMushroomTop,
  useForestNight,
  useNightSwitch,
  useForestOwl,
  usePlayForest,
  useSlamForest,
  useFrontMillPortal
} from '..'

const useDiddyMedalCommonLogic = (): number => {
  const top = useForestMushroomTop()
  const owl = useForestOwl()
  const crystal = useRocket()
  let bananas = 35 // mushroom bounces (20), warp 4 intro (5), interior kasplat (7), rafters ground (3)

  if (top.in || top.out) {
    bananas += 10 // mushroom top
  }
  if (owl.in || owl.out) {
    bananas += 15 // 10 singles around owl tree, bunch on warp 4
    if (crystal) {
      bananas += 5 // bunch on top of owl tree
    }
  }
  return bananas
}

export const useDiddyMedalInLogic = (): number => {
  const inStage = usePlayForest()
  const canSlam = useSlamForest()
  const day = useForestDay() && useDaySwitch()
  const night = useForestNight() && useNightSwitch()
  const kong = useAnyKong()
  const gun = usePeanut()
  const music = useGuitar()
  const pad = useSpring()
  const shuffleBananas = useShuffleColoredBananas()
  const hasDaySwitch = useDaySwitch()
  const DKPortal = useFrontMillPortal()
  const hasMiniMonkey = useMini()
  const hasFalconPunch = usePunch()
  let bananas = useDiddyMedalCommonLogic()

  if (!inStage.in) {
    return 0
  }
  if (!kong) {
    return 0
  }
  if (DKPortal && !hasDaySwitch.in && (!hasMiniMonkey && !hasFalconPunch)) {
    return 0 //Bizarre ALEX EDIT to address an edge case of getting a DK Portal in the Front Mill and not having Day (with Time of Day in the rotation) or Back Mill access to get out
  }
  if (shuffleBananas) {
    return 100
  }

  if (day.in && gun) {
    bananas += 10 // Snide's Balloon
  }
  if (night.in) {
    if (pad) {
      bananas += 5 // outside entrance to rafters, spring
      if (music) {
        bananas += 10 // inside rafters, music to see
      }
    }
    if (canSlam && gun) {
      bananas += 10 // winch balloon
    }
  }

  return bananas
}

export const useDiddyMedalOutLogic = (): number => {
  const inStage = usePlayForest()
  const canSlam = useSlamForest()
  const day = useForestDay() && useDaySwitch()
  const night = useForestNight() && useNightSwitch()
  const grab = useHighGrab()
  const kong = useAnyKong()
  const gun = usePeanut()
  const pad = useSpring()
  const shuffleBananas = useShuffleColoredBananas()
  const hasDaySwitch = useDaySwitch()
  const DKPortal = useFrontMillPortal()
  const hasMiniMonkey = useMini()
  const hasFalconPunch = usePunch()
  let bananas = useDiddyMedalCommonLogic()

  if (!inStage.out) {
    return 0
  }
  if (!kong) {
    return 0
  }
  if (DKPortal && !hasDaySwitch.out && (!hasMiniMonkey && !hasFalconPunch)) {
    return 0 //Bizarre ALEX EDIT to address an edge case of getting a DK Portal in the Front Mill and not having Day (with Time of Day in the rotation) or Back Mill access to get out
  }
  if (shuffleBananas) {
    return 100
  }

  if (day.out && gun) {
    bananas += 10 // Snide's Balloon
  }
  if (night.out) {
    if (pad || grab) {
      bananas += 15 // outside and inside rafters.
    }
    if (canSlam && gun) {
      bananas += 10 // winch balloon
    }
  }

  return bananas
}
