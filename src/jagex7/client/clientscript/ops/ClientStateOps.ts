import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { class_160 } from '../../../unidentified/class_160';
import type { GameStateManager } from '../../GameStateManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 789 obf: bootstrap.bcl.c
let field_6392: {
    // 789 obf: bootstrap.clientParameters
    clientParameters: {
        field_2498: { value: { id: number } };
        field_2509: { value: string };
        field_3449: { value: unknown };
        field_2503: { value: number };
        field_2502: { value: number };
        field_3440: { value: number };
    };

    // 789 obf: bootstrap._ckg
    method_2755: () => { method_2201: () => unknown } | { method_2203: () => unknown } | { method_2199: () => unknown };
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;

    // 789 obf: bootstrap._ckb
    method_1784: () => unknown;
    // 789 obf: bootstrap._bxb
    field_1482: { method_2822: () => class_160 | null };
    // 789 obf: bootstrap._ckr
    sceneManager: { method_1785: () => { method_3697: () => unknown } };
};
// 789 obf: bootstrap.bcl.a
let field_6393: typeof GameStateManager;
// 789 obf: bootstrap.bcl.b
let field_6394: {
    // 789 obf: bootstrap._mor
    method_2220: () => { getWorldID: () => number };
};

// 789 obf: bootstrap.bcl.d
// 789 obf: bootstrap.bcl
export class ClientStateOps {
    private constructor() {}

    // 789 obf: bootstrap.bcl._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap.clientParameters
            clientParameters: {
                field_2498: { value: { id: number } };
                field_2509: { value: string };
                field_3449: { value: unknown };
                field_2503: { value: number };
                field_2502: { value: number };
                field_3440: { value: number };
            };

            // 789 obf: bootstrap._ckg
            method_2755: () => { method_2201: () => unknown } | { method_2203: () => unknown } | { method_2199: () => unknown };
            // 789 obf: bootstrap._cnp
            field_1706: typeof MainLogicManager;

            // 789 obf: bootstrap._ckb
            method_1784: () => unknown;
            // 789 obf: bootstrap._bxb
            field_1482: { method_2822: () => class_160 | null };
            // 789 obf: bootstrap._ckr
            sceneManager: { method_1785: () => { method_3697: () => unknown } };
        },
        arg1: typeof GameStateManager,
        arg2: {
            // 789 obf: bootstrap._mor
            method_2220: () => { getWorldID: () => number };
        }
    ): void {
        field_6392 = arg0;
        field_6393 = arg1;
        field_6394 = arg2;
    }
}

// 789 obf: bootstrap.ww._rnq._bbn
ClientScriptOpCode._clientclock.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6393.method_1492();
};

// 789 obf: bootstrap.ww._rqj._bbn
ClientScriptOpCode._map_lang.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6392.clientParameters.field_2498.value.id;
};

// 789 obf: bootstrap.ww._rpq._bbn
ClientScriptOpCode._map_world.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6394.method_2220().getWorldID();
};

// 789 obf: bootstrap.ww._rrh._bbn
ClientScriptOpCode._map_isowner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = field_6392.clientParameters.field_2509.value;
    if (var2 !== undefined && var2 === var1) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rqs._bbn
ClientScriptOpCode._frombilling.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6392.clientParameters.field_3449.value ? 1 : 0;
};

// 789 obf: bootstrap.ww._sft._bbn
ClientScriptOpCode.field_2128.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._shr._bbn
ClientScriptOpCode.field_2135.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6392.clientParameters.field_2503.value;
    arg0.field_2153[arg0.field_2154++] = field_6392.clientParameters.field_2502.value;
};

// 789 obf: bootstrap.ww._rpp._bbn
ClientScriptOpCode._reboottimer.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = (
        field_6392.method_2755() as ({ method_2201: () => unknown } | { method_2203: () => unknown } | { method_2199: () => unknown }) & {
            method_2201: () => number;
        }
    ).method_2201() as number;
};

// 789 obf: bootstrap.ww._rtp._bbn
ClientScriptOpCode._playercountry.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6392.clientParameters.field_3440.value;
};

// 789 obf: bootstrap.ww._rpe._bbn
ClientScriptOpCode._map_members.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = (
        field_6392.method_2755() as ({ method_2201: () => unknown } | { method_2203: () => unknown } | { method_2199: () => unknown }) & {
            method_2203: () => unknown;
        }
    ).method_2203()
        ? 1
        : 0;
};

