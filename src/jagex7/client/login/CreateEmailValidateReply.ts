// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.dg._fao
    field_288: -2,
    // 831 obf: bootstrap.dg._fap
    field_3561: -3,
    // 831 obf: bootstrap.dg._fas
    field_2516: 2,
    // 831 obf: bootstrap.dg._fat
    field_3562: 3,
    // 831 obf: bootstrap.dg._fau
    field_3563: 21,
    // 831 obf: bootstrap.dg._fav
    field_3564: 20
};
// 831 mapped synthetic binding
const entries: Record<string, number> = records;
// 831 mapped synthetic binding
const byId = new Array<number | undefined>(10);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 831 obf: bootstrap.dg.c
const method_4830 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 831 obf: bootstrap.dg.b
// 831 obf: bootstrap.dg
export const CreateEmailValidateReply = records as typeof records & { method_3123: typeof method_4830 };
// 831 obf: bootstrap.dg._fax
CreateEmailValidateReply.method_3123 = method_4830;
