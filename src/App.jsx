
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import { Route,Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AllProducts from './pages/AllProducts'
import ViewProducts from './pages/ViewProducts'
import PageNotFound from './pages/PageNotFound'
function App() {
  

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/products' element={<AllProducts/>}/>
        <Route path='/viewproducts/:id' element={<ViewProducts/>}/>
        <Route path='*' element={<PageNotFound/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
