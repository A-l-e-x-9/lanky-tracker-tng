import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import { useBean } from '../consumables'
import { usePlayLevel, useSlamLevel, useTroffAndScoff } from '../isles'
import {
  useAllGun,
  useAnyGun,
  useAnyKong,
  useBlast,
  useBoulderTech,
  useCamera,
  useCharge,
  useChunky,
  useDiddy,
  useDk,
  useGrab,
  useGuitar,
  useHighGrab,
  useHoming,
  useHunky,
  useLanky,
  useMini,
  useOrange,
  usePineapple,
  usePunch,
  useRocket,
  useSax,
  useShockwave,
  useSlam,
  useSpring,
  useSprint,
  useStand,
  useStrong,
  useTiny,
  useTriangle,
  useTrombone,
  useVine,
  useClimbing,
  useBarrel,
  useTwirl,
  useBalloon,
  useCannons
} from '../kongs'
import { useBananaportAll, useForestTime, useHardShooting, useAutoBonus, useForestTimeSwitches } from '../settings'
import { LogicBool, useSwitchsanityGun } from '../world'

/**
 * Can we play in Fungi Forest?
 * @returns true if we can play in Fungi Forest.
 */
export const usePlayForest = (): LogicBool => {
  const canEnter = usePlayLevel('Fungi Forest')
  return {
    in: canEnter.in,
    out: canEnter.out
  }
}

/**
 * Can we slam down switches in Fungi Forest?
 * @todo Handle both options of the progressive slam setting.
 * @returns true if we can slam switches in Fungi Forest.
 */
export const useSlamForest = (): boolean => useSlamLevel('Fungi Forest')

//Alex addition: Number of CB's needed to get by Troff 'n' Scoff for this level
export const useForestTroffAndScoff = (): number => useTroffAndScoff('Fungi Forest')

/*Alex addition: shuffled DK Portals*/
//Is the DK Portal on top of the main mill in Area 1, near Lanky's attic?
export const useMillTopPortal = (): boolean =>
  useDonkStore(useShallow((state) => state.shuffledForestPortals.millTopPortal))
//Is the DK Portal in the front mill room?
export const useFrontMillPortal = (): boolean =>
  useDonkStore(useShallow((state) => state.shuffledForestPortals.frontMillPortal))
//Is the DK Portal in the back mill room?
export const useBackMillPortal = (): boolean =>
  useDonkStore(useShallow((state) => state.shuffledForestPortals.backMillPortal))
//Is the DK Portal at the top floor of the Thornvine Barn? (Yes, we do have to treat this one differently than a bottom floor portal because of the need for Climbing to get here normally. >_<)
export const useThornvineTopPortal = (): boolean =>
  useDonkStore(useShallow((state) => state.shuffledForestPortals.thornvineTopPortal))
//Is the DK Portal in Area 2?
export const useArea2Portal = (): boolean =>
  useDonkStore(useShallow((state) => state.shuffledForestPortals.area2Portal))
//Is the DK Portal at the second vine floor in the Giant Mushroom?
export const useShroomLevel2Portal = (): boolean =>
  useDonkStore(useShallow((state) => state.shuffledForestPortals.shroomLevel2Portal))
//Is the DK Portal at the top of the Giant Mushroom, other than any rooms listed below?
export const useShroomTopPortal = (): boolean =>
  useDonkStore(useShallow((state) => state.shuffledForestPortals.shroomTopPortal))
//Is the DK Portal in either of Lanky's rooms at the top of the Giant Mushroom? TO DO: Separate, although in practice, I have yet to actually get a Portal in the Zinger room.
export const useLankyShroomTopPortal = (): boolean =>
  useDonkStore(useShallow((state) => state.shuffledForestPortals.lankyShroomTopPortal))
//Is the DK Portal in Area 4?
export const useArea4Portal = (): boolean =>
  useDonkStore(useShallow((state) => state.shuffledForestPortals.area4Portal))
/*end shuffled DK Portals*/

/**
 * Do we have access to Fungi Forest during the daytime?
 * @returns true if we do.
 */
export const useForestDay = (): LogicBool => {
  const inStage = usePlayForest()
  const anyGun = useAnyGun()
  const orange = useOrange()
  const forestTime = useForestTime()
  const hasCannons = useCannons()
  const hasClimbing = useClimbing()
  const hasJetbarrel = useRocket()
  if (forestTime != 1) {
    return {
      in: inStage.in,
      out: inStage.out
    }
  }
  return {
    in: inStage.in && (hasCannons || hasJetbarrel) && anyGun,
    out: inStage.out && hasClimbing && orange
  }
}

