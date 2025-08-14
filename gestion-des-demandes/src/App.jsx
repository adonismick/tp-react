
import Compteurs from "./component/Compteurs"


function App() {

  return (
    <div className="container ">
   <p><Compteurs initial={1}/></p>
    <p><Compteurs initial={2}/></p>
     <p><Compteurs initial={3}/></p>
    </div>
  )
}

export default App
