// 858 bootstrap.biw (module 445)
export const CreateNameValidateReply = {
    NONE: -2,
    INPROGRESS: -3,
    OK: 2,
    SERVERERROR: 3,
    member6721: 4,
    NAMEINUSE: 5,
    NAMEINAPPROPRIATE: 6,
    NAMEBANNED: 7,
    NAMERESERVED: 8,

    isValid(reply: number): boolean {
        return Object.values(CreateNameValidateReply).some((value) => value === reply);
    }
} as const;
