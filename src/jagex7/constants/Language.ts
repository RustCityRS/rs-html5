import { ModeWhere } from './ModeWhere';

// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.bzw._vnx
    field_1176: {
        code: 'en',
        field_1168: false ? {} : 'en',
        field_1177: ModeWhere.field_1174,
        id: 0,
        countryCode: 'GB'
    },
    // 789 obf: bootstrap.bzw._voa
    field_1178: {
        code: 'de',
        field_1168: false ? {} : 'de',
        field_1177: ModeWhere.field_1174,
        id: 1,
        countryCode: 'DE'
    },
    // 789 obf: bootstrap.bzw._voc
    field_1179: {
        code: 'fr',
        field_1168: false ? {} : 'fr',
        field_1177: ModeWhere.field_1174,
        id: 2,
        countryCode: 'FR'
    },
    // 789 obf: bootstrap.bzw._vod
    field_1180: {
        code: 'pt',
        field_1168: false ? {} : 'pt',
        field_1177: ModeWhere.field_1174,
        id: 3,
        countryCode: 'BR'
    },
    // 789 obf: bootstrap.bzw._voe
    field_1181: {
        code: 'nl',
        field_1168: false ? {} : 'nl',
        field_1177: ModeWhere.field_1169,
        id: 4,
        countryCode: 'NL'
    },
    // 789 obf: bootstrap.bzw._vof
    field_1182: {
        code: 'es',
        field_1168: false ? {} : 'es',
        field_1177: ModeWhere.field_1169,
        id: 5,
        countryCode: 'ES'
    },
    // 789 obf: bootstrap.bzw._vog
    field_1183: {
        code: 'es-mx',
        field_1168: false ? {} : 'es-mx',
        field_1177: ModeWhere.field_1174,
        id: 6,
        countryCode: 'MX'
    }
};
// 789 mapped synthetic type
export type Language = (typeof records)[keyof typeof records];
// 789 mapped synthetic binding
const entries: Record<string, Language> = records;
// 789 obf: bootstrap.bzw.a
// 789 obf: bootstrap.bzw
export const Language = records as typeof records & {
    getByID(id: number): Language | null;
};

// 789 obf: bootstrap.bzw.getByID
Language.getByID = (id: number): Language | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};
