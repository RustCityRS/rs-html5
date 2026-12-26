import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { class_30 } from '../../../unidentified/class_30';
import type { GameStateManager } from '../../GameStateManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 855 obf: bootstrap.bsn.b
let field_5825: {
    // 855 obf: bootstrap.clientParameters
    clientParameters: {
        field_1633: { value: { id: number } };
        field_2767: { value: string };
        field_2768: { value: unknown };
        field_2769: { value: number };
        field_2770: { value: number };
        field_2771: { value: number };
        field_2772: { value: number };
        field_2773: { value: number };
    };

    // 855 obf: bootstrap._ckj
    method_2481: () => { method_2482: () => unknown } | { method_2483: () => unknown } | { method_2484: () => unknown };
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;

    // 855 obf: bootstrap._cka
    method_1149: () => unknown;
    // 855 obf: bootstrap._bwq
    field_1322: { method_2485: () => class_30 | null };
    // 855 obf: bootstrap._ckv
    sceneManager: { method_1323: () => { method_2488: () => unknown } };
};
// 855 obf: bootstrap.bsn.a
let field_5826: typeof GameStateManager;
// 855 obf: bootstrap.bsn.c
let field_5827: {
    // 855 obf: bootstrap._myt
    method_2440: () => { getWorldID: () => number };
};

// 855 obf: bootstrap.bsn.d
// 855 obf: bootstrap.bsn
export class ClientStateOps {
    private constructor() {}

    // 855 obf: bootstrap.bsn._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap.clientParameters
            clientParameters: {
                field_1633: { value: { id: number } };
                field_2767: { value: string };
                field_2768: { value: unknown };
                field_2769: { value: number };
                field_2770: { value: number };
                field_2771: { value: number };
                field_2772: { value: number };
                field_2773: { value: number };
            };

            // 855 obf: bootstrap._ckj
            method_2481: () => { method_2482: () => unknown } | { method_2483: () => unknown } | { method_2484: () => unknown };
            // 855 obf: bootstrap._cnr
            field_2774: typeof MainLogicManager;

            // 855 obf: bootstrap._cka
            method_1149: () => unknown;
            // 855 obf: bootstrap._bwq
            field_1322: { method_2485: () => class_30 | null };
            // 855 obf: bootstrap._ckv
            sceneManager: { method_1323: () => { method_2488: () => unknown } };
        },
        arg1: typeof GameStateManager,
        arg2: {
            // 855 obf: bootstrap._myt
            method_2440: () => { getWorldID: () => number };
        }
    ): void {
        field_5825 = arg0;
        field_5826 = arg1;
        field_5827 = arg2;
    }
}

// 855 obf: bootstrap.cbk._shs._bbz
ClientScriptOpCode._clientclock.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5826.method_2287();
};

// 855 obf: bootstrap.cbk._skk._bbz
ClientScriptOpCode._map_lang.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5825.clientParameters.field_1633.value.id;
};

// 855 obf: bootstrap.cbk._sjs._bbz
ClientScriptOpCode._map_world.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5827.method_2440().getWorldID();
};

// 855 obf: bootstrap.cbk._slk._bbz
ClientScriptOpCode._map_isowner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = field_5825.clientParameters.field_2767.value;
    if (var2 !== undefined && var2 === var1) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._skt._bbz
ClientScriptOpCode._frombilling.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5825.clientParameters.field_2768.value ? 1 : 0;
};

// 855 obf: bootstrap.cbk._tbj._bbz
ClientScriptOpCode._userflowflags.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5825.clientParameters.field_2769.value;
    arg0.field_2758[arg0.field_2759++] = field_5825.clientParameters.field_2770.value;
};

// 855 obf: bootstrap.cbk._tbl._bbz
ClientScriptOpCode._automatedtestflags.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5825.clientParameters.field_2771.value;
    arg0.field_2758[arg0.field_2759++] = field_5825.clientParameters.field_2772.value;
};

// 855 obf: bootstrap.cbk._sjr._bbz
ClientScriptOpCode._reboottimer.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (
        field_5825.method_2481() as ({ method_2482: () => unknown } | { method_2483: () => unknown } | { method_2484: () => unknown }) & {
            method_2482: () => number;
        }
    ).method_2482() as number;
};

// 855 obf: bootstrap.cbk._snr._bbz
ClientScriptOpCode._playercountry.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5825.clientParameters.field_2773.value;
};

// 855 obf: bootstrap.cbk._sjf._bbz
ClientScriptOpCode._map_members.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (
        field_5825.method_2481() as ({ method_2482: () => unknown } | { method_2483: () => unknown } | { method_2484: () => unknown }) & {
            method_2483: () => unknown;
        }
    ).method_2483()
        ? 1
        : 0;
};

