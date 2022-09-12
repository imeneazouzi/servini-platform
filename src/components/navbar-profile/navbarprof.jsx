import React, { useState } from "react";
import "./navbar.css";
import { NavLink } from "react-router-dom";

const NavBarp = () => {
	const [activeHam, setActiveHam] = useState(false);
	const menuItems = (
		<>
			<NavLink to="/">Home</NavLink>
			<NavLink to="/HouseList">Services</NavLink>
			<NavLink to="/About">About</NavLink>
			<NavLink to="#">Log Out ➡️</NavLink>
			     
		</>
	);
	return (
		<div className="navbar-container">
			<nav>
				<div className="nav-container">
					<h1 className="nav-brand">Ism site</h1>
					<div className="menu">{menuItems}</div>
					
					<button
						className={activeHam ? "hamburger active-hamburger" : "hamburger"}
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
	);
};

export default NavBarp;