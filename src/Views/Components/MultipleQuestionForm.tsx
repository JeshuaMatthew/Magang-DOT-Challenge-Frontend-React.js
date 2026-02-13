import { useEffect, useState } from "react"
import { UpdateUserQuizAnswers } from "../../Services/UserServices";
import { decode } from "html-entities";

const MultipleQuestionForm = ({ quizId, formattedChoices, onNext }: { quizId: number, formattedChoices: string[] | undefined, onNext: () => void }) => {
    const [answer, setAnswer] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        UpdateUserQuizAnswers({ quizId, answer });
        onNext();
    }

    useEffect(() => {
    console.log("Mounted");

    return () => {
        console.log("Unmounted");
    };
}, []);



    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
            <div className="flex flex-col gap-3 w-full text-left">
                {
                    formattedChoices ? (
                        formattedChoices.map((choice, i) => {
                            const isSelected = answer === choice;
                            return (
                                <div 
                                    key={i} 
                                    className={`
                                        relative group flex items-center gap-4 p-4 rounded-sm border cursor-pointer transition-all duration-200
                                        ${isSelected 
                                            ? "bg-sky-200/20 border-sky-300/60 shadow-[0_0_15px_rgba(125,211,252,0.2)]" 
                                            : "bg-black/20 border-white/10 hover:bg-white/5 hover:border-white/30"
                                        }
                                    `}


                                >
                                    <input
                                        type="radio"
                                        required
                                        id={`choice-${i}`}
                                        name="choice"
                                        value={choice}
                                        checked={isSelected}
                                        onChange={()=>setAnswer(choice)}
                                        className="accent-sky-300 w-5 h-5 cursor-pointer"
                                    />
                                    <label 
                                        htmlFor={`choice-${i}`} 
                                        className={`cursor-pointer text-lg font-medium w-full ${isSelected ? 'text-white' : 'text-white/70'}`}
                                    >
                                        {decode(choice)}
                                    </label>
                                </div>
                            )
                        })
                    ) :
                        <></>
                }
            </div>
            
            <button 
                type="submit"
                className="mt-4 px-10 py-3 w-full md:w-auto mx-auto rounded-sm bg-sky-200/20 hover:bg-sky-300/30 border border-blue-200/40 backdrop-blur-md text-white/90 font-semibold text-lg transition-colors duration-100 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Submit Answer
            </button>
        </form>
    )
}

export default MultipleQuestionForm;