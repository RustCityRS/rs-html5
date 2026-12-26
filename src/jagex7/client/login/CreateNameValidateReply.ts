// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.bi._euu
    field_1522: -2,
    // 783 obf: bootstrap.bi._euv
    field_3682: -3,
    // 783 obf: bootstrap.bi._eux
    field_1891: 2,
    // 783 obf: bootstrap.bi._euz
    field_3683: 3,
    // 783 obf: bootstrap.bi._lyb
    field_1902: 4,
    // 783 obf: bootstrap.bi._lyc
    field_3986: 5,
    // 783 obf: bootstrap.bi._lyd
    field_3987: 6,
    // 783 obf: bootstrap.bi._lyf
    field_3988: 7,
    // 783 obf: bootstrap.bi._lyh
    field_3989: 8
};
// 783 mapped synthetic binding
const entries: Record<string, number> = records;
// 783 mapped synthetic binding
const byId = new Array<number | undefined>(20);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 783 obf: bootstrap.bi.b
const method_5080 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 783 obf: bootstrap.bi.a
// 783 obf: bootstrap.bi
export const CreateNameValidateReply = records as typeof records & { method_3437: typeof method_5080 };
// 783 obf: bootstrap.bi._evc
CreateNameValidateReply.method_3437 = method_5080;
