// 858 bootstrap.gp (module 463)
const CreateSuggestNameStatusEntries = {
    NONE: -2,
    INPROGRESS: -3,
    OK: 2,
    SERVERERROR: 3,
    member7543: 4
};
export const CreateSuggestNameStatus = CreateSuggestNameStatusEntries as typeof CreateSuggestNameStatusEntries & { member6023: typeof b };
const c = new Array(10);
for (let d in CreateSuggestNameStatus) {
    c[CreateSuggestNameStatus[d]] = CreateSuggestNameStatus[d];
}
const b = function (e) {
    if (c[e] === undefined) {
        return false;
    }
    return true;
};
CreateSuggestNameStatus.member6023 = b;