// 855 obf: bootstrap.cbk._skf._bbz
ClientScriptOpCode._map_quickchat.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (
        field_5825.method_2481() as ({ method_2482: () => unknown } | { method_2483: () => unknown } | { method_2484: () => unknown }) & {
            method_2484: () => unknown;
        }
    ).method_2484()
        ? 1
        : 0;
};

// 855 obf: bootstrap.cbk._sjg._bbz
ClientScriptOpCode._map_preload.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    {
        if (var1 !== -1) {
            const var2 = new CoordGrid(var1);
            field_5825.field_2774.method_2404(var2);
        }
    }
};

// 855 obf: bootstrap.cbk._sjh._bbz
ClientScriptOpCode._map_loadedpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5825.field_2774.method_2406();
};
{
    ClientScriptOpCode._shader_preload_allow.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_2758[--arg0.field_2759] === 1;
        ShaderManager.method_420(var1);
    };

    ClientScriptOpCode._shader_preload_percent.execute = (arg0: ClientScriptState): void => {
        arg0.field_2758[arg0.field_2759++] = ShaderManager.method_423();
    };

    ClientScriptOpCode._shader_preload_throttle.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_2758[--arg0.field_2759];
        ShaderManager.method_421(var1 * 10);
    };
}

// 855 obf: bootstrap.cbk._skb._bbz
ClientScriptOpCode._playermember.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2489: () => unknown }).method_2489() ? 1 : 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tfz._bbz
ClientScriptOpCode._userdetail_quickchat.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined && (var1 as typeof var1 & { method_2490: () => unknown }).method_2490() && !(var1 as typeof var1 & { method_2491: () => unknown }).method_2491()) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgb._bbz
ClientScriptOpCode._userdetail_lobby_membership.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = Math.floor((var1 as typeof var1 & { method_2492: () => number }).method_2492() / 6e4);
        arg0.field_2758[arg0.field_2759++] = Math.floor(
            ((var1 as typeof var1 & { method_2492: () => number }).method_2492() -
                Date.now() -
                (field_5825.method_1149() as { method_2493: () => number }).method_2493()) /
                6e4
        );
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2494: () => unknown }).method_2494() ? 1 : 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgd._bbz
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2495: () => number }).method_2495();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tge._bbz
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2496: () => number }).method_2496();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgg._bbz
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2497: () => number }).method_2497();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgh._bbz
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    let var2 = '';
    if (var1 !== undefined) {
        const var3 = (var1 as typeof var1 & { method_2498: () => number }).method_2498();
        if (var3 !== -1) {
            var2 = StringTools.method_1527(var3);
        }
    }
    arg0.field_2760[arg0.field_2761++] = var2;
};

// 855 obf: bootstrap.cbk._tgi._bbz
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2499: () => number }).method_2499();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgk._bbz
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2500: () => number }).method_2500();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgm._bbz
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2501: () => number }).method_2501();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgn._bbz
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2502: () => unknown }).method_2502() ? 1 : 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgp._bbz
ClientScriptOpCode._userdetail_dob.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2503: () => unknown }).method_2503() ? 1 : 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgq._bbz
ClientScriptOpCode._userdetail_lobby_membersstats.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2504: () => number }).method_2504();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgr._bbz
ClientScriptOpCode._userdetail_lobby_playage.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2505: () => number }).method_2505();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgs._bbz
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2506: () => number }).method_2506();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._tgu._bbz
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2507: () => number }).method_2507();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._svy._bbz
ClientScriptOpCode._chat_playername_unfiltered.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    let var2: string | undefined = undefined;
    if (var1 !== undefined) {
        var2 = (field_5825.method_1149() as { getDisplayName: () => string | undefined }).getDisplayName();
    }
    if (var2 === undefined) {
        var2 = '';
    }
    arg0.field_2760[arg0.field_2761++] = var2;
};

// 855 obf: bootstrap.cbk._sju._bbz
ClientScriptOpCode._runenergy_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5825.field_1322.method_2485()!.method_2486();
};

// 855 obf: bootstrap.cbk._sjv._bbz
ClientScriptOpCode._runweight_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_5825.field_1322.method_2485()!.method_2487();
};

// 855 obf: bootstrap.cbk._skc._bbz
ClientScriptOpCode._comlevel_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (field_5825.method_1149() as { method_1150: () => { method_1319: () => number } })
        .method_1150()
        .method_1319();
};

