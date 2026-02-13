import { useState } from "react";
import { useQuiz } from "../Auth/QuizProvider";

const StartForm = () => {
    const {StartQuiz} = useQuiz();
    const handleSubmit = (event : React.FormEvent) =>{
        event.preventDefault();
        StartQuiz(questionAmount, time);
    }
    const [time, setTime] = useState(1);
    const [questionAmount, setQuestionAmount] = useState(1);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full text-left">
        
        <div className="flex flex-col gap-2">
            <label htmlFor="questionAmount" className="text-white/70 font-medium tracking-wide ml-1">
                Number of Question
            </label>
            <input 
                required 
                name="questionAmount" 
                type="number" 
                max={50} 
                min={1} 
                value={questionAmount} 
                onChange={(input) => setQuestionAmount(parseInt(input.target.value ?? "1"))} 
                className="w-full bg-black/20 border border-white/20 text-white placeholder-white/40 text-lg rounded-sm px-4 py-3 focus:outline-none focus:border-sky-300/50 focus:bg-black/30 transition-all"
            />
        </div>

        <div className="flex flex-col gap-2">
            <label htmlFor="TimeInSeconds" className="text-white/70 font-medium tracking-wide ml-1">
                Time Limit
            </label>
            <select 
                required 
                name="TimeInSeconds" 
                value={time} 
                onChange={(input) => setTime(parseInt(input.target.value))}
                className="w-full bg-black/20 border border-white/20 text-white text-lg rounded-sm px-4 py-3 focus:outline-none focus:border-sky-300/50 focus:bg-black/30 transition-all cursor-pointer appearance-none"
            >
                <option className="text-gray-900" value={1}>1 Minute</option>
                <option className="text-gray-900" value={3}>3 Minutes</option>
                <option className="text-gray-900" value={5}>5 Minutes</option>
                <option className="text-gray-900" value={10}>10 Minutes</option>
                <option className="text-gray-900" value={20}>20 Minutes</option>
                <option className="text-gray-900" value={30}>30 Minutes</option>
                <option className="text-gray-900" value={60}>1 Hour</option>
                <option className="text-gray-900" value={120}>2 Hours</option>
            </select>
        </div>

        <input 
            type="submit" 
            value={"Start Quiz"} 
            className="mt-4 w-full px-10 py-3 rounded-sm bg-sky-200/20 hover:bg-sky-300/30 border border-blue-200/40 backdrop-blur-md text-white/90 font-bold text-lg transition-colors duration-200 shadow-sm cursor-pointer tracking-wider hover:shadow-sky-500/20"
        />
        
    </form>
  )
}

export default StartForm