/**
 * Do we have access to Fungi Forest during the nighttime?
 * @returns true if we do.
 */
export const useForestNight = (): LogicBool => {
  const inStage = usePlayForest()
  const anyGun = useAnyGun()
  const orange = useOrange()
  const forestTime = useForestTime()
  const hasCannons = useCannons()
  const hasClimbing = useClimbing()
  const hasJetbarrel = useRocket()
  if (forestTime != 0) {
    return {
      in: inStage.in,
      out: inStage.out
    }
  }
  return {
    in: inStage.in && (hasCannons || hasJetbarrel) && anyGun,
    out: inStage.out && hasClimbing && orange
  }
}

/*New feature introduced by Alex: If we are playing a Season 6 seed with "Time of Day" in rotation, do we actually have the Day and Night switches? If we don't, all time-sensitive checks will be locked regardless of what your Forest time is.*/
export const useDaySwitch = (): LogicBool => { //should be boolean; making LogicBool for the sake of its usage...
  const forestTimeInRotation = useForestTimeSwitches()
  const hasDay = useDonkStore(useShallow((state) => state.forestTime.day))
  if (forestTimeInRotation) {
    return {
      in: hasDay,
      out: hasDay
    }
  } else {
    return {
      in: true,
      out: true //If ToD is NOT in the rotation, then do this so that only your Forest time locks a day barrier, as in the vanilla game.
    }
  }
}

export const useNightSwitch = (): LogicBool => {
  const forestTimeInRotation = useForestTimeSwitches()
  const hasNight = useDonkStore(useShallow((state) => state.forestTime.night))
  if (forestTimeInRotation) {
    return {
      in: hasNight,
      out: hasNight
    }
  } else {
    return {
      in: true,
      out: true //If ToD is NOT in the rotation, then do this so that only your Forest time locks a night barrier, as in the vanilla game.
    }
  }
}

//A bizarre ALEX EDIT (and my first of 2027) to address an equally bizarre edge case regarding Time of Day: if given a DK Portal in the Front Mill, can we get out to access the rest of the level? You'd be surprised to learn that the first 2027 seed I played had an answer of "no"! =_=;
export const useFrontMillEscape = (): LogicBool => {
  const DKPortal = useFrontMillPortal()
  const hasDay = useForestDay() && useDaySwitch()
  const hasMiniMonkey = useMini()
  const hasFalconPunch = usePunch()
  if (DKPortal) {
    return {
      in: hasDay.in || (hasMiniMonkey && hasFalconPunch), //The latter two are to access Back Mill and get out that way.
      out: hasDay.out || (hasMiniMonkey && hasFalconPunch)
    }
  } else {
    return {
      in: true,
      out: true //If we don't have the Front Mill Portal, no need to bother running this routine
    }
  }
}

/**
 * Can we access the spider boss room?
 * @returns true if we can access the spider boss room.
 */
export const useForestSpiderBoss = (): LogicBool => {
  const night = useForestNight() && useNightSwitch()
  const mini = useMini()
  const punch = usePunch()
  const day = useForestDay() && useDaySwitch()
  const DKPortal1 = useBackMillPortal()
  const DKPortal2 = useFrontMillPortal()
  return {
    in: (day.in && punch && night.in && mini) || (DKPortal1 && night.in),
    out: (day.out && punch && night.out && mini) || (DKPortal2 && mini && night.out)
  }
}

/**
 * Do we have access to the top of the mushroom in Forest?
 */
export const useForestMushroomTop = (): LogicBool => {
  const inStage = usePlayForest() //the old version had just this check
  const canClimbShroom = useClimbing() //You now need Climbing to be able to reach the top from the bottom...
  const hasBananaports = useBananaportAll() //...or have all Bananaports pre-activated...
  const hasJetbarrel = useRocket() //...or have Jetbarrel...
  const DKPortal = useShroomTopPortal() //...or have a lucky DK Portal.
  const DKPortal2 = useLankyShroomTopPortal()
  return {
    in: inStage.in && (canClimbShroom || hasBananaports || hasJetbarrel || DKPortal || DKPortal2),
    out: inStage.out && (canClimbShroom || hasBananaports || hasJetbarrel || DKPortal || DKPortal2)
  }
}

