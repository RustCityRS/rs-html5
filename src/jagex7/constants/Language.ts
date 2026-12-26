import { ModeWhere } from './ModeWhere';

// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.tn._wnd
    field_370: {
        code: 'en',
        field_362: false ? {} : 'en',
        field_371: ModeWhere.field_368,
        id: 0,
        countryCode: 'GB'
    },
    // 831 obf: bootstrap.tn._wnf
    field_372: {
        code: 'de',
        field_362: false ? {} : 'de',
        field_371: ModeWhere.field_368,
        id: 1,
        countryCode: 'DE'
    },
    // 831 obf: bootstrap.tn._wnh
    field_373: {
        code: 'fr',
        field_362: false ? {} : 'fr',
        field_371: ModeWhere.field_368,
        id: 2,
        countryCode: 'FR'
    },
    // 831 obf: bootstrap.tn._wnj
    field_374: {
        code: 'pt',
        field_362: false ? {} : 'pt',
        field_371: ModeWhere.field_368,
        id: 3,
        countryCode: 'BR'
    },
    // 831 obf: bootstrap.tn._wnl
    field_375: {
        code: 'nl',
        field_362: false ? {} : 'nl',
        field_371: ModeWhere.field_363,
        id: 4,
        countryCode: 'NL'
    },
    // 831 obf: bootstrap.tn._wnn
    field_376: {
        code: 'es',
        field_362: false ? {} : 'es',
        field_371: ModeWhere.field_363,
        id: 5,
        countryCode: 'ES'
    },
    // 831 obf: bootstrap.tn._wnp
    field_377: {
        code: 'es-mx',
        field_362: false ? {} : 'es-mx',
        field_371: ModeWhere.field_368,
        id: 6,
        countryCode: 'MX'
    }
};
// 831 mapped synthetic type
export type Language = (typeof records)[keyof typeof records];
// 831 mapped synthetic binding
const entries: Record<string, Language> = records;
// 831 obf: bootstrap.tn.a
// 831 obf: bootstrap.tn
export const Language = records as typeof records & {
    getByID(id: number): Language | null;
};

// 831 obf: bootstrap.tn.getByID
Language.getByID = (id: number): Language | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};
