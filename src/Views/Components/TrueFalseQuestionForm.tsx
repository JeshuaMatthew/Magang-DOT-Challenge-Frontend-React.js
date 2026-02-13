import { useState } from "react"
import { UpdateUserQuizAnswers } from "../../Services/UserServices";

const TrueFalseQuestionForm = ({ quizId, onNext }: { quizId: number, onNext: () => void }) => {
    
    const [answer, setAnswer] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        UpdateUserQuizAnswers({ quizId, answer });
        onNext();
        setAnswer("");
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
            <div className="flex gap-4 w-full justify-center">
                <label 
                    className={`
                        flex-1 p-4 rounded-sm border text-center cursor-pointer transition-all duration-200 font-bold text-lg
                        ${answer === "True"
                            ? "bg-sky-200/20 border-sky-300/60 text-white shadow-[0_0_15px_rgba(125,211,252,0.2)]" 
                            : "bg-black/20 border-white/10 hover:bg-white/5 hover:border-white/30 text-white/60"
                        }
                    `}
                >
                    <input 
                        type="radio" 
                        name="ans" 
                        value={"True"} 
                        onChange={(e) => { setAnswer(e.target.value) }} 
                        required 
                        className="hidden"
                    />
                    TRUE
                </label>

                {/* False Option */}
                <label 
                    className={`
                        flex-1 p-4 rounded-sm border text-center cursor-pointer transition-all duration-200 font-bold text-lg
                        ${answer === "False"
                            ? "bg-sky-200/20 border-sky-300/60 text-white shadow-[0_0_15px_rgba(125,211,252,0.2)]" 
                            : "bg-black/20 border-white/10 hover:bg-white/5 hover:border-white/30 text-white/60"
                        }
                    `}
                >
                    <input 
                        type="radio" 
                        name="ans" 
                        value={"False"} 
                        onChange={(e) => { setAnswer(e.target.value) }} 
                        className="hidden" 
                    />
                    FALSE
                </label>
            </div>

            <input 
                type="submit" 
                value={"Submit Answer"} 
                className="mt-4 px-10 py-3 rounded-sm bg-sky-200/20 hover:bg-sky-300/30 border border-blue-200/40 backdrop-blur-md text-white/90 font-semibold text-lg transition-colors duration-100 shadow-sm cursor-pointer"
            />
        </form>
    )
}

export default TrueFalseQuestionForm