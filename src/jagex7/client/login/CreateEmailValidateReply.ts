// 858 bootstrap.sc (module 410)
const CreateEmailValidateReplyEntries = {
    NONE: -2,
    INPROGRESS: -3,
    OK: 2,
    SERVERERROR: 3,
    INVALIDEMAIL: 21,
    EMAILINUSE: 20
};
export const CreateEmailValidateReply = CreateEmailValidateReplyEntries as typeof CreateEmailValidateReplyEntries & {
    member6023: typeof b;
};
const c = new Array(10);
for (let d in CreateEmailValidateReply) {
    c[CreateEmailValidateReply[d]] = CreateEmailValidateReply[d];
}
const b = function (e) {
    if (c[e] === undefined) {
        return false;
    }
    return true;
};
CreateEmailValidateReply.member6023 = b;
