import { decode } from 'html-entities'
import type { QuizResultType } from '../../types/QuizResultType'

const QuizResultList = ({quizResults} : {quizResults : QuizResultType[]}) => {
  return (
    <ul className="flex flex-col gap-4 w-full">
       {
        quizResults.map((quizResult, i) => {
            const cardStyle = quizResult.isCorrect 
                ? "border-green-400/50 bg-green-900/10 shadow-[0_0_15px_rgba(74,222,128,0.05)]" 
                : "border-red-400/50 bg-red-900/10 shadow-[0_0_15px_rgba(248,113,113,0.05)]";

            const statusText = quizResult.isCorrect ? "text-green-400" : "text-red-400";

            return (
                <li 
                    key={"answers-" + i } 
                    className={`rounded-sm border p-5 text-left transition-all duration-200 hover:bg-white/5 ${cardStyle}`}
                >
                    <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-start gap-4">
                            <h1 className="text-white/90 font-semibold text-lg leading-snug">
                                {decode(quizResult.question)}
                            </h1>
                            <span className={`text-xs font-bold uppercase tracking-widest border px-2 py-1 rounded-sm ${statusText} border-current opacity-80`}>
                                {quizResult.difficulty}
                            </span>
                        </div>

                        <ul className="flex flex-col gap-2 mt-2">
                            {
                                quizResult.quizOptions.map((option, j) => {
                                    let optionClass = "text-white/50 border-transparent";
                                    
                                    if (option.isOptionCorrect) {
                                        optionClass = "text-green-300 font-medium bg-green-400/10 border-green-400/20";
                                    } else if (option.isPicked) {
                                        optionClass = "text-red-300 font-medium bg-red-400/10 border-red-400/20 line-through decoration-red-400/50";
                                    } else {
                                        optionClass = "bg-black/20 text-white/40 border-white/5";
                                    }

                                    return (
                                        <li 
                                            key={"option-" + j} 
                                            className={`
                                                px-3 py-2 rounded-sm text-sm border flex items-center justify-between
                                                ${optionClass}
                                                ${option.isPicked ? "font-bold ring-1 ring-white/20" : ""}
                                            `}
                                        >
                                            <span>{decode(option.option)}</span>
                                            
                                            {option.isOptionCorrect && <span className="text-xs ml-2">✓ Correct</span>}
                                            {option.isPicked && !option.isOptionCorrect && <span className="text-xs ml-2">✗ Your Answer</span>}
                                            {option.isPicked && option.isOptionCorrect && <span className="text-xs ml-2"> (Your Answer)</span>}
                                        </li>
                                    )
                                })
                            }
                        </ul>
                    </div>
                </li>
            )
        })
       } 
    </ul>
  )
}

export default QuizResultList