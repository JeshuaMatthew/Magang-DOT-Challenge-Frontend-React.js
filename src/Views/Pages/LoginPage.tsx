import LoginForm from '../Components/LoginForm'
import texture from "../../assets/concrete-wall-texture.webp";

const LoginPage = () => {
  return (
    <main 
      style={{
        backgroundImage: `url(${texture}), linear-gradient(0deg, #140000 0.000%, #23071a 25.000%, #321a3a 50.000%, #402b4c 75.000%, #4d394e 100.000%)`
      }} 
      className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-blend-overlay bg-cover bg-center font-sans"
    >        
        <div className="bg-white/10 backdrop-blur-sm border border-white/60 p-8 md:p-12 rounded-sm shadow-[0_8px_32px_0_rgba(31,38,135,0.10)] max-w-md w-full flex flex-col items-center gap-8">
            
            <div className="flex flex-col gap-2">
                <h1 className="font-zalando text-3xl md:text-4xl font-bold text-white/90 tracking-tight">
                    Quiz O' Plenty
                </h1>
                <p className="text-white/60 text-sm tracking-wider">
                    Please enter your details to continue
                </p>
            </div>

            <LoginForm />

        </div>
    </main>
  )
}

export default LoginPage