
export interface QuizContextType{
    isOnQuiz : boolean,
    StartQuiz : (questionAmmount : number, timeBySeconds : number) => void,
    StopQuiz : () => void,
}