import { ModeWhere } from './ModeWhere';

// 780 mapped synthetic binding
const records = {
    // 780 obf: bootstrap.jg._vaf
    field_557: {
        field_558: 'en',
        field_549: false ? {} : 'en',
        field_559: ModeWhere.field_555,
        id: 0,
        countryCode: 'GB'
    },
    // 780 obf: bootstrap.jg._vai
    field_560: {
        field_558: 'de',
        field_549: false ? {} : 'de',
        field_559: ModeWhere.field_555,
        id: 1,
        countryCode: 'DE'
    },
    // 780 obf: bootstrap.jg._vaj
    field_561: {
        field_558: 'fr',
        field_549: false ? {} : 'fr',
        field_559: ModeWhere.field_555,
        id: 2,
        countryCode: 'FR'
    },
    // 780 obf: bootstrap.jg._vam
    field_562: {
        field_558: 'pt',
        field_549: false ? {} : 'pt',
        field_559: ModeWhere.field_555,
        id: 3,
        countryCode: 'BR'
    },
    // 780 obf: bootstrap.jg._vao
    field_563: {
        field_558: 'nl',
        field_549: false ? {} : 'nl',
        field_559: ModeWhere.field_550,
        id: 4,
        countryCode: 'NL'
    },
    // 780 obf: bootstrap.jg._vaq
    field_564: {
        field_558: 'es',
        field_549: false ? {} : 'es',
        field_559: ModeWhere.field_550,
        id: 5,
        countryCode: 'ES'
    },
    // 780 obf: bootstrap.jg._vat
    field_565: {
        field_558: 'es-mx',
        field_549: false ? {} : 'es-mx',
        field_559: ModeWhere.field_555,
        id: 6,
        countryCode: 'MX'
    }
};
// 780 mapped synthetic type
export type Language = (typeof records)[keyof typeof records];
// 780 mapped synthetic binding
const entries: Record<string, Language> = records;
// 780 obf: bootstrap.jg.b
// 780 obf: bootstrap.jg
export const Language = records as typeof records & {
    getByID(id: number): Language | null;
};

// 780 obf: bootstrap.jg.getByID
Language.getByID = (id: number): Language | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};
