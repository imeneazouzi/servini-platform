import React, { useState } from 'react'
import './Navbar.css'
import { NavLink } from 'react-router-dom'
import { useLogout, useProtected } from 'services/auth'
import { useAuth } from 'services/auth'

const NavBar = () => {
  const { logout, isLoggedIn } = useLogout()
  const { loading, is } = useProtected()
  const [activeHam, setActiveHam] = useState(false)

  if (loading) {
    return <div>Loading...</div>
  }

  const menuItems = (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/HouseList">Services</NavLink>
      <NavLink to="/about">About</NavLink>

      {isLoggedIn ? (
        <>
          <NavLink to="/profile">Profile</NavLink>
          <button
            onClick={logout}
            className="bg-red-500 px-2 py-1 rounded-xl text-white"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/signin">Sign in</NavLink>
        </>
      )}
    </>
  )
  return (
    <div className="navbar-container">
      <nav>
        <div className="nav-container">
          <h1 className="nav-brand">Servini .</h1>
          <div className="menu">{menuItems}</div>
          <button
            className={activeHam ? 'hamburger active-hamburger' : 'hamburger'}
            onClick={() => setActiveHam(!activeHam)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      {activeHam && <div className="nav-dropdown">{menuItems}</div>}
    </div>
  )
}

export default NavBar