/**
 * Can we access the roof of the mushroom exterior in Forest?
 * @returns true if we can get on the roof.
 */
export const useForestMushroomRoof = (): LogicBool => {
  const inStage = usePlayForest()
  const canGetToTop = useForestMushroomTop()
  const stand = useStand()
  const rocket = useRocket()
  const tiny = useTiny()
  return {
    in: inStage.in && canGetToTop.in && (stand || rocket),
    out: inStage.out && canGetToTop.out && tiny
  }
}

export const useForestBeanHalf = (): LogicBool => {
  const inStage = usePlayForest()
  const door1 = useSwitchsanityGun('forestBean1', 3)
  const [removeBarriers] = useDonkStore(useShallow((state) => [state.removeBarriers]))
  return {
    in: inStage.in && (door1 || removeBarriers.forestBeanstalk),
    out: inStage.out && (door1 || removeBarriers.forestBeanstalk)
  }
}

/**
 * Do we have access to the beanstalk area?
 * @returns true if we can access the beanstalk area.
 */
export const useForestBean = (): LogicBool => {
  const inStage = usePlayForest()
  const door1 = useSwitchsanityGun('forestBean1', 3)
  const door2 = useSwitchsanityGun('forestBean2', 4)
  const warpAll = useBananaportAll()
  const [removeBarriers] = useDonkStore(useShallow((state) => [state.removeBarriers]))
  const DKPortal = useArea2Portal()
  return {
    in: inStage.in && (warpAll || removeBarriers.forestBeanstalk || (door1 && door2) || DKPortal),
    out: inStage.out && (warpAll || removeBarriers.forestBeanstalk || (door1 && door2) || DKPortal)
  }
}

/**
 * Can we access the Owl Tree in Forest?
 * @returns true if we can access the Owl Tree in Forest.
 */
export const useForestOwl = (): LogicBool => {
  const inStage = usePlayForest()
  const door = useSwitchsanityGun('forestOwlTree', 2)
  const warpAll = useBananaportAll()
  const [removeBarriers] = useDonkStore(useShallow((state) => [state.removeBarriers]))
  const DKPortal = useArea4Portal()
  return {
    in: inStage.in && (warpAll || removeBarriers.forestOwlTree || door || DKPortal),
    out: inStage.out && (warpAll || removeBarriers.forestOwlTree || door || DKPortal)
  }
}

export const useChunkyMineGb = (): LogicBool => {
  const inStage = usePlayForest()
  const chunky = useChunky()
  const slam = useSlam()
  return {
    in: inStage.in && chunky && slam,
    out: inStage.out && chunky && slam
  }
}

export const useChunkyFaceGb = (): LogicBool => {
  const inStage = usePlayForest()
  const canReachShroomTop = useForestMushroomTop()
  const canSlam = useSlamForest()
  const pineapple = usePineapple()
  return {
    in: inStage.in && canReachShroomTop.in && canSlam && pineapple,
    out: inStage.out && canReachShroomTop.out && canSlam && pineapple
  }
}

export const useChunkyAppleGb = (): LogicBool => {
  const inStage = usePlayForest()
  const door1 = useSwitchsanityGun('forestBean1', 3)
  const door2 = useSwitchsanityGun('forestBean2', 4)
  const [removeBarriers] = useDonkStore(useShallow((state) => [state.removeBarriers]))
  const boulder = useBoulderTech()
  const hunky = useHunky()
  return {
    in: inStage.in && ((door1 && door2) || removeBarriers.forestBeanstalk) && boulder && hunky,
    out: inStage.out && ((door1 && door2) || removeBarriers.forestBeanstalk) && boulder && hunky
  }
}

export const useChunkyMillGb = (): LogicBool => {
  const inStage = usePlayForest()
  const day = useForestDay() && useDaySwitch()
  const boulderTech = useBoulderTech()
  const punch = usePunch()
  const grab = useGrab()
  const triangle = useTriangle()
  return {
    in: inStage.in && day.in && boulderTech && punch && triangle && grab,
    out: inStage.out && day.out && boulderTech && punch && triangle
  }
}

export const useDiddyTopGb = (): LogicBool => {
  const inStage = usePlayForest()
  const canReachShroomRoof = useForestMushroomRoof()
  const hasJetbarrel = useRocket()
  return {
    in: inStage.in && canReachShroomRoof.in && hasJetbarrel,
    out: inStage.out && canReachShroomRoof.out
  }
}

