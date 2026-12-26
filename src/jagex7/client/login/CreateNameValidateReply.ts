// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.biw._ewy
    NONE: -2,
    // 858 obf: bootstrap.biw._ewz
    INPROGRESS: -3,
    // 858 obf: bootstrap.biw._exa
    OK: 2,
    // 858 obf: bootstrap.biw._exb
    SERVERERROR: 3,
    // 858 obf: bootstrap.biw._dzs
    _INVALID_NAME: 4,
    // 858 obf: bootstrap.biw._mmu
    NAMEINUSE: 5,
    // 858 obf: bootstrap.biw._mmv
    NAMEINAPPROPRIATE: 6,
    // 858 obf: bootstrap.biw._mmw
    NAMEBANNED: 7,
    // 858 obf: bootstrap.biw._mmy
    NAMERESERVED: 8
};
// 858 mapped synthetic binding
const entries: Record<string, number> = records;
// 858 mapped synthetic binding
const byId = new Array<number | undefined>(20);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 858 obf: bootstrap.biw.b
const method_3506 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 858 obf: bootstrap.biw.a
// 858 obf: bootstrap.biw
export const CreateNameValidateReply = records as typeof records & { method_1435: typeof method_3506 };
// 858 obf: bootstrap.biw._exg
CreateNameValidateReply.method_1435 = method_3506;
