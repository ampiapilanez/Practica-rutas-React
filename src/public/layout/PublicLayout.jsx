import { NavBar } from "../component/comun/NavBar"

export const PublicLayout = () => {
  return (
    <>
      <header>
        <p>Encabezado Autenticacion</p>
      </header>
      
      <NavBar/>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>Copyright © 2026 Team Two.</p>
      </footer>
    </>
  )
}