export const useDiddyOwlGb = (): LogicBool => {
  const owlTree = useForestOwl()
  const night = useForestNight() && useNightSwitch()
  const guitar = useGuitar()
  const rocket = useRocket()
  return {
    in: owlTree.in && night.in && guitar && rocket,
    out: owlTree.out && night.out && guitar && rocket
  }
}

export const useDiddyCageGb = (): LogicBool => {
  const inStage = usePlayForest()
  const isNight = useForestNight() && useNightSwitch()
  const hasClimbing = useClimbing()
  const hasSlam = useSlamForest()
  const charge = useCharge()
  const guitar = useGuitar()
  const anyGun = useAnyGun()
  return {
    in: inStage.in && isNight.in && hasClimbing && hasSlam && charge && guitar && anyGun,
    out: inStage.out && isNight.out && hasClimbing && hasSlam && charge && guitar && anyGun
  }
}

export const useDiddyRaftersGb = (): LogicBool => {
  const inStage = usePlayForest()
  const night = useForestNight() && useNightSwitch()
  const spring = useSpring()
  const guitar = useGuitar()
  const highGrab = useHighGrab()
  return {
    in: inStage.in && night.in && spring && guitar,
    out: inStage.out && night.out && highGrab
  }
}

/**
 * Can we get the blast course banana in Forest?
 * @returns true if we can get the banana.
 */
export const useDkBlastGb = (): LogicBool => {
  const inStage = useForestMushroomTop()
  const DKPortal = useShroomLevel2Portal()
  return {
    in: useBlast() && (inStage.in || DKPortal),
    out: useBlast() && inStage.out
  }
}

export const useDkMushGb = (): LogicBool => {
  const inStage = usePlayForest()
  const allGun = useAllGun()
  const hasCannons = useCannons()
  return {
    in: useSlamForest() && inStage.in && allGun && hasCannons,
    out: useSlamForest() && inStage.out && allGun && hasCannons
  }
}

export const useDkMillGb = (): LogicBool => {
  const inStage = usePlayForest()
  const day = useForestDay() && useDaySwitch()
  const night = useForestNight() && useNightSwitch()
  const canSlam = useSlamForest()
  const grab = useGrab()
  const DKPortal = useFrontMillPortal()
  return {
    in: inStage.in && (day.in || DKPortal) && night.in && canSlam && grab,
    out: inStage.out && (day.out || DKPortal) && night.out && canSlam && grab
  }
}

export const useForestBarn = (): LogicBool => {
  const inStage = usePlayForest()
  const night = useForestNight() && useNightSwitch()
  const canSlam = useSlamForest()
  const dk = useDk()
  const strong = useStrong()
  const DKPortal = useThornvineTopPortal()
  return {
    in: (inStage.in && night.in && canSlam && strong) || DKPortal,
    out: (inStage.out && night.out && dk && canSlam) || DKPortal
  }
}

export const useDkBarnGb = (): LogicBool => {
  const barn = useForestBarn()
  const climbing = useClimbing()
  const vine = useVine()
  const autoFinishBonuses = useAutoBonus()
  const hasASlam = useSlamForest()
  return {
    in: barn.in && hasASlam && (climbing && vine || autoFinishBonuses),
    out: barn.out && hasASlam
  }
}

export const useLankyMillGb = (): LogicBool => {
  const inStage = usePlayForest()
  const night = useForestNight() && useNightSwitch()
  const canSlam = useSlamForest()
  const homing = useHoming()
  const hardShooting = useHardShooting()
  const anyGun = useAnyGun()
  const lanky = useLanky()
  const hasBalloon = useBalloon()
  const hasClimbing = useClimbing()
  const DKPortal = useMillTopPortal()
  return {
    in: inStage.in && (hasBalloon || hasClimbing || DKPortal) && night.in && lanky && canSlam && anyGun && (homing || hardShooting),
    out: inStage.out && (hasBalloon || hasClimbing || DKPortal) && night.out && lanky && canSlam && anyGun
  }
}

export const useLankyMushGb = (): LogicBool => {
  const roof = useForestMushroomRoof()
  const lanky = useLanky()
  const canSlam = useSlamForest()
  const DKPortal = useLankyShroomTopPortal()
  return {
    in: (roof.in && lanky && canSlam) || DKPortal,
    out: (roof.out && lanky && canSlam) || DKPortal
  }
}

