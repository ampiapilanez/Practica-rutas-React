
import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"
import { NavBar } from "../component/comun/nav/NavBar"
import { Register } from "../component/auth/Register"
import { Login } from "../component/auth/Login"
import { Outlet } from "react-router"


export const AuthPage = () => {

  const usuario = {
    name: "Pepe",
    rol: "admin"
  }

  return (
    <>
    <NavBar/> 
    
    <Outlet/>
    </>
  )
}
