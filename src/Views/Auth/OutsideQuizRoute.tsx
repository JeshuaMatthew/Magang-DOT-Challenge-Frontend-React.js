import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useQuiz } from "./QuizProvider";
import { CheckQuizTimeAns } from "../../Services/UserServices";

const OutsideQuizRoute = ({children} : {children : ReactNode}) => {

    const {isOnQuiz} = useQuiz();
    const isQuizDone = CheckQuizTimeAns();
    return isOnQuiz ? (isQuizDone ? <Navigate to={"/result"}/> : <Navigate to={"/quiz"}/>) : children;
}

export default OutsideQuizRoute