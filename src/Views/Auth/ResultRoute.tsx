import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useQuiz } from "./QuizProvider";
import { CheckQuizTimeAns } from "../../Services/UserServices";

const ResultRoute = ({children} : {children : ReactNode}) => {

    const {isOnQuiz} = useQuiz();
    const isQuizDone = CheckQuizTimeAns();
    console.log({isOnQuiz, isQuizDone})
    return isOnQuiz ? (isQuizDone ? children : <Navigate to={"/quiz"}/>) : <Navigate to={"/"}/>;
}

export default ResultRoute