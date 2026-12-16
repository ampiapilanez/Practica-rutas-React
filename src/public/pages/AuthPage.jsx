
import { useContext } from "react"
import { Outlet } from "react-router"
import { AuthContext } from "../../context/AuthContext"

export const AuthPage = () => {

  const { isLoged, logout, login, user } = useContext(AuthContext)
  const usuario = {
  name: "Pepe",
  rol: "admin"
}

login(usuario)

  return (
    <div>
      <h1>Login Page</h1>
      <p>
        Estado de sesión: {isLoged ? "Conectado" : "Desconectado"}
      </p>

      <button onClick={() => login(usuario)}>
        Iniciar sesión
      </button>

      <button onClick={logout}>
        Cerrar sesión
      </button>

      <Outlet />

    </div>
  )
}
