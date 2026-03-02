import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./css/navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onLogoutClick = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate("/");
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const activeClass = ({ isActive }) =>
    isActive ? "active-link" : "";

  return (
    <nav className={`main-nav ${scrolled ? "scrolled" : ""}`}>
      
      <div className="logo">
        <NavLink to="/" onClick={handleLinkClick}>
          <h2>
            <span>V</span>ote
            <span className="for">F</span>or
            <span>C</span>hange
          </h2>
        </NavLink>
      </div>

      <div className={isMobileMenuOpen ? "menu-link mobile-active" : "menu-link"}>
        <ul>
          <li><NavLink to="/" className={activeClass} onClick={handleLinkClick}>Home</NavLink></li>
          <li><NavLink to="/About" className={activeClass} onClick={handleLinkClick}>About</NavLink></li>
          <li><NavLink to="/Service" className={activeClass} onClick={handleLinkClick}>Features</NavLink></li>
          <li><NavLink to="/Contact" className={activeClass} onClick={handleLinkClick}>Contact</NavLink></li>

          {isAuthenticated && user?.role === "user" && (
            <li><NavLink to="/voting" className={activeClass} onClick={handleLinkClick}>Voting</NavLink></li>
          )}

          {isAuthenticated && user?.role === "admin" && (
            <li><NavLink to="/onlinevoting" className={activeClass} onClick={handleLinkClick}>Create Poll</NavLink></li>
          )}

          {isAuthenticated && (
            <li><NavLink to="/profile" className={activeClass} onClick={handleLinkClick}>Profile</NavLink></li>
          )}

          <li>
            {isAuthenticated ? (
              <button onClick={onLogoutClick} className="logout-button">
                Logout
              </button>
            ) : (
              <NavLink to="/Login" className="login-button" onClick={handleLinkClick}>
                Login
              </NavLink>
            )}
          </li>
        </ul>
      </div>

      <div className="hamburger-menu" onClick={toggleMobileMenu}>
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default Navbar;