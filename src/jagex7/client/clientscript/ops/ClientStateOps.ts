import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { class_122 } from '../../../unidentified/class_122';
import type { GameStateManager } from '../../GameStateManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 822 obf: bootstrap.bee.a
let field_6349: {
    // 822 obf: bootstrap.clientParameters
    clientParameters: {
        field_2564: { value: { id: number } };
        field_2757: { value: string };
        field_2750: { value: unknown };
        field_2753: { value: number };
        field_2752: { value: number };
        field_2741: { value: number };
    };

    // 822 obf: bootstrap._cko
    method_2314: () => { method_2664: () => unknown } | { method_2315: () => unknown } | { method_2662: () => unknown };
    // 822 obf: bootstrap._coc
    field_1653: typeof MainLogicManager;

    // 822 obf: bootstrap._cke
    method_1809: () => unknown;
    // 822 obf: bootstrap._bwx
    field_1612: { method_3030: () => class_122 | null };
    // 822 obf: bootstrap._cla
    sceneManager: { method_1810: () => { method_3527: () => unknown } };
};
// 822 obf: bootstrap.bee.c
let field_6350: typeof GameStateManager;
// 822 obf: bootstrap.bee.b
let field_6351: {
    // 822 obf: bootstrap._mtm
    method_2090: () => { getWorldID: () => number };
};

// 822 obf: bootstrap.bee.d
// 822 obf: bootstrap.bee
export class ClientStateOps {
    private constructor() {}

    // 822 obf: bootstrap.bee._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap.clientParameters
            clientParameters: {
                field_2564: { value: { id: number } };
                field_2757: { value: string };
                field_2750: { value: unknown };
                field_2753: { value: number };
                field_2752: { value: number };
                field_2741: { value: number };
            };

            // 822 obf: bootstrap._cko
            method_2314: () => { method_2664: () => unknown } | { method_2315: () => unknown } | { method_2662: () => unknown };
            // 822 obf: bootstrap._coc
            field_1653: typeof MainLogicManager;

            // 822 obf: bootstrap._cke
            method_1809: () => unknown;
            // 822 obf: bootstrap._bwx
            field_1612: { method_3030: () => class_122 | null };
            // 822 obf: bootstrap._cla
            sceneManager: { method_1810: () => { method_3527: () => unknown } };
        },
        arg1: typeof GameStateManager,
        arg2: {
            // 822 obf: bootstrap._mtm
            method_2090: () => { getWorldID: () => number };
        }
    ): void {
        field_6349 = arg0;
        field_6350 = arg1;
        field_6351 = arg2;
    }
}

// 822 obf: bootstrap.wt._ryc._bcg
ClientScriptOpCode._clientclock.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6350.method_1681();
};

// 822 obf: bootstrap.wt._sas._bcg
ClientScriptOpCode._map_lang.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6349.clientParameters.field_2564.value.id;
};

// 822 obf: bootstrap.wt._rzy._bcg
ClientScriptOpCode._map_world.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6351.method_2090().getWorldID();
};

// 822 obf: bootstrap.wt._sbr._bcg
ClientScriptOpCode._map_isowner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = field_6349.clientParameters.field_2757.value;
    if (var2 !== undefined && var2 === var1) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sba._bcg
ClientScriptOpCode._frombilling.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6349.clientParameters.field_2750.value ? 1 : 0;
};

// 822 obf: bootstrap.wt._spg._bcg
ClientScriptOpCode.field_2657.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._sre._bcg
ClientScriptOpCode.field_2664.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6349.clientParameters.field_2753.value;
    arg0.field_2679[arg0.field_2680++] = field_6349.clientParameters.field_2752.value;
};

// 822 obf: bootstrap.wt._rzx._bcg
ClientScriptOpCode._reboottimer.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (
        field_6349.method_2314() as ({ method_2664: () => unknown } | { method_2315: () => unknown } | { method_2662: () => unknown }) & {
            method_2664: () => number;
        }
    ).method_2664() as number;
};

// 822 obf: bootstrap.wt._sdr._bcg
ClientScriptOpCode._playercountry.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6349.clientParameters.field_2741.value;
};

// 822 obf: bootstrap.wt._rzn._bcg
ClientScriptOpCode._map_members.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (
        field_6349.method_2314() as ({ method_2664: () => unknown } | { method_2315: () => unknown } | { method_2662: () => unknown }) & {
            method_2315: () => unknown;
        }
    ).method_2315()
        ? 1
        : 0;
};

