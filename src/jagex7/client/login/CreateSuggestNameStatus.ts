// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.gp._ewy
    NONE: -2,
    // 858 obf: bootstrap.gp._ewz
    INPROGRESS: -3,
    // 858 obf: bootstrap.gp._exa
    OK: 2,
    // 858 obf: bootstrap.gp._exb
    SERVERERROR: 3,
    // 858 obf: bootstrap.gp._qna
    field_1669: 4
};
// 858 mapped synthetic binding
const entries: Record<string, number> = records;
// 858 mapped synthetic binding
const byId = new Array<number | undefined>(10);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 858 obf: bootstrap.gp.b
const method_3644 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 858 obf: bootstrap.gp.a
// 858 obf: bootstrap.gp
export const CreateSuggestNameStatus = records as typeof records & { method_1435: typeof method_3644 };
// 858 obf: bootstrap.gp._exg
CreateSuggestNameStatus.method_1435 = method_3644;
