// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.bdn._fao
    field_288: -2,
    // 831 obf: bootstrap.bdn._fap
    field_3561: -3,
    // 831 obf: bootstrap.bdn._fas
    field_2516: 2,
    // 831 obf: bootstrap.bdn._fat
    field_3562: 3,
    // 831 obf: bootstrap.bdn._klr
    field_3575: 4,
    // 831 obf: bootstrap.bdn._klt
    field_3576: 5,
    // 831 obf: bootstrap.bdn._klu
    field_3577: 6,
    // 831 obf: bootstrap.bdn._klw
    field_3578: 7,
    // 831 obf: bootstrap.bdn._kly
    field_3579: 8,
    // 831 obf: bootstrap.bdn._klz
    field_3569: 9,
    // 831 obf: bootstrap.bdn._kmb
    field_3580: 10,
    // 831 obf: bootstrap.bdn._fav
    field_3564: 20,
    // 831 obf: bootstrap.bdn._fau
    field_3563: 21,
    // 831 obf: bootstrap.bdn._kmd
    field_3581: 30,
    // 831 obf: bootstrap.bdn._kmf
    field_3582: 31,
    // 831 obf: bootstrap.bdn._kmh
    field_3583: 32,
    // 831 obf: bootstrap.bdn._kmj
    field_3584: 33,
    // 831 obf: bootstrap.bdn._kmk
    field_3585: 34,
    // 831 obf: bootstrap.bdn._kmm
    field_3586: 38
};
// 831 mapped synthetic binding
const entries: Record<string, number> = records;
// 831 mapped synthetic binding
const byId = new Array<number | undefined>(40);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 831 obf: bootstrap.bdn.c
const method_4833 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 831 obf: bootstrap.bdn.b
// 831 obf: bootstrap.bdn
export const CreateAccountReply = records as typeof records & { method_3123: typeof method_4833 };
// 831 obf: bootstrap.bdn._fax
CreateAccountReply.method_3123 = method_4833;
