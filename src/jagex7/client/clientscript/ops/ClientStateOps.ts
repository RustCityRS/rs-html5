import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { class_108 } from '../../../unidentified/class_108';
import type { GameStateManager } from '../../GameStateManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 854 obf: bootstrap.bia.b
let field_6479: {
    // 854 obf: bootstrap.clientParameters
    clientParameters: {
        field_2597: { value: { id: number } };
        field_2615: { value: string };
        field_2607: { value: unknown };
        field_2609: { value: number };
        field_2608: { value: number };
        field_2611: { value: number };
        field_2610: { value: number };
        field_2591: { value: number };
    };

    // 854 obf: bootstrap._ckz
    method_2336: () => { method_3625: () => unknown } | { method_2953: () => unknown } | { method_2337: () => unknown };
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;

    // 854 obf: bootstrap._ckq
    method_2311: () => unknown;
    // 854 obf: bootstrap._bwz
    field_2329: { method_2992: () => class_108 | null };
    // 854 obf: bootstrap._clo
    sceneManager: { method_2308: () => { method_2198: () => unknown } };
};
// 854 obf: bootstrap.bia.a
let field_6480: typeof GameStateManager;
// 854 obf: bootstrap.bia.d
let field_6481: {
    // 854 obf: bootstrap._myt
    method_2883: () => { getWorldID: () => number };
};

// 854 obf: bootstrap.bia.c
// 854 obf: bootstrap.bia
export class ClientStateOps {
    private constructor() {}

    // 854 obf: bootstrap.bia._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap.clientParameters
            clientParameters: {
                field_2597: { value: { id: number } };
                field_2615: { value: string };
                field_2607: { value: unknown };
                field_2609: { value: number };
                field_2608: { value: number };
                field_2611: { value: number };
                field_2610: { value: number };
                field_2591: { value: number };
            };

            // 854 obf: bootstrap._ckz
            method_2336: () => { method_3625: () => unknown } | { method_2953: () => unknown } | { method_2337: () => unknown };
            // 854 obf: bootstrap._coq
            field_2582: typeof MainLogicManager;

            // 854 obf: bootstrap._ckq
            method_2311: () => unknown;
            // 854 obf: bootstrap._bwz
            field_2329: { method_2992: () => class_108 | null };
            // 854 obf: bootstrap._clo
            sceneManager: { method_2308: () => { method_2198: () => unknown } };
        },
        arg1: typeof GameStateManager,
        arg2: {
            // 854 obf: bootstrap._myt
            method_2883: () => { getWorldID: () => number };
        }
    ): void {
        field_6479 = arg0;
        field_6480 = arg1;
        field_6481 = arg2;
    }
}

// 854 obf: bootstrap.zv._sie._bcb
ClientScriptOpCode._clientclock.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6480.method_2107();
};

// 854 obf: bootstrap.zv._skx._bcb
ClientScriptOpCode._map_lang.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6479.clientParameters.field_2597.value.id;
};

// 854 obf: bootstrap.zv._skf._bcb
ClientScriptOpCode._map_world.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6481.method_2883().getWorldID();
};

// 854 obf: bootstrap.zv._slu._bcb
ClientScriptOpCode._map_isowner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = field_6479.clientParameters.field_2615.value;
    if (var2 !== undefined && var2 === var1) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._slf._bcb
ClientScriptOpCode._frombilling.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6479.clientParameters.field_2607.value ? 1 : 0;
};

// 854 obf: bootstrap.zv._tcb._bcb
ClientScriptOpCode._userflowflags.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6479.clientParameters.field_2609.value;
    arg0.field_2643[arg0.field_2644++] = field_6479.clientParameters.field_2608.value;
};

// 854 obf: bootstrap.zv._tcc._bcb
ClientScriptOpCode._automatedtestflags.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6479.clientParameters.field_2611.value;
    arg0.field_2643[arg0.field_2644++] = field_6479.clientParameters.field_2610.value;
};

// 854 obf: bootstrap.zv._skd._bcb
ClientScriptOpCode._reboottimer.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (
        field_6479.method_2336() as ({ method_3625: () => unknown } | { method_2953: () => unknown } | { method_2337: () => unknown }) & {
            method_3625: () => number;
        }
    ).method_3625() as number;
};

// 854 obf: bootstrap.zv._snz._bcb
ClientScriptOpCode._playercountry.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6479.clientParameters.field_2591.value;
};

// 854 obf: bootstrap.zv._sjt._bcb
ClientScriptOpCode._map_members.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (
        field_6479.method_2336() as ({ method_3625: () => unknown } | { method_2953: () => unknown } | { method_2337: () => unknown }) & {
            method_2953: () => unknown;
        }
    ).method_2953()
        ? 1
        : 0;
};

