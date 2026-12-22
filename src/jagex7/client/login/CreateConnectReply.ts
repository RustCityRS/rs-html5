// 858 bootstrap.jk (module 488)
const CreateConnectReplyEntries = {
    EOF: -1,
    NONE: -2,
    INPROGRESS: -3,
    IOERROR: -4,
    TIMEOUT$1: -5,
    OK: 2,
    SERVERERROR: 3,
    SERVERFULL: 7,
    IPBLOCKED1: 9,
    OUTOFDATE: 37
};
export const CreateConnectReply = CreateConnectReplyEntries as typeof CreateConnectReplyEntries & { member6023: typeof b };
const c = new Array(40);
for (let d in CreateConnectReply) {
    c[CreateConnectReply[d]] = CreateConnectReply[d];
}
const b = function (e) {
    if (c[e] === undefined) {
        return false;
    }
    return true;
};
CreateConnectReply.member6023 = b;
