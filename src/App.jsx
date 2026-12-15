import { Route, Routes } from "react-router"
import { DashboardPage } from "./private/admin/pages/DashboardPage"
import { ProfilePage } from "./private/user/pages/ProfilePage"
import { Login } from "./public/component/auth/Login"
import { Register } from "./public/component/auth/Register"
import { Destacados } from "./public/component/productos/Destacados"
import { Ofertas } from "./public/component/productos/Ofertas"
import { AuthPage } from "./public/pages/AuthPage"
import { HomePage } from "./public/pages/HomePage"
import { ProductPage } from "./public/pages/ProductPage"
      

function App() {

  return (
    <>
    {/*ZONA PUBLICA */}
     <Routes>
        <Route index element={<HomePage />} />
        <Route path='/' element={<HomePage />} />

        <Route elemnet={<AuthPage/>}>
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
        </Route>

        <Route path="productos">
          <Route index element={ProductPage}/>
          <Route path="destacados" element={<Destacados />} />
          <Route index="ofertas" element={<Ofertas />} />
        </Route>
      </Routes>

      {/*ZONA PRIVADA -- hay que protegerla */}
      <Routes>
        <Route path="dashboard" element={<DashboardPage/>}/>
        <Route path="profile" element={<ProfilePage/>}/>

      </Routes>
    </>
  )
}

export default App;
