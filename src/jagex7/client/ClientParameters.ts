import { Language } from '../constants/Language';
import { ModeGame } from '../constants/ModeGame';
import { ModeWhere } from '../constants/ModeWhere';
import { ClientParameterIDs } from './ClientParameterIDs';

// 858 obf: bootstrap.gr.a
// 858 obf: bootstrap.gr
export class ClientParameters {
    private constructor() {}

    // 858 obf: bootstrap.gr._wad
    static readonly field_2357: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.PARAMETER_4,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._waf
    static readonly MODEWHERE: { value?: ModeWhere | null; id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2350,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wag
    static readonly field_2358: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.MODEWHAT,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wah
    static readonly MODE_GAME: { value?: ModeGame | null; id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2338,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._waj
    static readonly field_2359: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.PARAMETER_52,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wal
    static readonly field_2360: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.WORLD_ID,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wam
    static readonly field_2361: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.WORLD_PORT,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wan
    static readonly field_2362: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.WORLD_PORT_SECURE,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wao
    static readonly COUNTRY: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2342,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wap
    static readonly field_2363: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.PARAMETER_30,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._war
    static readonly field_2364: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.LOBBY_ID,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._was
    static readonly field_2365: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.LOBBY_ADDRESS,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wau
    static readonly field_2366: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.LOBBY_PORT,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._waw
    static readonly field_2367: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.LOBBY_PORT_SECURE,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wax
    static readonly LANG: { value?: Language | null; id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2339,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._waz
    static readonly AFFILIATE_ID: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2340,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbb
    static readonly field_2368: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.ADVERT,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbc
    static readonly field_2369: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.QUIT_URL,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbd
    static readonly SITESETTINGS: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2341,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbe
    static readonly field_2370: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.HAVE_IE6,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbg
    static readonly field_2371: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.HAVE_FIREFOX,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbi
    static readonly field_2372: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.RUN_INFRAME,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbj
    static readonly COOKIE_PREFIX: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2343,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbl
    static readonly COOKIE_HOST: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2344,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbn
    static readonly FROM_BILLING: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2345,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbp
    static readonly USERFLOW_LSB: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2346,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbq
    static readonly USERFLOW_MSB: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2354,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbs
    static readonly AUTOMATEDTEST_LSB: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2355,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbt
    static readonly AUTOMATEDTEST_MSB: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2356,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbv
    static readonly CREATE_ADDITIONAL_INFO: { value?: { length: number } | undefined; id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2347,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._kjq
    static readonly UNDER_13: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2348,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbx
    static readonly field_2373: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.PARAMETER_44,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._nof
    static readonly OWNER: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2349,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wby
    static readonly field_2374: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.HAVE_CHROME,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wbz
    static readonly field_2375: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.PARAMETER_37,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcb
    static readonly JS5REMOTE_SESSION: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2351,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcd
    static readonly EMAIL: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2352,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcf
    static readonly field_2376: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.PARAMETER_10,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcg
    static readonly PARAMETER_25: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.field_2353,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wci
    static readonly field_2377: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.HTML5_CLIENTVERSION,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcj
    static readonly field_2378: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.HTML5_CODEBASE,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcl
    static readonly field_2379: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.GAMELOGSPECS,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcm
    static readonly field_2380: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.MEDIASTREAM_ID,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcn
    static readonly field_2381: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.MEDIASTREAM_ADDRESS,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcp
    static readonly field_2382: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.MEDIASTREAM_PORT,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcr
    static readonly field_2383: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.MEDIASTREAM_PORT_SECURE,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wct
    static readonly field_2384: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.JS5REMOTE_ID,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcv
    static readonly field_2385: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.JS5REMOTE_ADDRESS,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcw
    static readonly field_2386: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.JS5REMOTE_PORT,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcx
    static readonly field_2387: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.JS5REMOTE_PORT_SECURE,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wcz
    static readonly field_2388: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.PARAMETER_6,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wda
    static readonly field_2389: { id: number; name: string } = {
        // 858 obf: bootstrap.gr.id
        id: ClientParameterIDs.PARAMETER_28,
        // 858 obf: bootstrap.gr.name
        name: ''
    };

    // 858 obf: bootstrap.gr._wdc
    static method_2796(arg0: unknown[]): void {
        for (const var1 in ClientParameters) {
            const var2 = (ClientParameters as typeof ClientParameters & Record<string, unknown>)[var1];
            if ((var2 as { id: unknown }).id === undefined) {
                continue;
            }
            (var2 as { value: unknown }).value = arg0[(var2 as { id: number }).id];
            if ((var2 as { value: string }).value === 'true') {
                (var2 as { value: boolean }).value = true;
            } else if ((var2 as { value: string }).value === 'false') {
                (var2 as { value: boolean }).value = false;
            } else if ((var2 as { value: string }).value === 'undefined') {
                (var2 as { value: unknown }).value = undefined;
            } else {
                try {
                    if (/^\-?([0-9]+|Infinity)$/.test((var2 as { value: string }).value)) {
                        const var3 = parseInt((var2 as { value: string }).value);
                        if (!isNaN(var3)) {
                            (var2 as { value: number }).value = var3;
                        }
                    }
                } catch ($ex) {}
            }
        }
        ClientParameters.MODEWHERE.value =
            typeof ClientParameters.MODEWHERE.value === 'number' ? ModeWhere.getByID(ClientParameters.MODEWHERE.value) : null;
        ClientParameters.MODE_GAME.value =
            typeof ClientParameters.MODE_GAME.value === 'number' ? ModeGame.getByID(ClientParameters.MODE_GAME.value) : null;
        ClientParameters.LANG.value =
            typeof ClientParameters.LANG.value === 'number' ? Language.getByID(ClientParameters.LANG.value) : null;
        if (ClientParameters.CREATE_ADDITIONAL_INFO.value !== undefined && ClientParameters.CREATE_ADDITIONAL_INFO.value.length > 100) {
            ClientParameters.CREATE_ADDITIONAL_INFO.value = undefined;
        }
    }
}
