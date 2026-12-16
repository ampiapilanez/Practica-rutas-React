import { Link, Outlet } from "react-router"
import { NavBar } from "../component/comun/NavBar"

export const ProductPage = () => {
  return (
    <>
      <div>
        <h2>ProductPage</h2>
        <NavBar />

        <div>
          <Link to="destacados">Destacados</Link>
          <Link to="ofertas">Ofertas</Link>
        </div>

        <div>
          <Outlet />
        </div>
      </div>
    </>
  )
}
