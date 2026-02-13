import { GetLocalQuiz } from "../Repositories/QuizRepositories";
import type { QuizType } from "../Types/QuizType";

export function GetSavedQuiz() : QuizType | undefined{
    return GetLocalQuiz();
}
