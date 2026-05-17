import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar(props) {
  const darkMode = props.darkMode
  const onToggleDarkMode = props.onToggleDarkMode

  let themeButtonText = 'Dark mode'
  if (darkMode) {
    themeButtonText = 'Light mode'
  }

  function getHomeClass(navProps) {
    if (navProps.isActive) {
      return 'nav-link active'
    }
    return 'nav-link'
  }

  function getShopClass(navProps) {
    if (navProps.isActive) {
      return 'nav-link active'
    }
    return 'nav-link'
  }

  function getAdminClass(navProps) {
    if (navProps.isActive) {
      return 'nav-link active'
    }
    return 'nav-link'
  }

  function handleThemeClick() {
    onToggleDarkMode()
  }

  return (
    <nav className="navbar">
      <NavLink to="/" className={getHomeClass} end>
        Home
      </NavLink>
      <NavLink to="/shop" className={getShopClass}>
        Shop
      </NavLink>
      <NavLink to="/admin" className={getAdminClass}>
        Admin Portal
      </NavLink>
      <button
        type="button"
        className="theme-toggle-btn"
        onClick={handleThemeClick}
      >
        {themeButtonText}
      </button>
    </nav>
  )
}

export default Navbar
