import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './component/Layout/Layout.jsx'
import Notfound from './component/Notfound/Notfound.jsx'
import Home from './component/Home/Home.jsx'
import About from './component/About/About.jsx'
import Portfolio from "./component/Portfolio/Portfolio.jsx";
import Contact from './component/Contact/Contact.jsx'
function App() {
const route = createBrowserRouter([
      {path:'',element:<Layout/>,children:[
        {index:true , element:<Home/>},
        {path:'about' , element:<About/>},
        {path:'portfolio' , element:<Portfolio/>},
        {path:'contact' , element:<Contact/>},
        {path:'*',element:<Notfound/>}]},
    ])
  return (
    <>
    <RouterProvider router={route}/>
    </>
  )
}
export default App