import StartForm from "../Components/StartForm"
import texture from "../../assets/concrete-wall-texture.webp"

const QuizStartPage = () => {
  return (
    <main 
      style={{
        backgroundImage: `url(${texture}), linear-gradient(0deg, #140000 0.000%, #23071a 25.000%, #321a3a 50.000%, #402b4c 75.000%, #4d394e 100.000%)`
      }}
      className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-blend-overlay bg-cover bg-center font-sans"
    >
        <div className="bg-white/10 backdrop-blur-sm border border-white/60 p-10 md:p-12 rounded-sm shadow-[0_8px_32px_0_rgba(31,38,135,0.10)] max-w-lg w-full flex flex-col items-center gap-8">
            
            <h1 className="text-3xl md:text-4xl font-bold text-white/80 tracking-tight">
                Setup Your Quiz
            </h1>

            <div className="w-full">
                <StartForm />
            </div>
            
        </div>
    </main>
  )
}

export default QuizStartPage