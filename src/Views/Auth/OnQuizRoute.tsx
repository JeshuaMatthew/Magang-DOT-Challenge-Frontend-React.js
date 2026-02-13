import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useQuiz } from "./QuizProvider";
import { CheckQuizTimeAns } from "../../Services/UserServices";

const OnQuizRoute = ({children} : {children : ReactNode}) => {

    const {isOnQuiz} = useQuiz();
    const isQuizDone = CheckQuizTimeAns();
    console.log({isOnQuiz, isQuizDone})
    return isOnQuiz ? (isQuizDone ? <Navigate to={"/result"}/> : children) : <Navigate to={"/"}/>;
}

export default OnQuizRoute