/*
Tipe response code, hanya menerima tipe number yang nilainya diantara 0 - 5
Code 0: Success Returned results successfully.
Code 1: No Results Could not return results. The API doesn't have enough questions for your query. (Ex. Asking for 50 Questions in a Category that only has 20.)
Code 2: Invalid Parameter Contains an invalid parameter. Arguements passed in aren't valid. (Ex. Amount = Five)
Code 3: Token Not Found Session Token does not exist.
Code 4: Token Empty Session Token has returned all possible questions for the specified query. Resetting the Token is necessary.
Code 5: Rate Limit Too many requests have occurred. Each IP can only access the API once every 5 seconds.
*/
export interface QuestionType {
    type : "multiple" | "boolean",
    difficulty : "easy" | "medium" | "hard",
    question : string,
    correct_answer : string,
    incorrect_answers : string[]
}

export interface QuizType {
    response_code: 0 | 1 | 2 | 3 | 4 | 5,
    results : QuestionType[],
}