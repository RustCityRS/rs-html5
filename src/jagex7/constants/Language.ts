import { ModeWhere } from './ModeWhere';

// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.dj._wrb
    field_1065: {
        code: 'en',
        field_1057: false ? {} : 'en',
        field_1066: ModeWhere.field_1063,
        id: 0,
        countryCode: 'GB'
    },
    // 854 obf: bootstrap.dj._wre
    field_1067: {
        code: 'de',
        field_1057: false ? {} : 'de',
        field_1066: ModeWhere.field_1063,
        id: 1,
        countryCode: 'DE'
    },
    // 854 obf: bootstrap.dj._wrf
    field_1068: {
        code: 'fr',
        field_1057: false ? {} : 'fr',
        field_1066: ModeWhere.field_1063,
        id: 2,
        countryCode: 'FR'
    },
    // 854 obf: bootstrap.dj._wrg
    field_1069: {
        code: 'pt',
        field_1057: false ? {} : 'pt',
        field_1066: ModeWhere.field_1063,
        id: 3,
        countryCode: 'BR'
    },
    // 854 obf: bootstrap.dj._wrh
    field_1070: {
        code: 'nl',
        field_1057: false ? {} : 'nl',
        field_1066: ModeWhere.field_1058,
        id: 4,
        countryCode: 'NL'
    },
    // 854 obf: bootstrap.dj._wrj
    field_1071: {
        code: 'es',
        field_1057: false ? {} : 'es',
        field_1066: ModeWhere.field_1058,
        id: 5,
        countryCode: 'ES'
    },
    // 854 obf: bootstrap.dj._wrl
    field_1072: {
        code: 'es-mx',
        field_1057: false ? {} : 'es-mx',
        field_1066: ModeWhere.field_1063,
        id: 6,
        countryCode: 'MX'
    }
};
// 854 mapped synthetic type
export type Language = (typeof records)[keyof typeof records];
// 854 mapped synthetic binding
const entries: Record<string, Language> = records;
// 854 obf: bootstrap.dj.a
// 854 obf: bootstrap.dj
export const Language = records as typeof records & {
    getByID(id: number): Language | null;
};

// 854 obf: bootstrap.dj.getByID
Language.getByID = (id: number): Language | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};
