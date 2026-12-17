export const Login = () => {
  return (
    <>
      <div>
        <h2>login</h2>
        
        <section>
          <form>
            <input
                type="text"
                name="email"
                placeholder="Email"
                required
      
            />
            <input
                type="password"
                name="email"
                placeholder="contraseña"
                required
                
            />
            <button  type="submit">
                Iniciar sesión 
            </button> 
          </form>
        </section>
        
      </div>
    </>
  )
}
