// 858 bootstrap.wn (module 465)
const CreateAccountReplyEntries = {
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
    IPBLOCKED2: 38
};
export const CreateAccountReply = CreateAccountReplyEntries as typeof CreateAccountReplyEntries & { member6023: typeof b };
const c = new Array(40);
for (let d in CreateAccountReply) {
    c[CreateAccountReply[d]] = CreateAccountReply[d];
}
const b = function (e) {
    if (c[e] === undefined) {
        return false;
    }
    return true;
};
CreateAccountReply.member6023 = b;
