// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.vw._fao
    field_288: -2,
    // 831 obf: bootstrap.vw._fap
    field_3561: -3,
    // 831 obf: bootstrap.vw._fas
    field_2516: 2,
    // 831 obf: bootstrap.vw._fat
    field_3562: 3,
    // 831 obf: bootstrap.vw._eck
    field_2487: 4,
    // 831 obf: bootstrap.vw._moc
    field_3571: 5,
    // 831 obf: bootstrap.vw._moe
    field_3572: 6,
    // 831 obf: bootstrap.vw._mog
    field_3573: 7,
    // 831 obf: bootstrap.vw._moi
    field_3574: 8
};
// 831 mapped synthetic binding
const entries: Record<string, number> = records;
// 831 mapped synthetic binding
const byId = new Array<number | undefined>(20);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 831 obf: bootstrap.vw.c
const method_4832 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 831 obf: bootstrap.vw.b
// 831 obf: bootstrap.vw
export const CreateNameValidateReply = records as typeof records & { method_3123: typeof method_4832 };
// 831 obf: bootstrap.vw._fax
CreateNameValidateReply.method_3123 = method_4832;
