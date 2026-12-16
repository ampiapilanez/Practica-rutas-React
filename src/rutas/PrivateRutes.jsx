
import { useContext } from "react"
import { Navigate, Outlet } from "react-router"
import { AuthContext } from "../context/AuthContext"

export const PrivateRutes = ({ requiredRol }) => {

  const { isLoged, user } = useContext(AuthContext)

  if (!isLoged) {
    return <Navigate to="/login" />
  }
  
  if (requiredRol && user?.rol !== requiredRol) {
    return <Navigate to="/" />
  }

  return <Outlet />
}