/*Alex edit: The former code for VerdantAsh's favorite banana, kept here for posterity because the alterations are historically significant.
export const useLankyRaceGb = (): LogicBool => {
  const owl = useForestOwl()
  const trombone = useTrombone()
  const sprint = useSprint()
  const boulder = useBoulderTech()
  return {
    in: owl && trombone && sprint,
    out: owl && trombone && boulder
  }
}

Thanks to an extremely infamous Season 3 tournament race where CharlesJarls choked the huge lead he had by spending, like, AN HOUR doing this banana with DK over and over and over again (which inspired this from me in response: https://github.com/A-l-e-x-9/lanky-tracker-tng/blob/main/src/renderer/src/assets/images/fucking-dumbass.png; CharlesJarls is NOW regarded as one of the greatest DK64 Rando speedrunners of all time, but damn, did he have one hell of a bad start!), 2Dos patched this banana so that you are now required to have Sprint! The "new" Lanky Race GB?*/
export const useLankyRaceGb = (): LogicBool => {
  const isDay = useForestDay() && useDaySwitch()
  const owl = useForestOwl()
  const trombone = useTrombone()
  const sprint = useSprint()
  return {
    in: isDay.in && owl.in && trombone && sprint,
    out: isDay.out && owl.out && trombone && sprint
  }
}

export const useTinyMushGb = (): LogicBool => {
  const inStage = usePlayForest()
  const tiny = useTiny()
  const canSlam = useSlamForest()
  const hasClimbing = useClimbing()
  return {
    in: inStage.in && tiny && canSlam && hasClimbing,
    out: inStage.out && tiny && canSlam && hasClimbing
  }
}

export const useTinyAntGb = (): LogicBool => {
  const owl = useForestOwl()
  const mini = useMini()
  const sax = useSax()
  const cannon = useCannons() //When you complete the tree stump gauntlet, a Barrel Cannon spawns to take you back out to Forest. Being able to use Cannons is in logic, while the seemingly-fandom-preferred way of dying or pause-exiting is out of logic unless you have LZR on and are deathwarping.
  return {
    in: owl.in && mini && sax && cannon,
    out: owl.out && mini && sax
  }
}

export const useTinySpiderGb = (): LogicBool => {
  const spider = useForestSpiderBoss()
  const anyGun = useAnyGun()
  return {
    in: spider.in && anyGun,
    out: spider.out && anyGun
  }
}

export const useTinyBeanGb = (): LogicBool => {
  const beanstalk = useForestBean()
  const bean = useBean()
  const mini = useMini()
  const sax = useSax()
  return {
    in: beanstalk.in && bean && mini && sax,
    out: beanstalk.out && bean && mini && sax
  }
}

export const useGeneralThing = (): LogicBool => {
  const inStage = usePlayForest()
  const anyKong = useAnyKong()
  return {
    in: inStage.in && anyKong,
    out: inStage.out && anyKong
  }
}

export const useArena = (): LogicBool => {
  const top = useForestMushroomTop()
  const frontMillStart = useFrontMillEscape()
  const anyKong = useAnyKong()
  const night = useForestNight() && useNightSwitch()
  return {
    in: frontMillStart.in && top.in && night.in && anyKong,
    out: frontMillStart.out && top.out && anyKong //In logic: climbing the ladder down. Out of logic: jumping off the top and curling back.
  }
}

export const useBeanDirt = (): LogicBool => {
  const beanstalk = useForestBean()
  return {
    in: useShockwave() && beanstalk.in,
    out: useShockwave() && beanstalk.out
  }
}

export const useGeneralDirt = (): LogicBool => {
  const inStage = usePlayForest()
  const frontMillPortal = useFrontMillEscape()
  return {
    in: useShockwave() && inStage.in && frontMillPortal.in,
    out: useShockwave() && inStage.out && frontMillPortal.out
  }
}

export const useBarnFairy = (): LogicBool => {
  const barn = useForestBarn()
  const hasClimbing = useClimbing()
  const camera = useCamera()
  const DKPortal = useThornvineTopPortal()
  return {
    in: ((barn.in && hasClimbing) || DKPortal) && camera,
    out: (barn.out || DKPortal) && camera
  }
}

