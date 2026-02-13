import { createContext, useContext, useState, type ReactNode } from "react";
import { DeleteUserData, GetUserData, SaveUserData } from "../../Services/UserServices";
import type { LoginType } from "../../Types/LoginType";
import type { AuthContextType } from "../../types/AuthContextType";




const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({children} : {children : ReactNode}) =>{
    const [isAuthenticated, setIsAuthenticated] = useState(!!GetUserData())

    const Login = ({email, password} : LoginType) : boolean => {
        if(SaveUserData({email, password})){
            setIsAuthenticated(true);
            return true;
        }

        return false;
    }

    const Logout = ()=>{
        DeleteUserData();
        setIsAuthenticated(false);
    }

    return (
        <AuthContext.Provider value={{isAuthenticated, Login, Logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () =>{
    const context = useContext(AuthContext);
    if(!context){
        throw new Error("useAuth must be used within AuthProvider")
    }

    return context;
}