// 822 obf: bootstrap.wt._sak._bcg
ClientScriptOpCode._map_quickchat.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (
        field_6349.method_2314() as ({ method_2664: () => unknown } | { method_2315: () => unknown } | { method_2662: () => unknown }) & {
            method_2662: () => unknown;
        }
    ).method_2662()
        ? 1
        : 0;
};

// 822 obf: bootstrap.wt._rzo._bcg
ClientScriptOpCode._map_preload.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    {
        if (var1 !== -1) {
            const var2 = new CoordGrid(var1);
            field_6349.field_1653.method_3291(var2);
        }
    }
};

// 822 obf: bootstrap.wt._rzq._bcg
ClientScriptOpCode._map_loadedpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6349.field_1653.method_3293();
};
{
    ClientScriptOpCode.field_2671.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_2679[--arg0.field_2680] === 1;
        ShaderManager.method_319(var1);
    };

    ClientScriptOpCode.field_2672.execute = (arg0: ClientScriptState): void => {
        arg0.field_2679[arg0.field_2680++] = ShaderManager.method_322();
    };

    ClientScriptOpCode.field_2673.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_2679[--arg0.field_2680];
        ShaderManager.method_320(var1 * 10);
    };
}

// 822 obf: bootstrap.wt._sag._bcg
ClientScriptOpCode._playermember.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1901: () => unknown }).method_1901() ? 1 : 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._svu._bcg
ClientScriptOpCode._userdetail_quickchat.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1885: () => unknown }).method_1885() && !(var1 as typeof var1 & { method_1891: () => unknown }).method_1891()) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._svw._bcg
ClientScriptOpCode._userdetail_lobby_membership.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = Math.floor((var1 as typeof var1 & { method_1905: () => number }).method_1905() / 6e4);
        arg0.field_2679[arg0.field_2680++] = Math.floor(
            ((var1 as typeof var1 & { method_1905: () => number }).method_1905() -
                Date.now() -
                (field_6349.method_1809() as { method_1928: () => number }).method_1928()) /
                6e4
        );
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1903: () => unknown }).method_1903() ? 1 : 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._svx._bcg
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1895: () => number }).method_1895();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._svy._bcg
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1897: () => number }).method_1897();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._svz._bcg
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1918: () => number }).method_1918();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._swb._bcg
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    let var2 = '';
    if (var1 !== undefined) {
        const var3 = (var1 as typeof var1 & { method_1921: () => number }).method_1921();
        if (var3 !== -1) {
            var2 = StringTools.method_1441(var3);
        }
    }
    arg0.field_2681[arg0.field_2682++] = var2;
};

// 822 obf: bootstrap.wt._swc._bcg
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1899: () => number }).method_1899();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._swe._bcg
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1907: () => number }).method_1907();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._swf._bcg
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1909: () => number }).method_1909();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._swh._bcg
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1889: () => unknown }).method_1889() ? 1 : 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._swj._bcg
ClientScriptOpCode._userdetail_dob.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1887: () => unknown }).method_1887() ? 1 : 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._swk._bcg
ClientScriptOpCode._userdetail_lobby_membersstats.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1924: () => number }).method_1924();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._swl._bcg
ClientScriptOpCode._userdetail_lobby_playage.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1922: () => number }).method_1922();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._swm._bcg
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1911: () => number }).method_1911();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._swn._bcg
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1913: () => number }).method_1913();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._slv._bcg
ClientScriptOpCode._chat_playername_unfiltered.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    let var2: string | undefined = undefined;
    if (var1 !== undefined) {
        var2 = (field_6349.method_1809() as { getDisplayName: () => string | undefined }).getDisplayName();
    }
    if (var2 === undefined) {
        var2 = '';
    }
    arg0.field_2681[arg0.field_2682++] = var2;
};

// 822 obf: bootstrap.wt._saa._bcg
ClientScriptOpCode._runenergy_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6349.field_1612.method_3030()!.method_2317();
};

// 822 obf: bootstrap.wt._sab._bcg
ClientScriptOpCode._runweight_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6349.field_1612.method_3030()!.method_2319();
};

// 822 obf: bootstrap.wt._sah._bcg
ClientScriptOpCode._comlevel_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (field_6349.method_1809() as { method_1608: () => { method_1840: () => number } })
        .method_1608()
        .method_1840();
};

