// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.wn._ewy
    NONE: -2,
    // 858 obf: bootstrap.wn._ewz
    INPROGRESS: -3,
    // 858 obf: bootstrap.wn._exa
    OK: 2,
    // 858 obf: bootstrap.wn._exb
    SERVERERROR: 3,
    // 858 obf: bootstrap.wn._kjq
    UNDER_13: 4,
    // 858 obf: bootstrap.wn._kjs
    DISPLAYNAMEINVALID1: 5,
    // 858 obf: bootstrap.wn._kju
    PASSWORDTOOEASY1: 6,
    // 858 obf: bootstrap.wn._kjv
    DISPLAYNAMEINVALID2: 7,
    // 858 obf: bootstrap.wn._kjw
    DISPLAYNAMEINVALID3: 8,
    // 858 obf: bootstrap.wn._kjy
    IPBLOCKED1: 9,
    // 858 obf: bootstrap.wn._kka
    INVALIDAGE: 10,
    // 858 obf: bootstrap.wn._exe
    EMAILINUSE: 20,
    // 858 obf: bootstrap.wn._exc
    INVALIDEMAIL: 21,
    // 858 obf: bootstrap.wn._kkc
    INVALIDPASSWORD1: 30,
    // 858 obf: bootstrap.wn._kke
    INVALIDPASSCHAR: 31,
    // 858 obf: bootstrap.wn._kkg
    PASSWORDTOOEASY2: 32,
    // 858 obf: bootstrap.wn._kkh
    PASSWORDTOOEASY3: 33,
    // 858 obf: bootstrap.wn._kki
    INVALIDPASSWORD2: 34,
    // 858 obf: bootstrap.wn._kkj
    IPBLOCKED2: 38
};
// 858 mapped synthetic binding
const entries: Record<string, number> = records;
// 858 mapped synthetic binding
const byId = new Array<number | undefined>(40);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 858 obf: bootstrap.wn.b
const method_3646 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 858 obf: bootstrap.wn.a
// 858 obf: bootstrap.wn
export const CreateAccountReply = records as typeof records & { method_1435: typeof method_3646 };
// 858 obf: bootstrap.wn._exg
CreateAccountReply.method_1435 = method_3646;
