import { Route, Routes } from "react-router"
import { HomePage } from "./public/pages/HomePage"
import { Login } from "./public/component/auth/Login"
import { Register } from "./public/component/auth/Register"
import { ProductPage } from "./public/pages/ProductPage"
import { AuthPage } from "./public/pages/AuthPage"
import { Destacados } from "./public/component/productos/Destacados"
import { Ofertas } from "./public/component/productos/Ofertas"
import { PrivateRutes } from "./rutas/PrivateRutes"
import { DashboardPage } from "./private/admin/pages/DashboardPage"
import { ProfilePage } from "./private/user/pages/ProfilePage"
import { AuthProvider } from "./context/AuthProvider"


function App() {

  return (
    <AuthProvider>
      <Routes>

        {/* ZONA PUBLICA */}

      <Route path="/" element={<HomePage />} />
      <Route path="/index" element={<HomePage />} />

      <Route element={<AuthPage />}>
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
      </Route>

      <Route path="productos">
        <Route index element={<ProductPage />} />
        <Route path="destacados" element={<Destacados />} />
        <Route path="ofertas" element={<Ofertas />} />
      </Route>

      {/* ZONA PRIVADA */}

      <Route element={<PrivateRutes />}>
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* ZONA PRIVADA ADMIN */}

      <Route element={<PrivateRutes requiredRol="admin" />}>
        <Route path="dashboard" element={<DashboardPage />} />
      </Route>

    </Routes>

    </AuthProvider >
  )
}

export default App
