import KasplatPool from '@renderer/components/pools/Kasplats'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import JapesCheck from '../check'
import { useJapesHive, useGateKasplat } from '@renderer/hooks/japes'
import { useMini } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
const canReachHiveArea = useJapesHive()
const notChunkyKasplat = useGateKasplat()
const hasMiniMonkey = useMini()
return (
    <KasplatPool>
      <JapesCheck
        id={51000}
        checkType="Kasplat"
        name="Shuffled Kasplat: DK's Vanilla Location (lower portion of Hive Tunnel)"
        region="Hive Area"
        canGetLogic={notChunkyKasplat.in}
        canGetBreak={notChunkyKasplat.out}
      />
      <JapesCheck
        id={51003}
        checkType="Kasplat"
        name="Shuffled Kasplat: Tiny's Vanilla Location (upper portion of Hive Tunnel)"
        region="Hive Area"
        canGetLogic={notChunkyKasplat.in}
        canGetBreak={notChunkyKasplat.out}
      />
      <JapesCheck
        id={51007}
        checkType="Kasplat"
        name="Shuffled Kasplat: Under Chunky's giant GB"
        region="Hive Area"
        canGetLogic={canReachHiveArea.in}
        canGetBreak={canReachHiveArea.out}
      />
      <JapesCheck
        id={51016}
        checkType="Kasplat"
        name="Shuffled Kasplat: In the hive"
        region="Hive Area"
        canGetLogic={canReachHiveArea.in && hasMiniMonkey}
        canGetBreak={canReachHiveArea.out && hasMiniMonkey}
      />
    </KasplatPool>
  )
}

const HiveKasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default HiveKasplats
