// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.bpg._jck
    DEBUGNAME: { serialID: 1 },
    // 858 obf: bootstrap.bpg._jcl
    DOMAIN: { serialID: 2 },
    // 858 obf: bootstrap.bpg._jcn
    TYPE: { serialID: 3 },
    // 858 obf: bootstrap.bpg._jcp
    LIFETIME: { serialID: 4 },
    // 858 obf: bootstrap.bpg._jcq
    TRANSMITLEVEL: { serialID: 5 },
    // 858 obf: bootstrap.bpg._jcs
    DOMAINDEFAULT: { serialID: 7 },
    // 858 obf: bootstrap.bpg._jct
    CLIENTCODE: { serialID: 110 }
};
// 858 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 858 obf: bootstrap.bpg.a
// 858 obf: bootstrap.bpg
export const VarTypeEncodingKey = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 858 obf: bootstrap.bpg.b
const method_3117 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 858 obf: bootstrap.bpg.getByID
VarTypeEncodingKey.getByID = method_3117;
