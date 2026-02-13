import { useState } from "react";
import { useAuth } from "../Auth/AuthProvider";

const LoginForm = () => {

    const {Login} =  useAuth()
    const handleSubmit = (event : React.FormEvent<HTMLFormElement>) =>{
        event.preventDefault();
        if(!Login({email,password})){
            setError("Your email or password is not valid");
        }
    }

    const [error, setError] = useState<String | undefined>(undefined);
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full text-left">
        
        <div className="flex flex-col gap-2">
            <label 
                htmlFor="email" 
                className="text-white/70 text-xs font-bold uppercase tracking-widest pl-1"
            >
                Email
            </label>
            <input 
                required 
                name="email" 
                type="email" 
                id="email" 
                value={email} 
                onChange={(input) => setEmail(input.target.value)} 
                className="w-full bg-black/20 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-sky-300/50 focus:bg-white/5 transition-all"
                placeholder="Enter your email"
            />
        </div>

        <div className="flex flex-col gap-2">
            <label 
                htmlFor="password" 
                className="text-white/70 text-xs font-bold uppercase tracking-widest pl-1"
            >
                Password
            </label>
            <input 
                required 
                name="password" 
                type="password" 
                id="password" 
                value={password} 
                onChange={(input) => setPassword(input.target.value)} 
                className="w-full bg-black/20 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-sky-300/50 focus:bg-white/5 transition-all"
                placeholder="••••••••"
            />
        </div>

        <div className={`
            p-3 rounded-sm bg-red-500/10 border border-red-500/20 text-red-200 text-sm text-center font-medium transition-all duration-300
            ${error === undefined ? "hidden opacity-0" : "opacity-100 block" }
        `}>
            {error}
        </div>

        <input 
            type="submit" 
            value="Sign In" 
            className="mt-4 w-full px-10 py-3 rounded-sm bg-sky-200/20 hover:bg-sky-300/30 border border-blue-200/40 backdrop-blur-md text-white/90 font-semibold text-lg transition-colors duration-100 shadow-sm cursor-pointer uppercase tracking-wider"
        />

    </form>
  )
}

export default LoginForm