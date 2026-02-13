export interface QuizOptionType{
    option : string,
    isOptionCorrect : boolean,
    isPicked : boolean,
}

export interface QuizResultType {
    quizOptions : QuizOptionType[],
    question : string,
    questionType : "multiple" | "boolean",
    isCorrect? : boolean,
    difficulty : "easy" | "medium" | "hard",
}

export interface QuizScoreType{
    totalCorrect : number;
    totalMistake : number;
    totalUnanswered : number;
}