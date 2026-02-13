import type { UserType } from "../Types/UserType";

const LOCALSTORAGE_USER_KEY = "user"

export function StoreUserCreds(user : UserType) : void{
    localStorage.setItem(LOCALSTORAGE_USER_KEY, JSON.stringify(user));
}

export function GetUserCreds() : UserType | undefined{
    const userStr = localStorage.getItem(LOCALSTORAGE_USER_KEY) as string | null;

    if(userStr == null){
        return undefined;
    }

    return JSON.parse(userStr);
}

export function DeleteUserCreds() : void{
    localStorage.removeItem(LOCALSTORAGE_USER_KEY)
}