import FairyPool from '@renderer/components/pools/Fairies'
import { useKremFairy } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const UpperKremFairy: React.FC = () => (
  <FairyPool>
      <IslesCheck
        id={83}
        checkType="Fairy"
        name="Fairy Behind Helm Lobby"
        region="K. Rool's Island"
        canGetLogic={useKremFairy()}
      />
  </FairyPool>
)

export default UpperKremFairy
