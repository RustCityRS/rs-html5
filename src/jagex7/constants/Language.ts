// 858 bootstrap.bsa (module 301)
import { ModeWhere } from './ModeWhere';

export interface Language {
    readonly code: string;
    readonly debugname: string;
    readonly member3672: ModeWhere;
    readonly id: number;
    readonly countryCode: string;
}

export const Language = {
    EN: { code: 'en', debugname: 'en', member3672: ModeWhere.LIVE, id: 0, countryCode: 'GB' },
    DE: { code: 'de', debugname: 'de', member3672: ModeWhere.LIVE, id: 1, countryCode: 'DE' },
    FR: { code: 'fr', debugname: 'fr', member3672: ModeWhere.LIVE, id: 2, countryCode: 'FR' },
    PT: { code: 'pt', debugname: 'pt', member3672: ModeWhere.LIVE, id: 3, countryCode: 'BR' },
    member3677: { code: 'nl', debugname: 'nl', member3672: ModeWhere.WTWIP, id: 4, countryCode: 'NL' },
    member3678: { code: 'es', debugname: 'es', member3672: ModeWhere.WTWIP, id: 5, countryCode: 'ES' },
    ES_MX: { code: 'es-mx', debugname: 'es-mx', member3672: ModeWhere.LIVE, id: 6, countryCode: 'MX' },

    getByID(id: number | undefined): Language | null {
        for (const language of Object.values(Language)) {
            if (typeof language !== 'function' && language.id === id) {
                return language;
            }
        }
        return null;
    }
} as const;