export const useRaftersFairy = (): LogicBool => {
  const rafters = useDiddyRaftersGb()
  const [didRaftersGB] = useDonkStore(useShallow((state) => [state.checks]))
  const camera = useCamera()
  return {
    in: rafters.in && didRaftersGB[5013] && camera,
    out: rafters.out && didRaftersGB[5013] && camera
  }
}

export const useGeneralFairy = (): LogicBool => {
  const thing = useGeneralThing()
  const camera = useCamera()
  return {
    in: thing.in && camera,
    out: thing.out && camera
  }
}

export const useBarnKasplat = (): LogicBool => {
  const inStage = usePlayForest()
  const isBreathing = useAnyKong()
  const frontMill = useFrontMillEscape()
  const night = useForestNight() && useNightSwitch()
  return {
    in: inStage.in && isBreathing && frontMill.in && night.in,
    out: inStage.out && isBreathing && frontMill.in && night.out
  }
}

export const useOwlKasplat = (): LogicBool => {
  const inStage = useForestOwl()
  const anyKong = useAnyKong()
  return {
    in: inStage.in && anyKong,
    out: inStage.out && anyKong
  }
}

export const useNightKasplat = (): LogicBool => {
  const inStage = useForestMushroomTop()
  const anyKong = useAnyKong()
  const DKPortal = useShroomLevel2Portal()
  const evilDKPortal = useFrontMillEscape()
  const hasVines = useVine()
  const isNight = useForestNight() && useNightSwitch()
  return {
    in: ((inStage.in && evilDKPortal.in) || (DKPortal && hasVines && isNight)) && anyKong,
    out: ((inStage.out && evilDKPortal.out) || DKPortal) && anyKong
  }
}

export const useMushInteriorKasplat = (): LogicBool => {
  const inStage = usePlayForest()
  const hasClimbing = useClimbing()
  const hasJetbarrel = useRocket()
  const hasAllBananaports = useBananaportAll()
  const isHinaKagiyama = useTwirl()
  const hasChunky = useChunky()
  const hasTiny = useTiny()
  const hasDiddy = useDiddy()
  const DKPortal = useShroomLevel2Portal()
  const evilDKPortal = useFrontMillEscape()
  return {
    in: inStage.in && evilDKPortal.in && (hasClimbing || DKPortal),
    out: inStage.out && evilDKPortal.out && ((hasJetbarrel || hasAllBananaports) || ((isHinaKagiyama || hasChunky) && (hasTiny || hasDiddy)))
  }
}

export const useMushExteriorKasplat = (): LogicBool => {
  const inStage = usePlayForest()
  const hasClimbing = useClimbing()
  const hasJetbarrel = useRocket()
  const hasAllBananaports = useBananaportAll()
  const isHinaKagiyama = useTwirl()
  const hasChunky = useChunky()
  const DKPortal = useShroomLevel2Portal()
  const evilDKPortal = useFrontMillEscape()
  return {
    in: inStage.in && evilDKPortal.in && (hasClimbing || DKPortal),
    out: inStage.out && evilDKPortal.out && ((hasJetbarrel || hasAllBananaports) || (isHinaKagiyama || hasChunky))
  }
}

export const useMillFrontKegs = (): LogicBool => {
  const canEnterMills = useForestDay() && useDaySwitch()
  const DKPortal = useFrontMillPortal()
  const hasChunky = useChunky()
  const hasBarrels = useBarrel()
  return {
    in: (canEnterMills.in || DKPortal) && hasChunky && hasBarrels,
    out: (canEnterMills.out || DKPortal) && hasChunky && hasBarrels
  }
}

export const useMillBackKeg = (): LogicBool => {
  const canEnterMills = useForestDay() && useDaySwitch()
  const hasPrimatePunch = usePunch()
  const hasMiniMonkey = useMini()
  const DKPortal1 = useFrontMillPortal()
  const DKPortal2 = useBackMillPortal()
  const hasChunky = useChunky()
  const hasBarrels = useBarrel()
  return {
    in: ((DKPortal1 && hasMiniMonkey) || (canEnterMills.in && (hasPrimatePunch || hasMiniMonkey)) || DKPortal2) && hasChunky && hasBarrels,
    out: ((DKPortal1 && hasMiniMonkey) || (canEnterMills.out && (hasPrimatePunch || hasMiniMonkey)) || DKPortal2) && hasChunky && hasBarrels
  }
}
