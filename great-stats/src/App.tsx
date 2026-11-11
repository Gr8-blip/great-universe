import Constructs from "./sections/Constructs"
import Origin from "./sections/Origin"
import Laboratory from "./sections/Laboratory"
import Trajectory from "./sections/Trajectory"
import Transmission from "./sections/Transmission"

const App = () => {
  return (
    <>
      <Origin />
      <Constructs />
      <Laboratory />
      <Trajectory />
      <Transmission />
    </>
  )
}

export default App