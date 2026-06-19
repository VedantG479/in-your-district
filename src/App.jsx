import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import HomePage from './pages/HomePage'
import LandingPage from './pages/LandingPage'
import loadHomePageData from './loader/loadHomePageData'

const router = createBrowserRouter([
  {
    path: '/', 
    element: <HomePage/>, 
    loader: loadHomePageData
  }, 
  {
    path: '/auth', 
    element: <LandingPage/>
  }
])

function App() {
  return <RouterProvider router={router}/>
}

export default App
