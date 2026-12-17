
export const Register = () => {
  const handleSubmit = (ev) => {
   
  };
  return (
    <>
      <div>
        <h2>Register</h2>

        <section>
          <form>
            <input
              type="text"
              name="usuario"
              placeholder="Nombre"
              required
            />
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
            <button type="submit">
              Registrar
            </button>
          </form>
        </section>
      </div>
    </>
  )
}
