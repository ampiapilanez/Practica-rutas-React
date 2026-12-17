import { NavLink } from "react-router"
import "./NavBarAdmin.css"

export const NavBarAdmin = () => {
    return (
        <>
            <nav>
                <ul className="navContenedorAdmin">
                    {/* Enlaces Zona privada */}
    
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
                </ul>
            </nav>
        </>
    )
}
