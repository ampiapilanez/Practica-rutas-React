
export const PublicLayout = () => {
  return (
    <>
      <header>
        <p>Encabezado Autenticacion</p>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>Copyright © 2026 Team Two.</p>
      </footer>
    </>
  )
}
