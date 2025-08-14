
import Compteurs from "./component/Compteurs"


function App() {

  return (
    <>
   <p><Compteurs value={1}/></p>
    <p><Compteurs initial={2}/></p>
     <p><Compteurs initial={3}/></p>
    </>
  )
}

export default App
