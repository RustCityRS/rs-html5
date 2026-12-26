// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.bov._xda
    field_3565: -1,
    // 831 obf: bootstrap.bov._fao
    field_288: -2,
    // 831 obf: bootstrap.bov._fap
    field_3561: -3,
    // 831 obf: bootstrap.bov._xdb
    field_3566: -4,
    // 831 obf: bootstrap.bov._lve
    field_3567: -5,
    // 831 obf: bootstrap.bov._fas
    field_2516: 2,
    // 831 obf: bootstrap.bov._fat
    field_3562: 3,
    // 831 obf: bootstrap.bov._xdc
    field_3568: 7,
    // 831 obf: bootstrap.bov._klz
    field_3569: 9,
    // 831 obf: bootstrap.bov._xde
    field_3570: 37
};
// 831 mapped synthetic binding
const entries: Record<string, number> = records;
// 831 mapped synthetic binding
const byId = new Array<number | undefined>(40);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 831 obf: bootstrap.bov.c
const method_4831 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 831 obf: bootstrap.bov.b
// 831 obf: bootstrap.bov
export const CreateConnectReply = records as typeof records & { method_3123: typeof method_4831 };
// 831 obf: bootstrap.bov._fax
CreateConnectReply.method_3123 = method_4831;
