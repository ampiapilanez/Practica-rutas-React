import { Outlet } from "react-router"
import { NavBarAdmin } from "../component/NavBarAdmin"

export const DashboardPage = () => {
  return (
     <>
      <div>
        <h2>Dashboard Page</h2>
        <NavBarAdmin/>

        <div>
          <Outlet />
        </div>
      </div>
    </>
  )
}
