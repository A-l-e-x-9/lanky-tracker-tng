import { useShallow } from 'zustand/react/shallow'

import useDonkStore from '@renderer/store'
import { Level, SelectableRegionValues } from '@renderer/store/common'
import { useKRoolKontracts } from '@renderer/hooks/isles'

export type LevelCheckProps = {
  id: number
  checkType: SelectableCheckTypes
  checkType2?: SelectableCheckTypes
  name: string
  region?: SelectableRegionValues
  canGetLogic?: boolean
  canGetBreak?: boolean
}

type ItemCheckProps = LevelCheckProps & {
  level: Level
  done: boolean
}

const ItemCheck: React.FC<ItemCheckProps> = (props) => {
  const { id, checkType, checkType2, name, region, done, canGetLogic } = props
  let { canGetBreak } = props
  const [setCheck, foolish, hoard] = useDonkStore(
    useShallow((state) => [state.setCheck, state.foolish, state.hoard])
  )
  const foolishValues = Object.values(foolish)
  const hoardValues = Object.values(hoard)
  const isFoolish = foolishValues.some((f) => f === region)
  const isHoard = hoardValues.some((f) => f === region)
  const isCoCoinCheck = useKRoolKontracts('Company Coins')
  const isMedalCheck = useKRoolKontracts('Medals')
  const isBossCheck = useKRoolKontracts('Bosses')
  const isKillTheWabbit = useKRoolKontracts('Kill the Wabbit')
  const isBonusSeed = useKRoolKontracts('Bonus Levels')
  const isKeyCheck = useKRoolKontracts('Keys')
  const isDKArcadeSeed = useKRoolKontracts('Round 2 of DK Arcade')
  const isToyMonsterSeed = useKRoolKontracts('Defeat the Toy Monster')
  const isKRoolsChallenge = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge))
  const medalsInRotation = useDonkStore(useShallow((state) => state.settings.poolBananaMedals))
  const ninCoin = useDonkStore(useShallow((state) => state.settings.poolNintendoCoin))
  const rareCoin = useDonkStore(useShallow((state) => state.settings.poolRarewareCoin))
  const coCoinsInRotation = ninCoin || rareCoin
  const keysInRotation = useDonkStore(useShallow((state) => state.settings.poolKeys))

  if (canGetBreak === undefined) {
    canGetBreak = canGetLogic
  }
  let logicState = 'not-available'
  if (canGetLogic) {
    logicState = 'available'
  } else if (canGetBreak) {
    logicState = 'logic-break'
  }

  const rowNames: string[] = ['check-row']
  if (done) {
    rowNames.push('checked')
  }
  if (isFoolish
  || (isCoCoinCheck && props.checkType === 'Company Coin' && !coCoinsInRotation)
  || (isMedalCheck && props.checkType === 'Medal' && !medalsInRotation)
  || ((isBossCheck || isKRoolsChallenge || (isKeyCheck && !keysInRotation)) && props.checkType === 'Boss')
  || (isKillTheWabbit && props.id === 6042)
  || (isBonusSeed || isKRoolsChallenge) && props.checkType === 'Bonus Barrel'
  || (isDKArcadeSeed && props.id === 3005)
  || (isToyMonsterSeed && props.id === 3040)) {
    rowNames.push('foolish')
  } else if (isHoard) {
    rowNames.push('woth')
  } else {
    switch (props.checkType) {
      case 'Golden Banana':
        rowNames.push('gb-check')
        break
      case 'Bonus Barrel':
        rowNames.push('bonus-check')
        break
      case 'Minecart/Race':
        rowNames.push('minecart-race-check')
        break
      case 'Gauntlet/Miniboss':
        rowNames.push('gauntlet-miniboss-check')
        break
      case 'Kong':
        rowNames.push('kong-check')
        break
      case 'Shop':
        rowNames.push('shop-check')
        break
      case 'Kasplat':
        rowNames.push('kasplat-check')
        break
      case 'Medal':
        rowNames.push('medal-check')
        break
      case 'Half-Medal':
        rowNames.push('half-medal-check')
        break
      case 'Fairy':
        rowNames.push('fairy-check')
        break
      case 'Rainbow Coin':
        rowNames.push('rainbow-coin-check')
        break
      case 'Crown':
        rowNames.push('crown-check')
        break
      case 'Wrinkly Door':
        rowNames.push('wrinkly-door-check')
        break
      case 'Boss':
        rowNames.push('boss-check')
        break
      case 'Melon Crate':
        rowNames.push('melon-crate-check')
        break
      case 'Pearl':
        rowNames.push('pearl-check')
        break
      case 'The Bean™':
        rowNames.push('THE-BEAN')
        break
      case 'Company Coin':
        rowNames.push('co-coin-check')
        break
      case 'Boulder':
        rowNames.push('boulder-check')
        break
      case 'Enemy':
        rowNames.push('enemy-check')
        break
      case 'Fungi Forest Time':
        rowNames.push('time-check')
        break
      case 'Other Breakable':
        rowNames.push('breakable-check')
        break
      case 'Balloon':
        rowNames.push('balloon-check')
        break
      case 'Minecart/Race' && checkType2 === 'Bonus Barrel':
        rowNames.push('minecart-bonus-check')
        break
      default: //Push nothing.
    }
  }
  
  const classNames = rowNames.join(' ')
  const [hideRedChecks, hideYellowChecks] = useDonkStore(useShallow((state) => [state.ui.hideRed, state.ui.hideYellow]))

if (hideRedChecks && logicState==='not-available' || hideYellowChecks && logicState==='logic-break') {
  return false
} else {
  return (
    <>
      <div className={classNames}>
        <span>{name}</span>
        <span>&nbsp;</span>
        <span className={logicState}>⬤</span>
        <span>&nbsp;</span>
      </div>
      <div className={classNames}>{region}</div>
      <div className={classNames}>
        <input
          key={'checkbox-' + id}
          type="checkbox"
          name={'checkbox-' + id}
          checked={!!done}
          onChange={(e) => setCheck(id, e.target.checked)}
        />
      </div>
    </>
  )
  }
}

export default ItemCheck
