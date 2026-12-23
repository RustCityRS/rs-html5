// 858 bootstrap.gp (module 463)
export const CreateSuggestNameStatus = {
    NONE: -2,
    INPROGRESS: -3,
    OK: 2,
    SERVERERROR: 3,
    member7543: 4,

    isValid(reply: number): boolean {
        return Object.values(CreateSuggestNameStatus).some((value) => value === reply);
    }
} as const;
