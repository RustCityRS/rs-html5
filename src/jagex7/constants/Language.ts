import { ModeWhere } from './ModeWhere';

// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.zg._vbl
    field_557: {
        field_558: 'en',
        field_172: false ? {} : 'en',
        field_559: ModeWhere.field_552,
        id: 0,
        countryCode: 'GB'
    },
    // 783 obf: bootstrap.zg._vbn
    field_560: {
        field_558: 'de',
        field_172: false ? {} : 'de',
        field_559: ModeWhere.field_552,
        id: 1,
        countryCode: 'DE'
    },
    // 783 obf: bootstrap.zg._vbp
    field_561: {
        field_558: 'fr',
        field_172: false ? {} : 'fr',
        field_559: ModeWhere.field_552,
        id: 2,
        countryCode: 'FR'
    },
    // 783 obf: bootstrap.zg._vbr
    field_562: {
        field_558: 'pt',
        field_172: false ? {} : 'pt',
        field_559: ModeWhere.field_552,
        id: 3,
        countryCode: 'BR'
    },
    // 783 obf: bootstrap.zg._vbt
    field_563: {
        field_558: 'nl',
        field_172: false ? {} : 'nl',
        field_559: ModeWhere.field_547,
        id: 4,
        countryCode: 'NL'
    },
    // 783 obf: bootstrap.zg._vbv
    field_564: {
        field_558: 'es',
        field_172: false ? {} : 'es',
        field_559: ModeWhere.field_547,
        id: 5,
        countryCode: 'ES'
    },
    // 783 obf: bootstrap.zg._vbx
    field_565: {
        field_558: 'es-mx',
        field_172: false ? {} : 'es-mx',
        field_559: ModeWhere.field_552,
        id: 6,
        countryCode: 'MX'
    }
};
// 783 mapped synthetic type
export type Language = (typeof records)[keyof typeof records];
// 783 mapped synthetic binding
const entries: Record<string, Language> = records;
// 783 obf: bootstrap.zg.b
// 783 obf: bootstrap.zg
export const Language = records as typeof records & {
    getByID(id: number): Language | null;
};

// 783 obf: bootstrap.zg.getByID
Language.getByID = (id: number): Language | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};
