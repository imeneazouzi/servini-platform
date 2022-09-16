import './App.css'
import Login from './components/login/login'
import Signin from './components/creat-acc/signin'
import Profile from './components/profile/profile'
import About from './components/about'
import Home from './components/home'
import Ads from './components/creatAds/ads'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useAuth, useRedirectWhenLoggedIn } from 'services/auth'
import HouseContextProvider from 'context/HouseContext'
import PropertyDetails from './components/property-details'
import Header from './components/Header'
import HouseList from './components/home/HouseList'
import Footer from './components/Footer'
import * as admin from './components/admin'
import { occupationInput, profileAdmin } from './formSource'
import Protected from './components/Protected'

function App() {
  const { user, loading, error } = useAuth()

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="max-w-[1770px] mx-auto bg-white">
      <HouseContextProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/HouseList" element={<HouseList />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/profile" element={<Profile />} />
            <Route
              path="/creat-ads"
              element={
                <Protected>
                  <Ads />
                </Protected>
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/admin">
              <Route
                path="dashboard"
                element={
                  <Protected role="admin">
                    <admin.Dashboard />
                  </Protected>
                }
              />
              <Route
                path="users"
                element={
                  <Protected role="admin">
                    <admin.ListUser />
                  </Protected>
                }
              />
              <Route
                path="occupations"
                element={
                  <Protected role="admin">
                    <admin.OccupationsUser />
                  </Protected>
                }
              />

              <Route
                path="occupations/new"
                element={
                  <Protected role="admin">
                    <admin.NewOccupation />
                  </Protected>
                }
              />

              <Route
                path="comments"
                element={
                  <Protected role="admin">
                    <admin.Comments />
                  </Protected>
                }
              />

              <Route
                path="ads"
                element={
                  <Protected role="admin">{/* <admin.Ads /> */}</Protected>
                }
              />
            </Route>
          </Routes>
          <Footer />
        </BrowserRouter>
      </HouseContextProvider>
    </div>
  )
}

export default App