// 789 obf: bootstrap.ww._rqc._bbn
ClientScriptOpCode._map_quickchat.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = (
        field_6392.method_2755() as ({ method_2201: () => unknown } | { method_2203: () => unknown } | { method_2199: () => unknown }) & {
            method_2199: () => unknown;
        }
    ).method_2199()
        ? 1
        : 0;
};

// 789 obf: bootstrap.ww._rpf._bbn
ClientScriptOpCode.field_2100.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (
        var1 !== -1 &&
        (
            globalThis as typeof globalThis & {
                // 789 obf: bootstrap._kck
                field_96: boolean;
            }
        ).field_96
    ) {
        const var2 = new CoordGrid(var1);
        field_6392.field_1706.method_3051(var2);
    }
};

// 789 obf: bootstrap.ww._rph._bbn
ClientScriptOpCode._map_loadedpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6392.field_1706.method_2829();
};
{
    ClientScriptOpCode.field_2146.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_2153[--arg0.field_2154] === 1;
        ShaderManager.method_502(var1);
    };

    ClientScriptOpCode.field_2147.execute = (arg0: ClientScriptState): void => {
        arg0.field_2153[arg0.field_2154++] = ShaderManager.method_505();
    };

    ClientScriptOpCode.field_2148.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_2153[--arg0.field_2154];
        ShaderManager.method_503(var1 * 10);
    };
}

// 789 obf: bootstrap.ww._rpx._bbn
ClientScriptOpCode._playermember.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2164: () => unknown }).method_2164() ? 1 : 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smf._bbn
ClientScriptOpCode._userdetail_quickchat.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined && (var1 as typeof var1 & { method_2148: () => unknown }).method_2148() && !(var1 as typeof var1 & { method_2154: () => unknown }).method_2154()) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smh._bbn
ClientScriptOpCode._userdetail_lobby_membership.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = Math.floor((var1 as typeof var1 & { method_2168: () => number }).method_2168() / 6e4);
        arg0.field_2153[arg0.field_2154++] = Math.floor(
            ((var1 as typeof var1 & { method_2168: () => number }).method_2168() -
                Date.now() -
                (field_6392.method_1784() as { method_2191: () => number }).method_2191()) /
                6e4
        );
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2166: () => unknown }).method_2166() ? 1 : 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smj._bbn
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2158: () => number }).method_2158();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smk._bbn
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2160: () => number }).method_2160();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smm._bbn
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2181: () => number }).method_2181();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smn._bbn
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    let var2 = '';
    if (var1 !== undefined) {
        const var3 = (var1 as typeof var1 & { method_2184: () => number }).method_2184();
        if (var3 !== -1) {
            var2 = StringTools.method_1150(var3);
        }
    }
    arg0.field_2155[arg0.field_2156++] = var2;
};

// 789 obf: bootstrap.ww._smp._bbn
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2162: () => number }).method_2162();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smr._bbn
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2170: () => number }).method_2170();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smt._bbn
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2172: () => number }).method_2172();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smu._bbn
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2152: () => unknown }).method_2152() ? 1 : 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smv._bbn
ClientScriptOpCode._userdetail_dob.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2150: () => unknown }).method_2150() ? 1 : 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smw._bbn
ClientScriptOpCode._userdetail_lobby_membersstats.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2187: () => number }).method_2187();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smy._bbn
ClientScriptOpCode._userdetail_lobby_playage.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2185: () => number }).method_2185();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._smz._bbn
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2174: () => number }).method_2174();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._sna._bbn
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2176: () => number }).method_2176();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._sbw._bbn
ClientScriptOpCode._chat_playername_unfiltered.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    let var2: string | undefined = undefined;
    if (var1 !== undefined) {
        var2 = (field_6392.method_1784() as { getDisplayName: () => string | undefined }).getDisplayName();
    }
    if (var2 === undefined) {
        var2 = '';
    }
    arg0.field_2155[arg0.field_2156++] = var2;
};

// 789 obf: bootstrap.ww._rpr._bbn
ClientScriptOpCode._runenergy_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6392.field_1482.method_2822()!.method_2762();
};

// 789 obf: bootstrap.ww._rps._bbn
ClientScriptOpCode._runweight_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6392.field_1482.method_2822()!.method_2764();
};

// 789 obf: bootstrap.ww._rpz._bbn
ClientScriptOpCode._comlevel_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = (field_6392.method_1784() as { method_1629: () => { method_1811: () => number } })
        .method_1629()
        .method_1811();
};

