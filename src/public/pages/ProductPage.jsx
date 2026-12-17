import { Link, Outlet } from "react-router"
import { NavBar } from "../component/comun/nav/NavBar"
import { UseForm } from "../component/comun/hooks/UseFetch"


export const ProductPage = () => {
  return (
    <>
      <div>
        <h2>Product Page</h2>
        <NavBar/>

        <div>
          <Link to="destacados" >Destacados</Link>
          <Link to="ofertas" >Ofertas</Link>
        </div>

        <div>
          <UseForm/>
          <Outlet />
        </div>
      </div>
    </>
  )
}
