import { useEffect, useState } from "react";
import MultipleQuestionForm from "../Components/MultipleQuestionForm";
import TrueFalseQuestionForm from "../Components/TrueFalseQuestionForm";
import { GetSavedQuiz } from "../../Services/QuizServices";
import { ClearQuizData, getCurrentTime, GetUserData, updateUserTimeBySeconds } from "../../Services/UserServices";
import type { QuestionType } from "../../Types/QuizType";
import { decode } from "html-entities";
import texture from "../../assets/concrete-wall-texture.webp";

function ShuffleQuestion(questionArr: string[]) {
    const newArr = [...questionArr];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
}

const MainWrapper = ({ children }: { children: React.ReactNode }) => (
        <main
            style={{
                backgroundImage: `url(${texture}), linear-gradient(0deg, #140000 0.000%, #23071a 25.000%, #321a3a 50.000%, #402b4c 75.000%, #4d394e 100.000%)`
            }}
            className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-blend-overlay bg-cover bg-center font-sans"
        >
            <div className="bg-white/10 backdrop-blur-sm border border-white/60 p-8 md:p-12 rounded-sm shadow-[0_8px_32px_0_rgba(31,38,135,0.10)] max-w-2xl w-full flex flex-col items-center gap-8">
                {children}
            </div>
        </main>
    );


const formatTime = (ms: number) => {
    if (ms < 0) return "00:00";
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

const QuizPage = () => {
    const [currentQuestionId, setCurrentQuestionId] = useState<number | null>(null);
    const [currentQuestion, setCurrentQuestion] = useState<QuestionType>();
    const [multipleChoicesQuestion, setMultipleChoicesQuestion] = useState<string[]>();
    const [timer, setTimer] = useState(getCurrentTime());

    const handleNextQuestion = () => {
        const user = GetUserData();
        if (user && user.QuizAnswers) {
            setCurrentQuestionId(user.QuizAnswers.length);
        }
    };

    const handleQuit = () =>{
        if(confirm("Are you sure want to exit the quiz ?")){
            ClearQuizData();
            window.location.reload();
        }
    }

    useEffect(() => {
        if (currentQuestion && currentQuestion.type == "multiple") {
            setMultipleChoicesQuestion(
                ShuffleQuestion([...currentQuestion.incorrect_answers, currentQuestion.correct_answer])
            );
        }
    }, [currentQuestion])

    useEffect(() => {
        const user = GetUserData();
        if (user && user.QuizAnswers) {
            setCurrentQuestionId(user.QuizAnswers.length);
        } else {
            setCurrentQuestionId(0);
        }
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            updateUserTimeBySeconds();
            setTimer(getCurrentTime());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (timer <= 0) {
            window.location.reload();
        }
    }, [timer]);

    useEffect(() => {
        if (currentQuestionId !== null) {
            const quiz = GetSavedQuiz();
            if (quiz && quiz.results && quiz.results[currentQuestionId]) {
                setCurrentQuestion(quiz.results[currentQuestionId]);
            } else if (quiz && currentQuestionId >= quiz.results.length) {
                window.location.reload();
            }
        }
    }, [currentQuestionId]);


    if (currentQuestionId === null) {
        return <MainWrapper><div className="text-white/80 text-xl font-bold">Loading...</div></MainWrapper>;
    }

    if (currentQuestion?.type == "multiple" && !multipleChoicesQuestion) {
        return <MainWrapper><div className="text-white/80 text-xl font-bold">Cannot display question</div></MainWrapper>;
    }

    return (
        <MainWrapper>
           
            <div className="w-full flex justify-between items-center border-b border-white/20 pb-4 mb-2">
                <span className="text-white/60 text-sm tracking-wider uppercase font-bold">Question {currentQuestionId + 1}</span>
                <div 
                    style={{ 
                        color: timer < 60000 ? '#ff6b6b' : 'rgba(255, 255, 255, 0.9)', 
                        transition: 'color 0.3s'
                    }} 
                    className="text-lg md:text-xl font-mono font-bold"
                >
                    Time remaining: {formatTime(timer)}
                </div>
            </div>

            {currentQuestion ? (
                <div className="flex flex-col gap-6 w-full">
                    <div className="flex justify-center gap-3">
                        <span className="px-3 py-1 rounded-full bg-white/10 text-white/70 text-xs uppercase tracking-widest border border-white/20">
                            {currentQuestion.difficulty}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/10 text-white/70 text-xs uppercase tracking-widest border border-white/20">
                            {currentQuestion.type}
                        </span>
                    </div>

                    {/* Question Text */}
                    <h2 className="font-zalando text-2xl md:text-3xl font-bold text-white/90 tracking-tight my-4">
                        {decode(currentQuestion.question)}
                    </h2>

                    {/* Forms */}
                    <div className="w-full">
                        {
                            currentQuestion.type === "boolean" ? (
                                <TrueFalseQuestionForm
                                    quizId={currentQuestionId}
                                    onNext={handleNextQuestion}
                                />
                            ) : (
                                <MultipleQuestionForm
                                    quizId={currentQuestionId}
                                    formattedChoices={multipleChoicesQuestion}
                                    onNext={handleNextQuestion}
                                />
                            )
                        }
                    </div>
                </div>
            ) : (
                <div className="text-white/80 text-xl">Loading soal...</div>
            )}

             <div className="w-full flex justify-end -mb-4">
                <button 
                    onClick={handleQuit}
                    className="px-5 py-2 rounded-sm bg-red-500/5 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 text-red-100 hover:text-white text-xs hover-cursor uppercase tracking-widest backdrop-blur-md transition-all duration-200 shadow-sm"
                >
                    Exit Quiz
                </button>
            </div>
        </MainWrapper>
    );
}

export default QuizPage;