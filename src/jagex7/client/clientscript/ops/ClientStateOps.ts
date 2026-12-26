import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { class_97 } from '../../../unidentified/class_97';
import type { GameStateManager } from '../../GameStateManager';
import { StringTools_ } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 780 obf: bootstrap.bo.b
let field_6427: {
    // 780 obf: bootstrap.clientParameters
    clientParameters: {
        field_2010: { value: { id: number } };
        field_3666: { value: string };
        field_3947: { value: unknown };
        field_3660: { value: number };
        field_3659: { value: number };
        field_3948: { value: number };
    };

    // 780 obf: bootstrap._cju
    method_3169: () => { method_3314: () => unknown } | { method_3316: () => unknown } | { method_3170: () => unknown };

    // 780 obf: bootstrap._cke
    method_2624: () => boolean;
    // 780 obf: bootstrap._cnh
    field_1689: typeof MainLogicManager;

    // 780 obf: bootstrap._cjq
    method_1523: () => unknown;
    // 780 obf: bootstrap._bwp
    field_1459: { method_3361: () => class_97 | null };
    // 780 obf: bootstrap._ckk
    sceneManager: { method_1518: () => { method_3726: () => unknown } };
};
// 780 obf: bootstrap.bo.a
let field_6428: typeof GameStateManager;
// 780 obf: bootstrap.bo.e
let field_6429: {
    // 780 obf: bootstrap._mkd
    method_3320: () => { getWorldID: () => number };
};

// 780 obf: bootstrap.bo.c
// 780 obf: bootstrap.bo
export class ClientStateOps {
    private constructor() {}

    // 780 obf: bootstrap.bo._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap.clientParameters
            clientParameters: {
                field_2010: { value: { id: number } };
                field_3666: { value: string };
                field_3947: { value: unknown };
                field_3660: { value: number };
                field_3659: { value: number };
                field_3948: { value: number };
            };

            // 780 obf: bootstrap._cju
            method_3169: () => { method_3314: () => unknown } | { method_3316: () => unknown } | { method_3170: () => unknown };

            // 780 obf: bootstrap._cke
            method_2624: () => boolean;
            // 780 obf: bootstrap._cnh
            field_1689: typeof MainLogicManager;

            // 780 obf: bootstrap._cjq
            method_1523: () => unknown;
            // 780 obf: bootstrap._bwp
            field_1459: { method_3361: () => class_97 | null };
            // 780 obf: bootstrap._ckk
            sceneManager: { method_1518: () => { method_3726: () => unknown } };
        },
        arg1: typeof GameStateManager,
        arg2: {
            // 780 obf: bootstrap._mkd
            method_3320: () => { getWorldID: () => number };
        }
    ): void {
        field_6427 = arg0;
        field_6428 = arg1;
        field_6429 = arg2;
    }
}

// 780 obf: bootstrap.bfm._rer._bce
ClientScriptOpCode._clientclock.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6428.method_1480();
};

// 780 obf: bootstrap.bfm._rhp._bce
ClientScriptOpCode._map_lang.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6427.clientParameters.field_2010.value.id;
};

// 780 obf: bootstrap.bfm._rgv._bce
ClientScriptOpCode._map_world.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6429.method_3320().getWorldID();
};

// 780 obf: bootstrap.bfm._rio._bce
ClientScriptOpCode._map_isowner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = field_6427.clientParameters.field_3666.value;
    if (var2 !== undefined && var2 === var1) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rhy._bce
ClientScriptOpCode._frombilling.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6427.clientParameters.field_3947.value ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rvs._bce
ClientScriptOpCode.field_1976.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._rxn._bce
ClientScriptOpCode.field_1983.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6427.clientParameters.field_3660.value;
    arg0.field_1998[arg0.field_1999++] = field_6427.clientParameters.field_3659.value;
};

// 780 obf: bootstrap.bfm._rgt._bce
ClientScriptOpCode._reboottimer.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = (
        field_6427.method_3169() as ({ method_3314: () => unknown } | { method_3316: () => unknown } | { method_3170: () => unknown }) & {
            method_3314: () => number;
        }
    ).method_3314() as number;
};

// 780 obf: bootstrap.bfm._rla._bce
ClientScriptOpCode._playercountry.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6427.clientParameters.field_3948.value;
};

// 780 obf: bootstrap.bfm._rgj._bce
ClientScriptOpCode._map_members.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = (
        field_6427.method_3169() as ({ method_3314: () => unknown } | { method_3316: () => unknown } | { method_3170: () => unknown }) & {
            method_3316: () => unknown;
        }
    ).method_3316()
        ? 1
        : 0;
};

