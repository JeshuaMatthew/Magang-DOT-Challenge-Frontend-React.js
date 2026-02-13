export interface QuizAnswerType{
    quizId : number,
    answer : string,
}

export interface UserType{
    email : string,
    name : string,
    questionAmount? : number,
    isOnQuiz : boolean,
    time? : number,
    QuizAnswers? : QuizAnswerType[],
}