import axios, { AxiosError } from "axios";
import type { QuizType } from "../Types/QuizType";

const AxiosInstance = axios.create({
    baseURL : import.meta.env.VITE_API_URL
})

const LOCALSTORAGE_QUIZ_KEY = "quiz"

export async function FetchNumofQuiz(numQuiz : number) : Promise<QuizType | string>{

    try{
        const res = await AxiosInstance<QuizType>(`?amount=${numQuiz}`);
        console.log(res);
        return res.data;
    }catch(err){
        const error = err as AxiosError;
        console.log(err);
        return error.message;

    }
}

export function StoreQuizToLocal( quiz : QuizType) : void{
    localStorage.setItem(LOCALSTORAGE_QUIZ_KEY, JSON.stringify(quiz));
}

export function GetLocalQuiz() : QuizType | undefined {
    let quizStr = localStorage.getItem(LOCALSTORAGE_QUIZ_KEY);
    
    if(quizStr){
        return JSON.parse(quizStr);
    }
    return undefined;
}

export function ClearQuiz(): void{
    localStorage.removeItem(LOCALSTORAGE_QUIZ_KEY);
}