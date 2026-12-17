import { useState } from "react"
import { AuthContext } from "./AuthContext"


export const AuthProvider = ({ children }) => {
    //trucath true json y cath renurn null (es donde se inicializa)
    // sale de un useState de user y setusser

    const [user, setUser] = useState(null)
    const [isLoged, steIsLoged] = useState(false)
    //aca el tiene un isloged  => Boolean (user) y un isError

    const login = (UserData) => {
        //localStorage 
        setUser(UserData)
        steIsLoged(true)
    }
    const logout = () => {
        //localStorage 
        setUser(null)
        steIsLoged(false)
    }
    //resetar el local 

    return (
        <AuthContext.Provider value={{ user, isLoged, login, logout }}>
            {children}
        </AuthContext.Provider>

    )
}
