import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { class_10 } from '../../../unidentified/class_10';
import type { GameStateManager } from '../../GameStateManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 783 obf: bootstrap.uz.b
let field_6230: {
    // 783 obf: bootstrap.clientParameters
    clientParameters: {
        field_2271: { value: { id: number } };
        field_3223: { value: string };
        field_3370: { value: unknown };
        field_3217: { value: number };
        field_3216: { value: number };
        field_3361: { value: number };
    };

    // 783 obf: bootstrap._cji
    method_2649: () => { method_2709: () => unknown } | { method_2650: () => unknown } | { method_2707: () => unknown };

    // 783 obf: bootstrap._cjs
    method_2660: () => boolean;
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;

    // 783 obf: bootstrap._cjd
    method_1744: () => unknown;
    // 783 obf: bootstrap._bwm
    field_1693: { method_1921: () => class_10 | null };
    // 783 obf: bootstrap._cjz
    sceneManager: { method_1745: () => { method_3644: () => unknown } };
};
// 783 obf: bootstrap.uz.e
let field_6231: typeof GameStateManager;
// 783 obf: bootstrap.uz.a
let field_6232: {
    // 783 obf: bootstrap._mjp
    method_2175: () => { getWorldID: () => number };
};

// 783 obf: bootstrap.uz.c
// 783 obf: bootstrap.uz
export class ClientStateOps {
    private constructor() {}

    // 783 obf: bootstrap.uz._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap.clientParameters
            clientParameters: {
                field_2271: { value: { id: number } };
                field_3223: { value: string };
                field_3370: { value: unknown };
                field_3217: { value: number };
                field_3216: { value: number };
                field_3361: { value: number };
            };

            // 783 obf: bootstrap._cji
            method_2649: () => { method_2709: () => unknown } | { method_2650: () => unknown } | { method_2707: () => unknown };

            // 783 obf: bootstrap._cjs
            method_2660: () => boolean;
            // 783 obf: bootstrap._cmu
            field_1691: typeof MainLogicManager;

            // 783 obf: bootstrap._cjd
            method_1744: () => unknown;
            // 783 obf: bootstrap._bwm
            field_1693: { method_1921: () => class_10 | null };
            // 783 obf: bootstrap._cjz
            sceneManager: { method_1745: () => { method_3644: () => unknown } };
        },
        arg1: typeof GameStateManager,
        arg2: {
            // 783 obf: bootstrap._mjp
            method_2175: () => { getWorldID: () => number };
        }
    ): void {
        field_6230 = arg0;
        field_6231 = arg1;
        field_6232 = arg2;
    }
}

// 783 obf: bootstrap.bfl._rfv._bbq
ClientScriptOpCode._clientclock.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6231.method_1746();
};

// 783 obf: bootstrap.bfl._ril._bbq
ClientScriptOpCode._map_lang.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6230.clientParameters.field_2271.value.id;
};

// 783 obf: bootstrap.bfl._rhv._bbq
ClientScriptOpCode._map_world.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6232.method_2175().getWorldID();
};

// 783 obf: bootstrap.bfl._rjk._bbq
ClientScriptOpCode._map_isowner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = field_6230.clientParameters.field_3223.value;
    if (var2 !== undefined && var2 === var1) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._riv._bbq
ClientScriptOpCode._frombilling.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6230.clientParameters.field_3370.value ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rwm._bbq
ClientScriptOpCode.field_798.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._ryk._bbq
ClientScriptOpCode.field_805.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6230.clientParameters.field_3217.value;
    arg0.field_822[arg0.field_823++] = field_6230.clientParameters.field_3216.value;
};

// 783 obf: bootstrap.bfl._rht._bbq
ClientScriptOpCode._reboottimer.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = (
        field_6230.method_2649() as ({ method_2709: () => unknown } | { method_2650: () => unknown } | { method_2707: () => unknown }) & {
            method_2709: () => number;
        }
    ).method_2709() as number;
};

// 783 obf: bootstrap.bfl._rln._bbq
ClientScriptOpCode._playercountry.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6230.clientParameters.field_3361.value;
};

// 783 obf: bootstrap.bfl._rhk._bbq
ClientScriptOpCode._map_members.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = (
        field_6230.method_2649() as ({ method_2709: () => unknown } | { method_2650: () => unknown } | { method_2707: () => unknown }) & {
            method_2650: () => unknown;
        }
    ).method_2650()
        ? 1
        : 0;
};

