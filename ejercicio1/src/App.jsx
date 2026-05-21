import './App.css'
import Titulo from './components/Titulo'
import Buton from './components/Buton'
import Profile from './components/Profile'
import MisDatos from './components/MisDatos'


function App() {

  const logueado = false;
  let content;

  if (logueado) {
    content = <MisDatos />
  } else {
    content = <p>No estoy logueado</p>
  }

  return (
    <>

      <Titulo/>
      <Profile/>
      <Buton/>
      <br/>

      <div>
        {content}
     </div>

    </>
  )

}

export default App
