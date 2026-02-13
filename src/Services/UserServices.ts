import { ClearQuiz, FetchNumofQuiz, StoreQuizToLocal } from "../Repositories/QuizRepositories";
import { DeleteUserCreds, GetUserCreds, StoreUserCreds } from "../Repositories/UserRepositories";
import type { LoginType } from "../Types/LoginType";
import type { QuizOptionType, QuizResultType, QuizScoreType } from "../types/QuizResultType";
import type { QuizAnswerType, UserType } from "../Types/UserType";
import { GetSavedQuiz } from "./QuizServices";

export function DeleteUserData(){
    DeleteUserCreds();
}

function CheckCredsValid({email, password} : LoginType): boolean{
    return email === "budi@gmail.com" && password === "12345";
}

export function SaveUserData(loginDat : LoginType): boolean{
    if(CheckCredsValid(loginDat)){
        StoreUserCreds({name : "Budi", email : loginDat.email, isOnQuiz : false});
        return true;
    }

    return false;
}

export async function InitializeQuiz(questionAmount : number, time : number){
    try {
        const quiz = await FetchNumofQuiz(questionAmount);
        let userDat = GetUserData();
        
        if(!userDat) return;

        userDat.time = time;
        userDat.questionAmount = questionAmount;
        userDat.isOnQuiz = true;
        userDat.QuizAnswers = [];

        if(typeof quiz !== "string"){
            StoreQuizToLocal(quiz);
            StoreUserCreds(userDat);
        } else {
            alert(quiz);
        }
    } catch (error) {
        console.error(error);
    }
}


export function getCurrentTime() : number{
    let userDat = GetUserData();
    if(!userDat){
        return 0;
    }
    if(!userDat.time){
        return 0;
    }
    return userDat.time;
}

export function updateUserTimeBySeconds(){
    let userDat = GetUserData();
    if(!userDat){
        return;
    }
    if(!userDat.time){
        return;
    }

    userDat.time -= 1000;
    StoreUserCreds(userDat);
}

export function UpdateUserQuizAnswers({quizId, answer} : QuizAnswerType) : void{
    let userDat = GetUserCreds();
    if(userDat){
        if(userDat.QuizAnswers){
            userDat.QuizAnswers = [...userDat.QuizAnswers, {quizId, answer}];
        }else{
            userDat.QuizAnswers = [{quizId, answer}];
        }
        StoreUserCreds(userDat);
    }
}

export function GetUserQuizState() : boolean{
    let userDat = GetUserData()
    if(userDat){
        return userDat.isOnQuiz;
    }

    return false;
}

export function CheckQuizTimeAns(){
    let userDat = GetUserData();
    
    if(!userDat)return false;
    
    if(typeof userDat.time === "undefined" )return false;

    if(!userDat.QuizAnswers)return false;

    if(!userDat.questionAmount)return false;

    let isTimesOut = userDat.time <= 0;
    let isAllQuestionAns = userDat.questionAmount <= userDat.QuizAnswers.length;

    return isTimesOut || isAllQuestionAns;
}

export function GetUserData(): UserType | undefined{
    return GetUserCreds();
}

export function GetQuizResult() : QuizResultType[] | undefined{
    const userDat = GetUserData();
    const quizDat = GetSavedQuiz();
    let res : QuizResultType[] = [];

    if(!userDat)return;
    if(!quizDat)return;
    if(!userDat.QuizAnswers)return;

    const userQuestionAns = userDat.QuizAnswers;
    for(let i = 0; i < quizDat.results.length; i++){
        let answer = "";
        if(i < userQuestionAns.length){
            answer = userQuestionAns[i].answer;
        }
        const { type, difficulty,question, correct_answer, incorrect_answers  } = quizDat.results[i];
        if(answer === correct_answer){
            res = [...res, {isCorrect: true, quizOptions : formatQuizResultOption(answer, correct_answer, incorrect_answers), questionType : type, question : question, difficulty : difficulty}]
        }else if (answer === ""){
            res = [...res, {isCorrect: undefined, quizOptions : formatQuizResultOption(answer, correct_answer, incorrect_answers), questionType : type, question : question, difficulty : difficulty}]
        }else{
            res = [...res, {isCorrect: false, quizOptions : formatQuizResultOption(answer, correct_answer, incorrect_answers), questionType : type, question : question, difficulty : difficulty}]
        }
    }


    return res;
    
}

export function getTotalPoint(quizResult : QuizResultType[]): QuizScoreType{
    let countCorrect = 0;
    let countFalse = 0;
    let countUnanswered = 0;

    for(let i = 0; i < quizResult.length; i++){
        if(quizResult[i].isCorrect === true){
            countCorrect += 1;
        }else if(quizResult[i].isCorrect === false){
            countFalse += 1;
        }else{
            countUnanswered += 1;
        }
    }


    return {totalCorrect : countCorrect, totalMistake: countFalse, totalUnanswered : countUnanswered};
}

function formatQuizResultOption(answer : string, correct_answer : string, incorrect_answers : string[]) : QuizOptionType[]{
    const isPicked = answer == correct_answer;
    const CorrectAns = {option : correct_answer, isOptionCorrect: true, isPicked : isPicked};
    let IncorrectAns : QuizOptionType[] = [];
    for(let i = 0; i < incorrect_answers.length; i++){
        const isPicked = answer == incorrect_answers[i];
        IncorrectAns = [...IncorrectAns, {option : incorrect_answers[i], isOptionCorrect: false, isPicked : isPicked}];
    }


    return [...IncorrectAns, CorrectAns]
}

export function ClearQuizData(){
    let userDat = GetUserData();
    if(!userDat)return;
    
    userDat.QuizAnswers = [];
    userDat.questionAmount = 0;
    userDat.time = 0;
    userDat.isOnQuiz = false;

    StoreUserCreds(userDat);

    ClearQuiz();
}