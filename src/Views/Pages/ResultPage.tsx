import { useState } from "react"
import { ClearQuizData, GetQuizResult, getTotalPoint } from "../../Services/UserServices"
import type { QuizResultType } from "../../types/QuizResultType"
import QuizResultList from "../Components/QuizResultList";
import texture from "../../assets/concrete-wall-texture.webp"; 

const ResultPage = () => {
  
  const [quizResult] = useState<QuizResultType[] | undefined>(GetQuizResult());  

  const MainWrapper = ({ children }: { children: React.ReactNode }) => (
    <main 
      style={{
        backgroundImage: `url(${texture}), linear-gradient(0deg, #140000 0.000%, #23071a 25.000%, #321a3a 50.000%, #402b4c 75.000%, #4d394e 100.000%)`
      }} 
      className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-blend-overlay bg-cover bg-center font-sans"
    >        
        <div className="bg-white/10 backdrop-blur-sm border border-white/60 p-6 md:p-10 rounded-sm shadow-[0_8px_32px_0_rgba(31,38,135,0.10)] max-w-3xl w-full flex flex-col items-center gap-8 max-h-[90vh]">
            {children}
        </div>
    </main>
  );

  if(!quizResult){
    return (
      <MainWrapper>
        <h1 className="text-2xl font-bold text-white/80">Error: Data not found</h1>
        <p className="text-white/60">how ?</p>
        <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 rounded-sm bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
            Reload
        </button>
      </MainWrapper>
    )
  }

  const handleQuit = () =>{
    ClearQuizData();
    window.location.reload();
  }

  const {totalCorrect, totalMistake, totalUnanswered} = getTotalPoint(quizResult);
  
  return (
    <MainWrapper>
      <div className="w-full border-b border-white/20 pb-4">
          <h1 className="font-zalando text-3xl md:text-4xl font-bold text-white/90 tracking-tight">
            Quiz Results
          </h1>
          <p className="text-white/60 text-sm mt-2 tracking-wider">
             Review your answers below
          </p>
      </div>

      <div className="w-full overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-4">
          <QuizResultList quizResults={quizResult}/>
      </div>

      <div className="w-full grid grid-cols-3 gap-3 md:gap-4 shrink-0 pt-2">
          
          <div className="flex flex-col items-center p-3 rounded-sm bg-green-500/10 border border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.1)] backdrop-blur-md">
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-green-400 mb-1">
                  Correct
              </span>
              <span className="font-zalando text-3xl md:text-4xl text-green-300 drop-shadow-sm">
                  {totalCorrect}
              </span>
          </div>

          <div className="flex flex-col items-center p-3 rounded-sm bg-red-500/10 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)] backdrop-blur-md">
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-red-400 mb-1">
                  Wrong
              </span>
              <span className="font-zalando text-3xl md:text-4xl text-red-300 drop-shadow-sm">
                  {totalMistake}
              </span>
          </div>

          <div className="flex flex-col items-center p-3 rounded-sm bg-yellow-500/10 border border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.1)] backdrop-blur-md">
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-yellow-400 mb-1">
                  Skipped
              </span>
              <span className="font-zalando text-3xl md:text-4xl text-yellow-300 drop-shadow-sm">
                  {totalUnanswered}
              </span>
          </div>

      </div>
      
      <div className="w-full pt-4 border-t border-white/20">
          <button 
            onClick={handleQuit}
            className="px-10 py-3 w-full md:w-auto rounded-sm bg-sky-200/20 hover:bg-sky-300/30 border border-blue-200/40 backdrop-blur-md text-white/90 font-semibold text-lg transition-colors duration-100 shadow-sm"
          >
            Quit & Restart
          </button>
      </div>
    </MainWrapper>
  )
}

export default ResultPage