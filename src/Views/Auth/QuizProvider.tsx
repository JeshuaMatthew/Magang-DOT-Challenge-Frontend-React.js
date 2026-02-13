
import { createContext, useContext, useState, type ReactNode } from 'react';
import {  ClearQuizData, GetUserQuizState, InitializeQuiz } from '../../Services/UserServices';
import type { QuizContextType } from '../../types/QuizContextType';
import texture from "../../assets/concrete-wall-texture.webp";


const QuizContext = createContext<QuizContextType | null>(null);

export const QuizProvider = ({children} : {children : ReactNode}) => {
    let [isOnQuiz, setIsOnQuiz] = useState(GetUserQuizState());
    let [loading, setLoading] = useState(false);

    const StartQuiz = async (quizAmmount : number, timeByMunites : number) =>{
        setLoading(true);
        await InitializeQuiz(quizAmmount, timeByMunites * 60000);
        setIsOnQuiz(true);
        setLoading(false);
    } 

    const StopQuiz = () => {
        setIsOnQuiz(false);
        ClearQuizData();
    }
    return (
       <QuizContext.Provider value={{ isOnQuiz, StartQuiz, StopQuiz }}>
        {loading ? (
            <main 
                style={{
                    backgroundImage: `url(${texture}), linear-gradient(0deg, #140000 0.000%, #23071a 25.000%, #321a3a 50.000%, #402b4c 75.000%, #4d394e 100.000%)`
                }} 
                className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-blend-overlay bg-cover bg-center font-sans fixed inset-0 z-50"
            >        
                <div className="bg-white/10 backdrop-blur-sm border border-white/60 p-10 rounded-sm shadow-[0_8px_32px_0_rgba(31,38,135,0.10)] flex flex-col items-center gap-6">
                    
                    <div className="w-12 h-12 border-4 border-white/20 border-t-white/90 rounded-full animate-spin"></div>
                    
                    <h2 className="font-zalando text-xl md:text-2xl font-bold text-white/80 tracking-wider animate-pulse">
                        Loading Quiz...
                    </h2>

                </div>
            </main>
        ) : (
            children
        )}
    </QuizContext.Provider>
    )
}


export const useQuiz = ()=>{
    const context = useContext(QuizContext);
    if(!context){
        throw new Error("useQuiz must be used within QuizProvider")
    } 
    return context;
}