// 783 obf: bootstrap.bfl._rif._bbq
ClientScriptOpCode._map_quickchat.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = (
        field_6230.method_2649() as ({ method_2709: () => unknown } | { method_2650: () => unknown } | { method_2707: () => unknown }) & {
            method_2707: () => unknown;
        }
    ).method_2707()
        ? 1
        : 0;
};

// 783 obf: bootstrap.bfl._rhl._bbq
ClientScriptOpCode.field_761.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 !== -1 && field_6230.method_2660()) {
        const var2 = new CoordGrid(var1);
        field_6230.field_1691.method_3555(var2);
    }
};

// 783 obf: bootstrap.bfl._rhm._bbq
ClientScriptOpCode._map_loadedpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6230.field_1691.method_3399();
};

// 783 obf: bootstrap.bfl._sje._bbq
ClientScriptOpCode.field_816.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823] === 1;
    ShaderManager.method_690(var1);
};

// 783 obf: bootstrap.bfl._sjg._bbq
ClientScriptOpCode.field_817.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = ShaderManager.method_693();
};

// 783 obf: bootstrap.bfl._sji._bbq
ClientScriptOpCode.field_818.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    ShaderManager.method_691(var1 * 10);
};

// 783 obf: bootstrap.bfl._ric._bbq
ClientScriptOpCode._playermember.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2770: () => unknown }).method_2770() ? 1 : 0;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._scy._bbq
ClientScriptOpCode._userdetail_quickchat.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined && (var1 as typeof var1 & { method_2755: () => unknown }).method_2755() && !(var1 as typeof var1 & { method_2760: () => unknown }).method_2760()) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sda._bbq
ClientScriptOpCode._userdetail_lobby_membership.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = Math.floor((var1 as typeof var1 & { method_2774: () => number }).method_2774() / 6e4);
        arg0.field_822[arg0.field_823++] = Math.floor(
            ((var1 as typeof var1 & { method_2774: () => number }).method_2774() -
                Date.now() -
                (field_6230.method_1744() as { method_2796: () => number }).method_2796()) /
                6e4
        );
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2772: () => unknown }).method_2772() ? 1 : 0;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdb._bbq
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2764: () => number }).method_2764();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdc._bbq
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2766: () => number }).method_2766();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sde._bbq
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2787: () => number }).method_2787();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdf._bbq
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    let var2 = '';
    if (var1 !== undefined) {
        const var3 = (var1 as typeof var1 & { method_2790: () => number }).method_2790();
        if (var3 !== -1) {
            var2 = StringTools.method_424(var3);
        }
    }
    arg0.field_824[arg0.field_825++] = var2;
};

// 783 obf: bootstrap.bfl._sdg._bbq
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2768: () => number }).method_2768();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdh._bbq
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2776: () => number }).method_2776();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdj._bbq
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2778: () => number }).method_2778();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdl._bbq
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2758: () => unknown }).method_2758() ? 1 : 0;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdm._bbq
ClientScriptOpCode._userdetail_dob.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_1750: () => unknown }).method_1750() ? 1 : 0;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdo._bbq
ClientScriptOpCode._userdetail_lobby_membersstats.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2793: () => number }).method_2793();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdq._bbq
ClientScriptOpCode._userdetail_lobby_playage.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2791: () => number }).method_2791();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sds._bbq
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2780: () => number }).method_2780();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._sdt._bbq
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2782: () => number }).method_2782();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rsx._bbq
ClientScriptOpCode._chat_playername_unfiltered.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    let var2: string | undefined = undefined;
    if (var1 !== undefined) {
        var2 = (field_6230.method_1744() as { getDisplayName: () => string | undefined }).getDisplayName();
    }
    if (var2 === undefined) {
        var2 = '';
    }
    arg0.field_824[arg0.field_825++] = var2;
};

// 783 obf: bootstrap.bfl._rhw._bbq
ClientScriptOpCode._runenergy_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6230.field_1693.method_1921()!.method_2651();
};

// 783 obf: bootstrap.bfl._rhy._bbq
ClientScriptOpCode._runweight_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6230.field_1693.method_1921()!.method_2653();
};

// 783 obf: bootstrap.bfl._rid._bbq
ClientScriptOpCode._comlevel_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = (field_6230.method_1744() as { method_1748: () => { method_2481: () => number } })
        .method_1748()
        .method_2481();
};

