import { NavLink } from "react-router"
import "./NavBar.css"

export const NavBar = ({ admin }) => {
  const getLinkClass = ({ isActive }) => {
    isActive ? 'isActive ' : 'navActive'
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
          <NavLink
            to='/productos'
            className={getLinkClass}>
            Productos
          </NavLink>
        </li>

        {/* Acceso */}
        <li className='nav-item'>
          <NavLink to='/login'
            className={getLinkClass}>
            Iniciar sesion
          </NavLink>
        </li>
        <li className='nav-item'>
          <NavLink to='/register'
            className={getLinkClass}>
            Register
          </NavLink>
        </li>
        <li className='nav-item'>
          <NavLink to='/'
            className={getLinkClass}>
            Cerrar sesión
          </NavLink>
        </li>

      </ul>
    </nav>
  )
}
