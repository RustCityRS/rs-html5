// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.bxv._fao
    field_288: -2,
    // 831 obf: bootstrap.bxv._fap
    field_3561: -3,
    // 831 obf: bootstrap.bxv._fas
    field_2516: 2,
    // 831 obf: bootstrap.bxv._fat
    field_3562: 3,
    // 831 obf: bootstrap.bxv._qmn
    field_3587: 4
};
// 831 mapped synthetic binding
const entries: Record<string, number> = records;
// 831 mapped synthetic binding
const byId = new Array<number | undefined>(10);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 831 obf: bootstrap.bxv.c
const method_4834 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 831 obf: bootstrap.bxv.b
// 831 obf: bootstrap.bxv
export const CreateSuggestNameStatus = records as typeof records & { method_3123: typeof method_4834 };
// 831 obf: bootstrap.bxv._fax
CreateSuggestNameStatus.method_3123 = method_4834;
