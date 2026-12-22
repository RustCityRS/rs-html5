// 858 bootstrap.biw (module 445)
const CreateNameValidateReplyEntries = {
    NONE: -2,
    INPROGRESS: -3,
    OK: 2,
    SERVERERROR: 3,
    member6721: 4,
    NAMEINUSE: 5,
    NAMEINAPPROPRIATE: 6,
    NAMEBANNED: 7,
    NAMERESERVED: 8
};
export const CreateNameValidateReply = CreateNameValidateReplyEntries as typeof CreateNameValidateReplyEntries & { member6023: typeof b };
const c = new Array(20);
for (let d in CreateNameValidateReply) {
    c[CreateNameValidateReply[d]] = CreateNameValidateReply[d];
}
const b = function (e) {
    if (c[e] === undefined) {
        return false;
    }
    return true;
};
CreateNameValidateReply.member6023 = b;
