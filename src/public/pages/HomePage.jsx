import { Outlet } from "react-router"
import { NavBar } from "../component/comun/nav/NavBar"



export const HomePage = () => {
  return (
       <>
      <div>
        <h2>Home Page</h2>
        <NavBar />

        <div>
          <Outlet />
        </div>
      </div>
    </>
  )
}
