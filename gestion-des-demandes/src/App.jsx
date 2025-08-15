
import { Outlet } from "react-router-dom"
import Compteurs from "./component/Compteurs"
import Header from "./component/header/Header"


function App() {

  return (
   <main className="container">
    <Header/>
    <Outlet/>
   </main>
  )
}

export default App
