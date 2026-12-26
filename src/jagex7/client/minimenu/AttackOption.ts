// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.bpv._rw
    field_1849: { id: 0 },
    // 858 obf: bootstrap.bpv._ry
    field_1850: { id: 1 },
    // 858 obf: bootstrap.bpv._rz
    field_1851: { id: 2 }
};
// 858 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 858 mapped synthetic binding
const byId = new Array<Entry | undefined>(2);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.id] = entry;
}

// 858 obf: bootstrap.bpv.c
// 858 obf: bootstrap.bpv
export const AttackOption = records as typeof records & {
    byId: (Entry | undefined)[];
};
// 858 obf: bootstrap.bpv._sb
AttackOption.byId = byId;
