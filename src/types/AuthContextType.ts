import type { LoginType } from "./LoginType";

export interface AuthContextType{
    isAuthenticated : boolean,
    Login : ({email, password} : LoginType)=>boolean,
    Logout : ()=> void,
}