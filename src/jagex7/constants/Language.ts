import { ModeWhere } from './ModeWhere';

// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.bsa._wqi
    EN: {
        code: 'en',
        debugname: false ? {} : 'en',
        field_938: ModeWhere.LIVE,
        id: 0,
        countryCode: 'GB'
    },
    // 858 obf: bootstrap.bsa._wql
    DE: {
        code: 'de',
        debugname: false ? {} : 'de',
        field_938: ModeWhere.LIVE,
        id: 1,
        countryCode: 'DE'
    },
    // 858 obf: bootstrap.bsa._wqm
    FR: {
        code: 'fr',
        debugname: false ? {} : 'fr',
        field_938: ModeWhere.LIVE,
        id: 2,
        countryCode: 'FR'
    },
    // 858 obf: bootstrap.bsa._wqo
    PT: {
        code: 'pt',
        debugname: false ? {} : 'pt',
        field_938: ModeWhere.LIVE,
        id: 3,
        countryCode: 'BR'
    },
    // 858 obf: bootstrap.bsa._wqq
    field_939: {
        code: 'nl',
        debugname: false ? {} : 'nl',
        field_938: ModeWhere.WTWIP,
        id: 4,
        countryCode: 'NL'
    },
    // 858 obf: bootstrap.bsa._wqs
    field_940: {
        code: 'es',
        debugname: false ? {} : 'es',
        field_938: ModeWhere.WTWIP,
        id: 5,
        countryCode: 'ES'
    },
    // 858 obf: bootstrap.bsa._wqu
    ES_MX: {
        code: 'es-mx',
        debugname: false ? {} : 'es-mx',
        field_938: ModeWhere.LIVE,
        id: 6,
        countryCode: 'MX'
    }
};
// 858 mapped synthetic type
export type Language = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, Language> = records;
// 858 obf: bootstrap.bsa.a
// 858 obf: bootstrap.bsa
export const Language = records as typeof records & {
    getByID(id: number): Language | null;
};

// 858 obf: bootstrap.bsa.getByID
Language.getByID = (id: number): Language | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};
