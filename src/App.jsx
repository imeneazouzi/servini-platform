import './App.css'
import Login from './components/login/login'
import Signin from './components/creat-acc/signin'
import Profile from './components/profile/profile'
import About from './components/about'
import Home from './components/home'
import Ads from './components/creatAds/ads'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useAuth } from 'services/auth'
import HouseContextProvider from 'context/HouseContext'
import PropertyDetails from './components/property-details'

function App() {
  const { user, loading, error } = useAuth()

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <HouseContextProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/creat-ads" element={<Ads />} />
            <Route path="/about" element={<About />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
          </Routes>
        </BrowserRouter>
      </HouseContextProvider>
    </div>
  )
}

export default App
