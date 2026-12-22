// 858 bootstrap.bsa (module 301)
import { ModeWhere } from './ModeWhere';
const LanguageEntries = {
    EN: {
        code: 'en',
        debugname: 'en',
        member3672: ModeWhere.LIVE,
        id: 0,
        countryCode: 'GB'
    },
    DE: {
        code: 'de',
        debugname: 'de',
        member3672: ModeWhere.LIVE,
        id: 1,
        countryCode: 'DE'
    },
    FR: {
        code: 'fr',
        debugname: 'fr',
        member3672: ModeWhere.LIVE,
        id: 2,
        countryCode: 'FR'
    },
    PT: {
        code: 'pt',
        debugname: 'pt',
        member3672: ModeWhere.LIVE,
        id: 3,
        countryCode: 'BR'
    },
    member3677: {
        code: 'nl',
        debugname: 'nl',
        member3672: ModeWhere.WTWIP,
        id: 4,
        countryCode: 'NL'
    },
    member3678: {
        code: 'es',
        debugname: 'es',
        member3672: ModeWhere.WTWIP,
        id: 5,
        countryCode: 'ES'
    },
    ES_MX: {
        code: 'es-mx',
        debugname: 'es-mx',
        member3672: ModeWhere.LIVE,
        id: 6,
        countryCode: 'MX'
    }
};
export const Language = LanguageEntries as typeof LanguageEntries & { getByID: (c?: any) => any };
Language.getByID = function (c) {
    for (let d in Language) {
        const b = Language[d];
        if (b.id === c) {
            return b;
        }
    }
    return null;
};
