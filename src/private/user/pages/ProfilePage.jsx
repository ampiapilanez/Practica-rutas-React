import { Outlet } from "react-router"
import { NavBarAdmin } from "../../admin/component/NavBarAdmin"


export const ProfilePage = () => {
  return (
     <>
      <div>
        <h2>Profile Page</h2>
        <NavBarAdmin/>

        <div>
          <Outlet />
        </div>
      </div>
    </>
  )
}
