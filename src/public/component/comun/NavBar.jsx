import { NavLink } from "react-router"
import "./NavBar.css"

export const NavBar = () => {
const getLinkClass = ({isActive}) => {
  isActive ? 'active text.primary' : 'navActive'
}


  return (
    <nav>
      <ul className="nav-contenedor">
        {/* Enlaces Zona Pública */}
        <li className='nav-item'>
          <NavLink
            to='/index'
            className={getLinkClass}>
            Home
          </NavLink>
        </li>

        <li className='nav-item'>
          <NavLink to='/productos'
          className={getLinkClass}>
            Productos
          </NavLink>
        </li>

        {/* Enlaces Zona Privada */}
        <li className='nav-item'>
          <NavLink to='/dashboard'
          className={getLinkClass}>
            Dashboard
          </NavLink>
        </li>

        {/* Acceso */}
        <li className='nav-item'>
          <NavLink to='/login'
          className={getLinkClass}>
            Login
          </NavLink>
        </li>
        <li className='nav-item'>
          <NavLink to='/register'
          className={getLinkClass}>
            Register
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
