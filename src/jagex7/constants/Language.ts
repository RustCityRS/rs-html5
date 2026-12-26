import { ModeWhere } from './ModeWhere';

// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.ww._wqx
    field_1124: {
        code: 'en',
        field_1116: false ? {} : 'en',
        field_598: ModeWhere.field_1122,
        id: 0,
        countryCode: 'GB'
    },
    // 855 obf: bootstrap.ww._wrb
    field_1125: {
        code: 'de',
        field_1116: false ? {} : 'de',
        field_598: ModeWhere.field_1122,
        id: 1,
        countryCode: 'DE'
    },
    // 855 obf: bootstrap.ww._wrd
    field_1126: {
        code: 'fr',
        field_1116: false ? {} : 'fr',
        field_598: ModeWhere.field_1122,
        id: 2,
        countryCode: 'FR'
    },
    // 855 obf: bootstrap.ww._wrf
    field_1127: {
        code: 'pt',
        field_1116: false ? {} : 'pt',
        field_598: ModeWhere.field_1122,
        id: 3,
        countryCode: 'BR'
    },
    // 855 obf: bootstrap.ww._wrh
    field_1128: {
        code: 'nl',
        field_1116: false ? {} : 'nl',
        field_598: ModeWhere.field_1117,
        id: 4,
        countryCode: 'NL'
    },
    // 855 obf: bootstrap.ww._wri
    field_1129: {
        code: 'es',
        field_1116: false ? {} : 'es',
        field_598: ModeWhere.field_1117,
        id: 5,
        countryCode: 'ES'
    },
    // 855 obf: bootstrap.ww._wrj
    field_1130: {
        code: 'es-mx',
        field_1116: false ? {} : 'es-mx',
        field_598: ModeWhere.field_1122,
        id: 6,
        countryCode: 'MX'
    }
};
// 855 mapped synthetic type
export type Language = (typeof records)[keyof typeof records];
// 855 mapped synthetic binding
const entries: Record<string, Language> = records;
// 855 obf: bootstrap.ww.a
// 855 obf: bootstrap.ww
export const Language = records as typeof records & {
    getByID(id: number): Language | null;
};

// 855 obf: bootstrap.ww.getByID
Language.getByID = (id: number): Language | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};