// 780 obf: bootstrap.bfm._rhi._bce
ClientScriptOpCode._map_quickchat.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = (
        field_6427.method_3169() as ({ method_3314: () => unknown } | { method_3316: () => unknown } | { method_3170: () => unknown }) & {
            method_3170: () => unknown;
        }
    ).method_3170()
        ? 1
        : 0;
};

// 780 obf: bootstrap.bfm._rgl._bce
ClientScriptOpCode.field_1939.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 !== -1 && field_6427.method_2624()) {
        const var2 = new CoordGrid(var1);
        field_6427.field_1689.method_2652(var2);
    }
};

// 780 obf: bootstrap.bfm._rgm._bce
ClientScriptOpCode._map_loadedpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6427.field_1689.method_2654();
};

// 780 obf: bootstrap.bfm._six._bce
ClientScriptOpCode.field_1994.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999] === 1;
    ShaderManager.method_559(var1);
};

// 780 obf: bootstrap.bfm._siz._bce
ClientScriptOpCode.field_1995.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = ShaderManager.method_562();
};

// 780 obf: bootstrap.bfm._sja._bce
ClientScriptOpCode.field_1996.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    ShaderManager.method_560(var1 * 10);
};

// 780 obf: bootstrap.bfm._rhd._bce
ClientScriptOpCode._playermember.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3275: () => unknown }).method_3275() ? 1 : 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._sce._bce
ClientScriptOpCode._userdetail_quickchat.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined && (var1 as typeof var1 & { method_3146: () => unknown }).method_3146() && !(var1 as typeof var1 & { method_3147: () => unknown }).method_3147()) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scf._bce
ClientScriptOpCode._userdetail_lobby_membership.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = Math.floor((var1 as typeof var1 & { method_3279: () => number }).method_3279() / 6e4);
        arg0.field_1998[arg0.field_1999++] = Math.floor(
            ((var1 as typeof var1 & { method_3279: () => number }).method_3279() -
                Date.now() -
                (field_6427.method_1523() as { method_3301: () => number }).method_3301()) /
                6e4
        );
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3277: () => unknown }).method_3277() ? 1 : 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scg._bce
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3269: () => number }).method_3269();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._sci._bce
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3271: () => number }).method_3271();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scj._bce
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3292: () => number }).method_3292();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scl._bce
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    let var2 = '';
    if (var1 !== undefined) {
        const var3 = (var1 as typeof var1 & { method_3295: () => number }).method_3295();
        if (var3 !== -1) {
            var2 = StringTools_.method_488(var3);
        }
    }
    arg0.field_2000[arg0.field_2001++] = var2;
};

// 780 obf: bootstrap.bfm._scn._bce
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3273: () => number }).method_3273();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._sco._bce
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3281: () => number }).method_3281();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scp._bce
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3283: () => number }).method_3283();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scr._bce
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3264: () => unknown }).method_3264() ? 1 : 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._sct._bce
ClientScriptOpCode._userdetail_dob.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3262: () => unknown }).method_3262() ? 1 : 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scu._bce
ClientScriptOpCode._userdetail_lobby_membersstats.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3298: () => number }).method_3298();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scv._bce
ClientScriptOpCode._userdetail_lobby_playage.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3296: () => number }).method_3296();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scw._bce
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3285: () => number }).method_3285();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._scy._bce
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_3287: () => number }).method_3287();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rsg._bce
ClientScriptOpCode._chat_playername_unfiltered.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    let var2: string | undefined = undefined;
    if (var1 !== undefined) {
        var2 = (field_6427.method_1523() as { getDisplayName: () => string | undefined }).getDisplayName();
    }
    if (var2 === undefined) {
        var2 = '';
    }
    arg0.field_2000[arg0.field_2001++] = var2;
};

// 780 obf: bootstrap.bfm._rgx._bce
ClientScriptOpCode._runenergy_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6427.field_1459.method_3361()!.method_3779();
};

// 780 obf: bootstrap.bfm._rgy._bce
ClientScriptOpCode._runweight_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6427.field_1459.method_3361()!.method_3780();
};

// 780 obf: bootstrap.bfm._rhf._bce
ClientScriptOpCode._comlevel_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = (field_6427.method_1523() as { method_1481: () => { method_3214: () => number } })
        .method_1481()
        .method_3214();
};

