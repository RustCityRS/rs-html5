// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.jk._xgi
    EOF: -1,
    // 858 obf: bootstrap.jk._ewy
    NONE: -2,
    // 858 obf: bootstrap.jk._ewz
    INPROGRESS: -3,
    // 858 obf: bootstrap.jk._xgj
    IOERROR: -4,
    // 858 obf: bootstrap.jk._luc
    TIMEOUT$1: -5,
    // 858 obf: bootstrap.jk._exa
    OK: 2,
    // 858 obf: bootstrap.jk._exb
    SERVERERROR: 3,
    // 858 obf: bootstrap.jk._xgk
    SERVERFULL: 7,
    // 858 obf: bootstrap.jk._kjy
    IPBLOCKED1: 9,
    // 858 obf: bootstrap.jk._xgm
    OUTOFDATE: 37
};
// 858 mapped synthetic binding
const entries: Record<string, number> = records;
// 858 mapped synthetic binding
const byId = new Array<number | undefined>(40);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 858 obf: bootstrap.jk.b
const method_3653 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 858 obf: bootstrap.jk.a
// 858 obf: bootstrap.jk
export const CreateConnectReply = records as typeof records & { method_1435: typeof method_3653 };
// 858 obf: bootstrap.jk._exg
CreateConnectReply.method_1435 = method_3653;