// 854 obf: bootstrap.zv._sks._bcb
ClientScriptOpCode._map_quickchat.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (
        field_6479.method_2336() as ({ method_3625: () => unknown } | { method_2953: () => unknown } | { method_2337: () => unknown }) & {
            method_2337: () => unknown;
        }
    ).method_2337()
        ? 1
        : 0;
};

// 854 obf: bootstrap.zv._sjv._bcb
ClientScriptOpCode._map_preload.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    {
        if (var1 !== -1) {
            const var2 = new CoordGrid(var1);
            field_6479.field_2582.method_3430(var2);
        }
    }
};

// 854 obf: bootstrap.zv._sjx._bcb
ClientScriptOpCode._map_loadedpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6479.field_2582.method_3432();
};
{
    ClientScriptOpCode._shader_preload_allow.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_2643[--arg0.field_2644] === 1;
        ShaderManager.method_283(var1);
    };

    ClientScriptOpCode._shader_preload_percent.execute = (arg0: ClientScriptState): void => {
        arg0.field_2643[arg0.field_2644++] = ShaderManager.method_286();
    };

    ClientScriptOpCode._shader_preload_throttle.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_2643[--arg0.field_2644];
        ShaderManager.method_284(var1 * 10);
    };
}

// 854 obf: bootstrap.zv._skm._bcb
ClientScriptOpCode._playermember.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3311: () => unknown }).method_3311() ? 1 : 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._tgq._bcb
ClientScriptOpCode._userdetail_quickchat.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined && (var1 as typeof var1 & { method_2334: () => unknown }).method_2334() && !(var1 as typeof var1 & { method_2335: () => unknown }).method_2335()) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._tgs._bcb
ClientScriptOpCode._userdetail_lobby_membership.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = Math.floor((var1 as typeof var1 & { method_3626: () => number }).method_3626() / 6e4);
        arg0.field_2643[arg0.field_2644++] = Math.floor(
            ((var1 as typeof var1 & { method_3626: () => number }).method_3626() -
                Date.now() -
                (field_6479.method_2311() as { method_3609: () => number }).method_3609()) /
                6e4
        );
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3627: () => unknown }).method_3627() ? 1 : 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._tgu._bcb
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3628: () => number }).method_3628();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._tgw._bcb
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3629: () => number }).method_3629();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._tgy._bcb
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3630: () => number }).method_3630();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._tha._bcb
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    let var2 = '';
    if (var1 !== undefined) {
        const var3 = (var1 as typeof var1 & { method_3631: () => number }).method_3631();
        if (var3 !== -1) {
            var2 = StringTools.method_1004(var3);
        }
    }
    arg0.field_2645[arg0.field_2646++] = var2;
};

// 854 obf: bootstrap.zv._thc._bcb
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3632: () => number }).method_3632();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._thd._bcb
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3633: () => number }).method_3633();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._the._bcb
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3634: () => number }).method_3634();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._thf._bcb
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3635: () => unknown }).method_3635() ? 1 : 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._thg._bcb
ClientScriptOpCode._userdetail_dob.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3247: () => unknown }).method_3247() ? 1 : 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._thi._bcb
ClientScriptOpCode._userdetail_lobby_membersstats.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3636: () => number }).method_3636();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._thk._bcb
ClientScriptOpCode._userdetail_lobby_playage.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3637: () => number }).method_3637();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._thl._bcb
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3461: () => number }).method_3461();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._thm._bcb
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3463: () => number }).method_3463();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._swh._bcb
ClientScriptOpCode._chat_playername_unfiltered.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    let var2: string | undefined = undefined;
    if (var1 !== undefined) {
        var2 = (field_6479.method_2311() as { getDisplayName: () => string | undefined }).getDisplayName();
    }
    if (var2 === undefined) {
        var2 = '';
    }
    arg0.field_2645[arg0.field_2646++] = var2;
};

// 854 obf: bootstrap.zv._skh._bcb
ClientScriptOpCode._runenergy_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6479.field_2329.method_2992()!.method_2955();
};

// 854 obf: bootstrap.zv._ski._bcb
ClientScriptOpCode._runweight_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6479.field_2329.method_2992()!.method_2957();
};

// 854 obf: bootstrap.zv._sko._bcb
ClientScriptOpCode._comlevel_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (field_6479.method_2311() as { method_2315: () => { method_3638: () => number } })
        .method_2315()
        .method_3638();
};

