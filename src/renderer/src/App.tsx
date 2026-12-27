import Checklist from './Checklist'
import MoveTable from './components/moves/MoveTable'
import Bosses from './components/settings/Bosses'
import LevelTable from './components/settings/LevelTable'
import RuntimeSettings from './components/settings/RuntimeSettings'
import SwitchsanitySelector from './components/settings/Switchsanity'
import Kontracts from './components/settings/kontracts'

const App = (): JSX.Element => {
  return (
    <>
      <main>
        <article>
          <MoveTable />
          <Kontracts />
          <LevelTable />
          <Bosses />
          <RuntimeSettings />
          <SwitchsanitySelector />
        </article>
        <Checklist />
      </main>
    </>
  )
}

export default App
