import { useState } from "react"
import { AuthContext } from "./AuthContext"


export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [isLoged, steIsLoged] = useState(false)


    const login = (UserData) => {
        setUser(UserData)
        steIsLoged(true)
    }
    const logout = () => {
        setUser(null)
        steIsLoged(false)
    }

  return (
    <AuthContext.Provider value={{user, isLoged, login, logout}}>
        {children}
    </AuthContext.Provider>
    
  )
}
