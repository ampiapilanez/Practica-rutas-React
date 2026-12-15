
export const AuthPage = () => {
  return (
  
    <div>
      <h1>AuthPage</h1>
      <div>
        <link to="login">Login</link>
        <link to="register">Register</link>
      </div>
      <div>
        <Outlet/>
      </div>

    </div>
  
  )
}