// 822 obf: bootstrap.wt._sai._bcg
ClientScriptOpCode._gender.execute = (arg0: ClientScriptState) => {
    let var1: unknown;

    const var2 = field_6349.method_1809();
    if (var2 !== undefined) {
        const var3 = (var2 as typeof var2 & { method_1608: () => unknown }).method_1608();
        if (var3 !== undefined) {
            const var4 = (var3 as typeof var3 & { method_1837: () => unknown }).method_1837();
            if (var4 !== null) {
                var1 = (var4 as typeof var4 & { method_1577: (arg0: unknown) => unknown }).method_1577(var1);
                arg0.field_2679[arg0.field_2680++] = var1 as number;
                return;
            }
        } else {
            arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_1926: () => number }).method_1926();
            return;
        }
    }
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._rzv._bcg
ClientScriptOpCode._staffmodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1855: () => number }).method_1855();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sad._bcg
ClientScriptOpCode._playermod.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_1884: () => unknown }).method_1884()) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._saf._bcg
ClientScriptOpCode._playermodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_1884: () => unknown }).method_1884()) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_1882: () => number }).method_1882();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};
{
    ClientScriptOpCode.field_2583.execute = (arg0: ClientScriptState) => {
        arg0.field_2680 -= 2;
        const var1 = arg0.field_2679[arg0.field_2680];
        const var2 = arg0.field_2679[arg0.field_2680 + 1];
        const var3 = field_6349.method_1809();
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { method_1608: () => unknown }).method_1608();
        const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1837: () => unknown }).method_1837();
        if (var5 === null) {
            return;
        }
        for (let var6 = 0; var6 < IDKType.field_1083.length; var6++) {
            if (IDKType.field_1083[var6] === var1) {
                (var5 as typeof var5 & { method_1574: (arg0: number, arg1: number) => void }).method_1574(var6, var2);
                return;
            }
        }
        for (let var7 = 0; var7 < IDKType.field_1084.length; var7++) {
            if (IDKType.field_1084[var7] === var1) {
                (var5 as typeof var5 & { method_1574: (arg0: number, arg1: number) => void }).method_1574(var7, var2);
                return;
            }
        }
    };
}

// 822 obf: bootstrap.wt._qre._bcg
ClientScriptOpCode.field_2584.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6349.method_1809();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1608: () => unknown }).method_1608();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1837: () => unknown }).method_1837();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_1575: (arg0: number, arg1: number) => void }).method_1575(var1, var2);
};

// 822 obf: bootstrap.wt._qrg._bcg
ClientScriptOpCode._setgender.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_2679[--arg0.field_2680];
    var1 = var1 === 1 ? 1 : 0;
    const var2 = field_6349.method_1809();
    if (var2 === undefined) {
        return;
    }
    const var3 = (var2 as typeof var2 & { method_1608: () => unknown }).method_1608();
    const var4 = var3 === undefined ? null : (var3 as typeof var3 & { method_1837: () => unknown }).method_1837();
    if (var4 === null) {
        return;
    }
    (var4 as typeof var4 & { method_1576: (arg0: number) => void }).method_1576(var1);
};

// 822 obf: bootstrap.wt._qrh._bcg
ClientScriptOpCode._setobj.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6349.method_1809();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1608: () => unknown }).method_1608();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1837: () => unknown }).method_1837();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_1578: (arg0: number, arg1: number) => void }).method_1578(var1, var2);
};

// 822 obf: bootstrap.wt._ryt._bcg
ClientScriptOpCode._facing_fine.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = AngleConversion.method_1605(
            (var1 as typeof var1 & { method_1608: () => { method_1595: () => number } }).method_1608().method_1595()
        );
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sbq._bcg
ClientScriptOpCode._get_selfyangle.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6349.method_1809();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = AngleConversion.method_1605(
            (var1 as typeof var1 & { method_1608: () => { method_1595: () => number } }).method_1608().method_1595() >>
                AngleUtils_.field_1563
        );
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sax._bcg
ClientScriptOpCode._playerdemo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._tbu._bcg
ClientScriptOpCode._map_build_complete.execute = (arg0: ClientScriptState) => {
    const var1 = field_6349.sceneManager.method_1810();
    if (var1 !== null) {
        arg0.field_2679[arg0.field_2680++] = var1.method_3527() ? 1 : 0;
        return;
    }
    arg0.field_2679[arg0.field_2680++] = 0;
};