// 783 obf: bootstrap.bfl._rie._bbq
ClientScriptOpCode._gender.execute = (arg0: ClientScriptState) => {
    let var1: unknown;

    const var2 = field_6230.method_1744();
    if (var2 !== undefined) {
        const var3 = (var2 as typeof var2 & { method_1748: () => unknown }).method_1748();
        if (var3 !== undefined) {
            const var4 = (var3 as typeof var3 & { method_2478: () => unknown }).method_2478();
            if (var4 !== null) {
                var1 = (var4 as typeof var4 & { method_2466: (arg0: unknown) => unknown }).method_2466(var1);
                arg0.field_822[arg0.field_823++] = var1 as number;
                return;
            }
        } else {
            arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_1751: () => number }).method_1751();
            return;
        }
    }
    arg0.field_822[arg0.field_823++] = -1;
};

// 783 obf: bootstrap.bfl._rhs._bbq
ClientScriptOpCode._staffmodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2249: () => number }).method_2249();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._ria._bbq
ClientScriptOpCode.field_762.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    let var2 = 0;
    if (var1 !== undefined) {
        var2 = (var1 as typeof var1 & { method_2753: () => number }).method_2753();
    }
    if (var2 >= 5 && var2 <= 9) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rib._bbq
ClientScriptOpCode.field_763.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    let var2 = 0;
    if (var1 !== undefined) {
        var2 = (var1 as typeof var1 & { method_2753: () => number }).method_2753();
    }
    if (var2 >= 5 && var2 <= 9) {
        arg0.field_822[arg0.field_823++] = var2;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._pzb._bbq
ClientScriptOpCode.field_669.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6230.method_1744();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1748: () => unknown }).method_1748();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2478: () => unknown }).method_2478();
    if (var5 === null) {
        return;
    }
    for (let var6 = 0; var6 < IDKType.field_2877.length; var6++) {
        if (IDKType.field_2877[var6] === var1) {
            (var5 as typeof var5 & { method_2463: (arg0: number, arg1: number) => void }).method_2463(var6, var2);
            return;
        }
    }
    for (let var7 = 0; var7 < IDKType.field_2878.length; var7++) {
        if (IDKType.field_2878[var7] === var1) {
            (var5 as typeof var5 & { method_2463: (arg0: number, arg1: number) => void }).method_2463(var7, var2);
            return;
        }
    }
};

// 783 obf: bootstrap.bfl._pzd._bbq
ClientScriptOpCode.field_670.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6230.method_1744();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1748: () => unknown }).method_1748();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2478: () => unknown }).method_2478();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_2464: (arg0: number, arg1: number) => void }).method_2464(var1, var2);
};

// 783 obf: bootstrap.bfl._pze._bbq
ClientScriptOpCode.field_671.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_822[--arg0.field_823];
    var1 = var1 === 1 ? 1 : 0;
    const var2 = field_6230.method_1744();
    if (var2 === null) {
        return;
    }
    const var3 = (var2 as typeof var2 & { method_1748: () => unknown }).method_1748();
    const var4 = var3 === undefined ? null : (var3 as typeof var3 & { method_2478: () => unknown }).method_2478();
    if (var4 === null) {
        return;
    }
    (var4 as typeof var4 & { method_2465: (arg0: number) => void }).method_2465(var1);
};

// 783 obf: bootstrap.bfl._pzf._bbq
ClientScriptOpCode.field_672.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6230.method_1744();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1748: () => unknown }).method_1748();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_2478: () => unknown }).method_2478();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_2467: (arg0: number, arg1: number) => void }).method_2467(var1, var2);
};

// 783 obf: bootstrap.bfl._rgo._bbq
ClientScriptOpCode._facing_fine.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = AngleConversion.method_1328(
            (var1 as typeof var1 & { method_1748: () => { method_2330: () => number } }).method_1748().method_2330()
        );
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rji._bbq
ClientScriptOpCode._get_selfyangle.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6230.method_1744();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = AngleConversion.method_1328(
            (var1 as typeof var1 & { method_1748: () => { method_2330: () => number } }).method_1748().method_2330() >>
                AngleUtils_.field_1421
        );
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rir._bbq
ClientScriptOpCode._playerdemo.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sis._bbq
ClientScriptOpCode._map_build_complete.execute = (arg0: ClientScriptState) => {
    const var1 = field_6230.sceneManager.method_1745();
    if (var1 !== null) {
        arg0.field_822[arg0.field_823++] = var1.method_3644() ? 1 : 0;
        return;
    }
    arg0.field_822[arg0.field_823++] = 0;
};
