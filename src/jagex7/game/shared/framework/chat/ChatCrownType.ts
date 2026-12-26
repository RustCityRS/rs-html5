// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.cav._ews
    field_326: {
        serialID: 0,
        field_3068: -1,
        field_3069: false,
        field_3070: true
    },
    // 855 obf: bootstrap.cav._iyy
    field_3071: {
        serialID: 1,
        field_3068: 0,
        field_3069: true,
        field_3070: true
    },
    // 855 obf: bootstrap.cav._iza
    field_3072: {
        serialID: 2,
        field_3068: 1,
        field_3069: true,
        field_3070: false
    },
    // 855 obf: bootstrap.cav._izb
    field_3073: {
        serialID: 3,
        field_3068: 8,
        field_3069: true,
        field_3070: true
    },
    // 855 obf: bootstrap.cav._izd
    field_3074: {
        serialID: 4,
        field_3068: 9,
        field_3069: false,
        field_3070: true
    },
    // 855 obf: bootstrap.cav._ize
    field_3075: {
        serialID: 5,
        field_3068: 10,
        field_3069: true,
        field_3070: true
    },
    // 855 obf: bootstrap.cav._izg
    field_3076: {
        serialID: 6,
        field_3068: 11,
        field_3069: false,
        field_3070: true
    },
    // 855 obf: bootstrap.cav._izi
    field_3077: {
        serialID: 7,
        field_3068: 12,
        field_3069: false,
        field_3070: true
    },
    // 855 obf: bootstrap.cav._izk
    field_3078: {
        serialID: 8,
        field_3068: 13,
        field_3069: false,
        field_3070: true
    }
};
// 855 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 855 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 855 obf: bootstrap.cav.a
// 855 obf: bootstrap.cav
export const ChatCrownType = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 855 obf: bootstrap.cav.b
const method_4782 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 855 obf: bootstrap.cav.getByID
ChatCrownType.getByID = method_4782;
