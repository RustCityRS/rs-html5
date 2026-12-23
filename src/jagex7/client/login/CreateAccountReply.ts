// 858 bootstrap.wn (module 465)
export const CreateAccountReply = {
    NONE: -2,
    INPROGRESS: -3,
    OK: 2,
    SERVERERROR: 3,
    UNDER_13: 4,
    DISPLAYNAMEINVALID1: 5,
    PASSWORDTOOEASY1: 6,
    DISPLAYNAMEINVALID2: 7,
    DISPLAYNAMEINVALID3: 8,
    IPBLOCKED1: 9,
    INVALIDAGE: 10,
    EMAILINUSE: 20,
    INVALIDEMAIL: 21,
    INVALIDPASSWORD1: 30,
    INVALIDPASSCHAR: 31,
    PASSWORDTOOEASY2: 32,
    PASSWORDTOOEASY3: 33,
    INVALIDPASSWORD2: 34,
    IPBLOCKED2: 38,

    isValid(reply: number): boolean {
        return Object.values(CreateAccountReply).some((value) => value === reply);
    }
} as const;
