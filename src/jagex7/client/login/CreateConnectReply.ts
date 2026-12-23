// 858 bootstrap.jk (module 488)
export const CreateConnectReply = {
    EOF: -1,
    NONE: -2,
    INPROGRESS: -3,
    IOERROR: -4,
    TIMEOUT$1: -5,
    OK: 2,
    SERVERERROR: 3,
    SERVERFULL: 7,
    IPBLOCKED1: 9,
    OUTOFDATE: 37,

    isValid(reply: number): boolean {
        return Object.values(CreateConnectReply).some((value) => value === reply);
    }
} as const;
