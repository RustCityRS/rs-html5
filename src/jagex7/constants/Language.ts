import { ModeWhere } from './ModeWhere';

// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.ei._wdn
    field_1300: {
        code: 'en',
        field_1292: false ? {} : 'en',
        field_1301: ModeWhere.field_1298,
        id: 0,
        countryCode: 'GB'
    },
    // 822 obf: bootstrap.ei._wdq
    field_1302: {
        code: 'de',
        field_1292: false ? {} : 'de',
        field_1301: ModeWhere.field_1298,
        id: 1,
        countryCode: 'DE'
    },
    // 822 obf: bootstrap.ei._wdr
    field_1303: {
        code: 'fr',
        field_1292: false ? {} : 'fr',
        field_1301: ModeWhere.field_1298,
        id: 2,
        countryCode: 'FR'
    },
    // 822 obf: bootstrap.ei._wdt
    field_1304: {
        code: 'pt',
        field_1292: false ? {} : 'pt',
        field_1301: ModeWhere.field_1298,
        id: 3,
        countryCode: 'BR'
    },
    // 822 obf: bootstrap.ei._wdv
    field_1305: {
        code: 'nl',
        field_1292: false ? {} : 'nl',
        field_1301: ModeWhere.field_1293,
        id: 4,
        countryCode: 'NL'
    },
    // 822 obf: bootstrap.ei._wdw
    field_1306: {
        code: 'es',
        field_1292: false ? {} : 'es',
        field_1301: ModeWhere.field_1293,
        id: 5,
        countryCode: 'ES'
    },
    // 822 obf: bootstrap.ei._wdx
    field_1307: {
        code: 'es-mx',
        field_1292: false ? {} : 'es-mx',
        field_1301: ModeWhere.field_1298,
        id: 6,
        countryCode: 'MX'
    }
};
// 822 mapped synthetic type
export type Language = (typeof records)[keyof typeof records];
// 822 mapped synthetic binding
const entries: Record<string, Language> = records;
// 822 obf: bootstrap.ei.a
// 822 obf: bootstrap.ei
export const Language = records as typeof records & {
    getByID(id: number): Language | null;
};

// 822 obf: bootstrap.ei.getByID
Language.getByID = (id: number): Language | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};