// 780 obf: bootstrap.bfm._rhh._bce
ClientScriptOpCode._gender.execute = (arg0: ClientScriptState) => {
    let var1: unknown;

    const var2 = field_6427.method_1523();
    if (var2 !== undefined) {
        const var3 = (var2 as typeof var2 & { method_1481: () => unknown }).method_1481();
        if (var3 !== undefined) {
            const var4 = (var3 as typeof var3 & { method_2426: () => unknown }).method_2426();
            if (var4 !== null) {
                var1 = (var4 as typeof var4 & { method_2062: (arg0: unknown) => unknown }).method_2062(var1);
                arg0.field_1998[arg0.field_1999++] = var1 as number;
                return;
            }
        } else {
            arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_3211: () => number }).method_3211();
            return;
        }
    }
    arg0.field_1998[arg0.field_1999++] = -1;
};

// 780 obf: bootstrap.bfm._rgs._bce
ClientScriptOpCode._staffmodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2680: () => number }).method_2680();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rgz._bce
ClientScriptOpCode.field_1940.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    let var2 = 0;
    if (var1 !== undefined) {
        var2 = (var1 as typeof var1 & { method_3259: () => number }).method_3259();
    }
    if (var2 >= 5 && var2 <= 9) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rhb._bce
ClientScriptOpCode.field_1941.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    let var2 = 0;
    if (var1 !== undefined) {
        var2 = (var1 as typeof var1 & { method_3259: () => number }).method_3259();
    }
    if (var2 >= 5 && var2 <= 9) {
        arg0.field_1998[arg0.field_1999++] = var2;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._pzj._bce
ClientScriptOpCode.field_1845.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6427.method_1523();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1481: () => unknown }).method_1481();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2426: () => unknown }).method_2426();
    if (var5 === null) {
        return;
    }
    for (let var6 = 0; var6 < IDKType.field_2844.length; var6++) {
        if (IDKType.field_2844[var6] === var1) {
            (var5 as typeof var5 & { method_2059: (arg0: number, arg1: number) => void }).method_2059(var6, var2);
            return;
        }
    }
    for (let var7 = 0; var7 < IDKType.field_2845.length; var7++) {
        if (IDKType.field_2845[var7] === var1) {
            (var5 as typeof var5 & { method_2059: (arg0: number, arg1: number) => void }).method_2059(var7, var2);
            return;
        }
    }
};

// 780 obf: bootstrap.bfm._pzl._bce
ClientScriptOpCode.field_1846.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6427.method_1523();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1481: () => unknown }).method_1481();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2426: () => unknown }).method_2426();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_2060: (arg0: number, arg1: number) => void }).method_2060(var1, var2);
};

// 780 obf: bootstrap.bfm._pzm._bce
ClientScriptOpCode.field_1847.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_1998[--arg0.field_1999];
    var1 = var1 === 1 ? 1 : 0;
    const var2 = field_6427.method_1523();
    if (var2 === null) {
        return;
    }
    const var3 = (var2 as typeof var2 & { method_1481: () => unknown }).method_1481();
    const var4 = var3 === undefined ? null : (var3 as typeof var3 & { method_2426: () => unknown }).method_2426();
    if (var4 === null) {
        return;
    }
    (var4 as typeof var4 & { method_2061: (arg0: number) => void }).method_2061(var1);
};

// 780 obf: bootstrap.bfm._pzo._bce
ClientScriptOpCode.field_1848.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6427.method_1523();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1481: () => unknown }).method_1481();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2426: () => unknown }).method_2426();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_2063: (arg0: number, arg1: number) => void }).method_2063(var1, var2);
};

// 780 obf: bootstrap.bfm._rfk._bce
ClientScriptOpCode._facing_fine.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = AngleConversion.method_1823(
            (var1 as typeof var1 & { method_1481: () => { method_1827: () => number } }).method_1481().method_1827()
        );
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rim._bce
ClientScriptOpCode._get_selfyangle.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6427.method_1523();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = AngleConversion.method_1823(
            (var1 as typeof var1 & { method_1481: () => { method_1827: () => number } }).method_1481().method_1827() >>
                AngleUtils_.field_1455
        );
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rhv._bce
ClientScriptOpCode._playerdemo.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sig._bce
ClientScriptOpCode._map_build_complete.execute = (arg0: ClientScriptState) => {
    const var1 = field_6427.sceneManager.method_1518();
    if (var1 !== null) {
        arg0.field_1998[arg0.field_1999++] = var1.method_3726() ? 1 : 0;
        return;
    }
    arg0.field_1998[arg0.field_1999++] = 0;
};