// 789 obf: bootstrap.ww._rqa._bbn
ClientScriptOpCode._gender.execute = (arg0: ClientScriptState) => {
    let var1: unknown;

    const var2 = field_6392.method_1784();
    if (var2 !== undefined) {
        const var3 = (var2 as typeof var2 & { method_1629: () => unknown }).method_1629();
        if (var3 !== undefined) {
            const var4 = (var3 as typeof var3 & { method_1808: () => unknown }).method_1808();
            if (var4 !== null) {
                var1 = (var4 as typeof var4 & { method_1556: (arg0: unknown) => unknown }).method_1556(var1);
                arg0.field_2153[arg0.field_2154++] = var1 as number;
                return;
            }
        } else {
            arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_2189: () => number }).method_2189();
            return;
        }
    }
    arg0.field_2153[arg0.field_2154++] = -1;
};

// 789 obf: bootstrap.ww._rpn._bbn
ClientScriptOpCode._staffmodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_1825: () => number }).method_1825();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rpu._bbn
ClientScriptOpCode.field_2101.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    let var2 = 0;
    if (var1 !== undefined) {
        var2 = (var1 as typeof var1 & { method_2146: () => number }).method_2146();
    }
    if (var2 >= 5 && var2 <= 9) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rpw._bbn
ClientScriptOpCode.field_2102.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    let var2 = 0;
    if (var1 !== undefined) {
        var2 = (var1 as typeof var1 & { method_2146: () => number }).method_2146();
    }
    if (var2 >= 5 && var2 <= 9) {
        arg0.field_2153[arg0.field_2154++] = var2;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};
{
    ClientScriptOpCode.field_2018.execute = (arg0: ClientScriptState) => {
        arg0.field_2154 -= 2;
        const var1 = arg0.field_2153[arg0.field_2154];
        const var2 = arg0.field_2153[arg0.field_2154 + 1];
        const var3 = field_6392.method_1784();
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { method_1629: () => unknown }).method_1629();
        const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1808: () => unknown }).method_1808();
        if (var5 === null) {
            return;
        }
        for (let var6 = 0; var6 < IDKType.field_1625.length; var6++) {
            if (IDKType.field_1625[var6] === var1) {
                (var5 as typeof var5 & { method_1553: (arg0: number, arg1: number) => void }).method_1553(var6, var2);
                return;
            }
        }
        for (let var7 = 0; var7 < IDKType.field_1626.length; var7++) {
            if (IDKType.field_1626[var7] === var1) {
                (var5 as typeof var5 & { method_1553: (arg0: number, arg1: number) => void }).method_1553(var7, var2);
                return;
            }
        }
    };
}

// 789 obf: bootstrap.ww._qhp._bbn
ClientScriptOpCode.field_2019.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6392.method_1784();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1629: () => unknown }).method_1629();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1808: () => unknown }).method_1808();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_1554: (arg0: number, arg1: number) => void }).method_1554(var1, var2);
};

// 789 obf: bootstrap.ww._qhr._bbn
ClientScriptOpCode.field_2020.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_2153[--arg0.field_2154];
    var1 = var1 === 1 ? 1 : 0;
    const var2 = field_6392.method_1784();
    if (var2 === null) {
        return;
    }
    const var3 = (var2 as typeof var2 & { method_1629: () => unknown }).method_1629();
    const var4 = var3 === undefined ? null : (var3 as typeof var3 & { method_1808: () => unknown }).method_1808();
    if (var4 === null) {
        return;
    }
    (var4 as typeof var4 & { method_1555: (arg0: number) => void }).method_1555(var1);
};

// 789 obf: bootstrap.ww._qht._bbn
ClientScriptOpCode.field_2021.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6392.method_1784();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1629: () => unknown }).method_1629();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1808: () => unknown }).method_1808();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_1557: (arg0: number, arg1: number) => void }).method_1557(var1, var2);
};

// 789 obf: bootstrap.ww._roj._bbn
ClientScriptOpCode._facing_fine.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = AngleConversion.method_1579(
            (var1 as typeof var1 & { method_1629: () => { method_1624: () => number } }).method_1629().method_1624()
        );
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rrf._bbn
ClientScriptOpCode._get_selfyangle.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6392.method_1784();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = AngleConversion.method_1579(
            (var1 as typeof var1 & { method_1629: () => { method_1624: () => number } }).method_1629().method_1624() >>
                AngleUtils_.field_1588
        );
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rqp._bbn
ClientScriptOpCode._playerdemo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._ssg._bbn
ClientScriptOpCode._map_build_complete.execute = (arg0: ClientScriptState) => {
    const var1 = field_6392.sceneManager.method_1785();
    if (var1 !== null) {
        arg0.field_2153[arg0.field_2154++] = var1.method_3697() ? 1 : 0;
        return;
    }
    arg0.field_2153[arg0.field_2154++] = 0;
};