// 855 obf: bootstrap.cbk._skd._bbz
ClientScriptOpCode._gender.execute = (arg0: ClientScriptState) => {
    let var1: unknown;

    const var2 = field_5825.method_1149();
    if (var2 !== undefined) {
        const var3 = (var2 as typeof var2 & { method_1150: () => unknown }).method_1150();
        if (var3 !== undefined) {
            const var4 = (var3 as typeof var3 & { method_2286: () => unknown }).method_2286();
            if (var4 !== null) {
                var1 = (var4 as typeof var4 & { method_2508: (arg0: unknown) => unknown }).method_2508(var1);
                arg0.field_2758[arg0.field_2759++] = var1 as number;
                return;
            }
        } else {
            arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_2509: () => number }).method_2509();
            return;
        }
    }
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._sjp._bbz
ClientScriptOpCode._staffmodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_1152: () => number }).method_1152();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._sjx._bbz
ClientScriptOpCode._playermod.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_2510: () => unknown }).method_2510()) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._sjz._bbz
ClientScriptOpCode._playermodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_2510: () => unknown }).method_2510()) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2511: () => number }).method_2511();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};
{
    ClientScriptOpCode._baseidkit.execute = (arg0: ClientScriptState) => {
        arg0.field_2759 -= 2;
        const var1 = arg0.field_2758[arg0.field_2759];
        const var2 = arg0.field_2758[arg0.field_2759 + 1];
        const var3 = field_5825.method_1149();
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { method_1150: () => unknown }).method_1150();
        const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2286: () => unknown }).method_2286();
        if (var5 === null) {
            return;
        }
        for (let var6 = 0; var6 < IDKType.field_2762.length; var6++) {
            if (IDKType.field_2762[var6] === var1) {
                (var5 as typeof var5 & { method_2512: (arg0: number, arg1: number) => void }).method_2512(var6, var2);
                return;
            }
        }
        for (let var7 = 0; var7 < IDKType.field_2763.length; var7++) {
            if (IDKType.field_2763[var7] === var1) {
                (var5 as typeof var5 & { method_2512: (arg0: number, arg1: number) => void }).method_2512(var7, var2);
                return;
            }
        }
    };
}

// 855 obf: bootstrap.cbk._raf._bbz
ClientScriptOpCode._basecolour.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_5825.method_1149();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1150: () => unknown }).method_1150();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2286: () => unknown }).method_2286();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_2513: (arg0: number, arg1: number) => void }).method_2513(var1, var2);
};

// 855 obf: bootstrap.cbk._rag._bbz
ClientScriptOpCode._basematerial.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_5825.method_1149();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1150: () => unknown }).method_1150();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2286: () => unknown }).method_2286();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_2514: (arg0: number, arg1: number) => void }).method_2514(var1, var2);
};

// 855 obf: bootstrap.cbk._rah._bbz
ClientScriptOpCode._setgender.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_2758[--arg0.field_2759];
    var1 = var1 === 1 ? 1 : 0;
    const var2 = field_5825.method_1149();
    if (var2 === undefined) {
        return;
    }
    const var3 = (var2 as typeof var2 & { method_1150: () => unknown }).method_1150();
    const var4 = var3 === undefined ? null : (var3 as typeof var3 & { method_2286: () => unknown }).method_2286();
    if (var4 === null) {
        return;
    }
    (var4 as typeof var4 & { method_2515: (arg0: number) => void }).method_2515(var1);
};

// 855 obf: bootstrap.cbk._raj._bbz
ClientScriptOpCode._setobj.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_5825.method_1149();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1150: () => unknown }).method_1150();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2286: () => unknown }).method_2286();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_2516: (arg0: number, arg1: number) => void }).method_2516(var1, var2);
};

// 855 obf: bootstrap.cbk._sil._bbz
ClientScriptOpCode._facing_fine.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = AngleConversion.method_313(
            (var1 as typeof var1 & { method_1150: () => { method_2517: () => number } }).method_1150().method_2517()
        );
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._sli._bbz
ClientScriptOpCode._get_selfyangle.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5825.method_1149();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = AngleConversion.method_313(
            (var1 as typeof var1 & { method_1150: () => { method_2517: () => number } }).method_1150().method_2517() >>
                AngleUtils_.field_586
        );
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._skq._bbz
ClientScriptOpCode._playerdemo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tlq._bbz
ClientScriptOpCode._map_build_complete.execute = (arg0: ClientScriptState) => {
    const var1 = field_5825.sceneManager.method_1323();
    if (var1 !== null) {
        arg0.field_2758[arg0.field_2759++] = var1.method_2488() ? 1 : 0;
        return;
    }
    arg0.field_2758[arg0.field_2759++] = 0;
};
