import { Link, Outlet } from "react-router"

export const ProductPage = () => {
  return (
    <div>
      <h2>ProductPage</h2>
      <div>
        <Link to="destacados">Destacados</Link>
        <Link to="ofertas">Ofertas</Link>
      </div>
      <div>
        <Outlet/>
      </div>

    </div>
  )
}
