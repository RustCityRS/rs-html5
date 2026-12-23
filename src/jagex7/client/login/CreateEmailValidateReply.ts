// 858 bootstrap.sc (module 410)
export const CreateEmailValidateReply = {
    NONE: -2,
    INPROGRESS: -3,
    OK: 2,
    SERVERERROR: 3,
    INVALIDEMAIL: 21,
    EMAILINUSE: 20,

    isValid(reply: number): boolean {
        return Object.values(CreateEmailValidateReply).some((value) => value === reply);
    }
} as const;
