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
import Header from './components/Header'
import HouseList from './components/home/HouseList'
import Footer from './components/Footer'
import * as admin from './components/admin'
import { occupationInput, profileAdmin } from './formSource'

function App() {
  const { user, loading, error } = useAuth()

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="max-w-[1440px] mx-auto bg-white">
      <HouseContextProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/HouseList" element={<HouseList />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/creat-ads" element={<Ads />} />
            <Route path="/about" element={<About />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/admin">
              <Route path="login" element={<admin.Login />} />
              <Route path="dashboard" element={<admin.Dashboard />} />
              <Route
                path="profile"
                element={
                  <admin.ProfileAdmin
                    inputs={profileAdmin}
                    title="Edit profile"
                  />
                }
              />
              <Route path="users" element={<admin.ListUser />} />
              <Route path="occupations" element={<admin.OccupationsUser />} />
            </Route>
          </Routes>
          <Footer />
        </BrowserRouter>
      </HouseContextProvider>
    </div>
  )
}

export default App
