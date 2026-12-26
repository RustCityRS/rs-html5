// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.sc._ewy
    NONE: -2,
    // 858 obf: bootstrap.sc._ewz
    INPROGRESS: -3,
    // 858 obf: bootstrap.sc._exa
    OK: 2,
    // 858 obf: bootstrap.sc._exb
    SERVERERROR: 3,
    // 858 obf: bootstrap.sc._exc
    INVALIDEMAIL: 21,
    // 858 obf: bootstrap.sc._exe
    EMAILINUSE: 20
};
// 858 mapped synthetic binding
const entries: Record<string, number> = records;
// 858 mapped synthetic binding
const byId = new Array<number | undefined>(10);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 858 obf: bootstrap.sc.b
const method_3479 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 858 obf: bootstrap.sc.a
// 858 obf: bootstrap.sc
export const CreateEmailValidateReply = records as typeof records & { method_1435: typeof method_3479 };
// 858 obf: bootstrap.sc._exg
CreateEmailValidateReply.method_1435 = method_3479;