// 854 obf: bootstrap.zv._skq._bcb
ClientScriptOpCode._gender.execute = (arg0: ClientScriptState) => {
    let var1: unknown;

    const var2 = field_6479.method_2311();
    if (var2 !== undefined) {
        const var3 = (var2 as typeof var2 & { method_2315: () => unknown }).method_2315();
        if (var3 !== undefined) {
            const var4 = (var3 as typeof var3 & { method_3098: () => unknown }).method_3098();
            if (var4 !== null) {
                var1 = (var4 as typeof var4 & { method_3479: (arg0: unknown) => unknown }).method_3479(var1);
                arg0.field_2643[arg0.field_2644++] = var1 as number;
                return;
            }
        } else {
            arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_3248: () => number }).method_3248();
            return;
        }
    }
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._skc._bcb
ClientScriptOpCode._staffmodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_2912: () => number }).method_2912();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._skj._bcb
ClientScriptOpCode._playermod.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_3639: () => unknown }).method_3639()) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._skk._bcb
ClientScriptOpCode._playermodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_3639: () => unknown }).method_3639()) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3640: () => number }).method_3640();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};
{
    ClientScriptOpCode._baseidkit.execute = (arg0: ClientScriptState) => {
        arg0.field_2644 -= 2;
        const var1 = arg0.field_2643[arg0.field_2644];
        const var2 = arg0.field_2643[arg0.field_2644 + 1];
        const var3 = field_6479.method_2311();
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { method_2315: () => unknown }).method_2315();
        const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_3098: () => unknown }).method_3098();
        if (var5 === null) {
            return;
        }
        for (let var6 = 0; var6 < IDKType.field_3598.length; var6++) {
            if (IDKType.field_3598[var6] === var1) {
                (var5 as typeof var5 & { method_3641: (arg0: number, arg1: number) => void }).method_3641(var6, var2);
                return;
            }
        }
        for (let var7 = 0; var7 < IDKType.field_3599.length; var7++) {
            if (IDKType.field_3599[var7] === var1) {
                (var5 as typeof var5 & { method_3641: (arg0: number, arg1: number) => void }).method_3641(var7, var2);
                return;
            }
        }
    };
}

// 854 obf: bootstrap.zv._rap._bcb
ClientScriptOpCode._basecolour.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6479.method_2311();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_2315: () => unknown }).method_2315();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_3098: () => unknown }).method_3098();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_3642: (arg0: number, arg1: number) => void }).method_3642(var1, var2);
};

// 854 obf: bootstrap.zv._rar._bcb
ClientScriptOpCode._basematerial.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6479.method_2311();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_2315: () => unknown }).method_2315();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_3098: () => unknown }).method_3098();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_3643: (arg0: number, arg1: number) => void }).method_3643(var1, var2);
};

// 854 obf: bootstrap.zv._rat._bcb
ClientScriptOpCode._setgender.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_2643[--arg0.field_2644];
    var1 = var1 === 1 ? 1 : 0;
    const var2 = field_6479.method_2311();
    if (var2 === undefined) {
        return;
    }
    const var3 = (var2 as typeof var2 & { method_2315: () => unknown }).method_2315();
    const var4 = var3 === undefined ? null : (var3 as typeof var3 & { method_3098: () => unknown }).method_3098();
    if (var4 === null) {
        return;
    }
    (var4 as typeof var4 & { method_3644: (arg0: number) => void }).method_3644(var1);
};

// 854 obf: bootstrap.zv._rau._bcb
ClientScriptOpCode._setobj.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6479.method_2311();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_2315: () => unknown }).method_2315();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_3098: () => unknown }).method_3098();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_3645: (arg0: number, arg1: number) => void }).method_3645(var1, var2);
};

// 854 obf: bootstrap.zv._siy._bcb
ClientScriptOpCode._facing_fine.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = AngleConversion.method_1850(
            (var1 as typeof var1 & { method_2315: () => { method_3646: () => number } }).method_2315().method_3646()
        );
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._sls._bcb
ClientScriptOpCode._get_selfyangle.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6479.method_2311();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = AngleConversion.method_1850(
            (var1 as typeof var1 & { method_2315: () => { method_3646: () => number } }).method_2315().method_3646() >>
                AngleUtils_.field_1843
        );
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._slb._bcb
ClientScriptOpCode._playerdemo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tmj._bcb
ClientScriptOpCode._map_build_complete.execute = (arg0: ClientScriptState) => {
    const var1 = field_6479.sceneManager.method_2308();
    if (var1 !== null) {
        arg0.field_2643[arg0.field_2644++] = var1.method_2198() ? 1 : 0;
        return;
    }
    arg0.field_2643[arg0.field_2644++] = 0;
};
