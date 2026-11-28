import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './Components/Header/Header'
import MainBody from './Components/MainBody/MainBody'

function App() {
  // const [count, setCount] = useState(0)
 const[RecipeName, setRecipesName] = useState('');
 const[isINsearch , setisINsearch] = useState('false');


  return (
    <>
    <Header RecipeName={RecipeName} setRecipesName={setRecipesName} setisINsearch={setisINsearch}/>
    <MainBody RecipeName = {RecipeName}/>
    </>
  )
}

export default App
