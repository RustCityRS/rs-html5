import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { class_137 } from '../../../unidentified/class_137';
import type { GameStateManager } from '../../GameStateManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 831 obf: bootstrap.bv.a
let field_6923: {
    // 831 obf: bootstrap.clientParameters
    clientParameters: {
        field_2699: { value: { id: number } };
        field_2341: { value: string };
        field_3958: { value: unknown };
        field_3596: { value: number };
        field_3595: { value: number };
        field_3949: { value: number };
    };

    // 831 obf: bootstrap._clh
    method_2711: () => { method_3806: () => unknown } | { method_2712: () => unknown } | { method_3804: () => unknown };
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;

    // 831 obf: bootstrap._clb
    method_1810: () => unknown;
    // 831 obf: bootstrap._bxs
    field_2119: { method_3569: () => class_137 | null };
    // 831 obf: bootstrap._clu
    sceneManager: { method_1811: () => { method_3480: () => unknown } };
};
// 831 obf: bootstrap.bv.e
let field_6924: typeof GameStateManager;
// 831 obf: bootstrap.bv.c
let field_6925: {
    // 831 obf: bootstrap._nag
    method_2076: () => { getWorldID: () => number };
};

// 831 obf: bootstrap.bv.b
// 831 obf: bootstrap.bv
export class ClientStateOps {
    private constructor() {}

    // 831 obf: bootstrap.bv._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap.clientParameters
            clientParameters: {
                field_2699: { value: { id: number } };
                field_2341: { value: string };
                field_3958: { value: unknown };
                field_3596: { value: number };
                field_3595: { value: number };
                field_3949: { value: number };
            };

            // 831 obf: bootstrap._clh
            method_2711: () => { method_3806: () => unknown } | { method_2712: () => unknown } | { method_3804: () => unknown };
            // 831 obf: bootstrap._coy
            field_2255: typeof MainLogicManager;

            // 831 obf: bootstrap._clb
            method_1810: () => unknown;
            // 831 obf: bootstrap._bxs
            field_2119: { method_3569: () => class_137 | null };
            // 831 obf: bootstrap._clu
            sceneManager: { method_1811: () => { method_3480: () => unknown } };
        },
        arg1: typeof GameStateManager,
        arg2: {
            // 831 obf: bootstrap._nag
            method_2076: () => { getWorldID: () => number };
        }
    ): void {
        field_6923 = arg0;
        field_6924 = arg1;
        field_6925 = arg2;
    }
}

// 831 obf: bootstrap.re._sgy._bcq
ClientScriptOpCode._clientclock.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6924.method_1607();
};

// 831 obf: bootstrap.re._sjq._bcq
ClientScriptOpCode._map_lang.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6923.clientParameters.field_2699.value.id;
};

// 831 obf: bootstrap.re._sja._bcq
ClientScriptOpCode._map_world.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6925.method_2076().getWorldID();
};

// 831 obf: bootstrap.re._skm._bcq
ClientScriptOpCode._map_isowner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = field_6923.clientParameters.field_2341.value;
    if (var2 !== undefined && var2 === var1) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._sjx._bcq
ClientScriptOpCode._frombilling.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6923.clientParameters.field_3958.value ? 1 : 0;
};

// 831 obf: bootstrap.re._syw._bcq
ClientScriptOpCode.field_616.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._tap._bcq
ClientScriptOpCode.field_623.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6923.clientParameters.field_3596.value;
    arg0.field_639[arg0.field_640++] = field_6923.clientParameters.field_3595.value;
};

// 831 obf: bootstrap.re._siz._bcq
ClientScriptOpCode._reboottimer.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (
        field_6923.method_2711() as ({ method_3806: () => unknown } | { method_2712: () => unknown } | { method_3804: () => unknown }) & {
            method_3806: () => number;
        }
    ).method_3806() as number;
};

// 831 obf: bootstrap.re._smy._bcq
ClientScriptOpCode._playercountry.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6923.clientParameters.field_3949.value;
};

// 831 obf: bootstrap.re._siq._bcq
ClientScriptOpCode._map_members.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (
        field_6923.method_2711() as ({ method_3806: () => unknown } | { method_2712: () => unknown } | { method_3804: () => unknown }) & {
            method_2712: () => unknown;
        }
    ).method_2712()
        ? 1
        : 0;
};

// 831 obf: bootstrap.re._sjk._bcq
ClientScriptOpCode._map_quickchat.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (
        field_6923.method_2711() as ({ method_3806: () => unknown } | { method_2712: () => unknown } | { method_3804: () => unknown }) & {
            method_3804: () => unknown;
        }
    ).method_3804()
        ? 1
        : 0;
};

// 831 obf: bootstrap.re._sis._bcq
ClientScriptOpCode._map_preload.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    {
        if (var1 !== -1) {
            const var2 = new CoordGrid(var1);
            field_6923.field_2255.method_3075(var2);
        }
    }
};

// 831 obf: bootstrap.re._sit._bcq
ClientScriptOpCode._map_loadedpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6923.field_2255.method_3077();
};
{
    ClientScriptOpCode.field_630.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_639[--arg0.field_640] === 1;
        ShaderManager.method_426(var1);
    };

    ClientScriptOpCode.field_631.execute = (arg0: ClientScriptState): void => {
        arg0.field_639[arg0.field_640++] = ShaderManager.method_429();
    };

    ClientScriptOpCode.field_632.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.field_639[--arg0.field_640];
        ShaderManager.method_427(var1 * 10);
    };
}

// 831 obf: bootstrap.re._sjh._bcq
ClientScriptOpCode._playermember.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_2753: () => unknown }).method_2753() ? 1 : 0;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfg._bcq
ClientScriptOpCode._userdetail_quickchat.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined && (var1 as typeof var1 & { method_3128: () => unknown }).method_3128() && !(var1 as typeof var1 & { method_3134: () => unknown }).method_3134()) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfi._bcq
ClientScriptOpCode._userdetail_lobby_membership.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = Math.floor((var1 as typeof var1 & { method_3147: () => number }).method_3147() / 6e4);
        arg0.field_639[arg0.field_640++] = Math.floor(
            ((var1 as typeof var1 & { method_3147: () => number }).method_3147() -
                Date.now() -
                (field_6923.method_1810() as { method_3169: () => number }).method_3169()) /
                6e4
        );
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3145: () => unknown }).method_3145() ? 1 : 0;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfk._bcq
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3138: () => number }).method_3138();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfm._bcq
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3140: () => number }).method_3140();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfn._bcq
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3160: () => number }).method_3160();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfo._bcq
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    let var2 = '';
    if (var1 !== undefined) {
        const var3 = (var1 as typeof var1 & { method_3163: () => number }).method_3163();
        if (var3 !== -1) {
            var2 = StringTools.method_57(var3);
        }
    }
    arg0.field_641[arg0.field_642++] = var2;
};

// 831 obf: bootstrap.re._tfp._bcq
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3142: () => number }).method_3142();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfq._bcq
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3149: () => number }).method_3149();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfs._bcq
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3151: () => number }).method_3151();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfu._bcq
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3132: () => unknown }).method_3132() ? 1 : 0;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfw._bcq
ClientScriptOpCode._userdetail_dob.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3130: () => unknown }).method_3130() ? 1 : 0;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfx._bcq
ClientScriptOpCode._userdetail_lobby_membersstats.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3166: () => number }).method_3166();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfy._bcq
ClientScriptOpCode._userdetail_lobby_playage.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3164: () => number }).method_3164();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tfz._bcq
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3153: () => number }).method_3153();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tgb._bcq
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3155: () => number }).method_3155();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._svh._bcq
ClientScriptOpCode._chat_playername_unfiltered.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    let var2: string | undefined = undefined;
    if (var1 !== undefined) {
        var2 = (field_6923.method_1810() as { getDisplayName: () => string | undefined }).getDisplayName();
    }
    if (var2 === undefined) {
        var2 = '';
    }
    arg0.field_641[arg0.field_642++] = var2;
};

// 831 obf: bootstrap.re._sjc._bcq
ClientScriptOpCode._runenergy_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6923.field_2119.method_3569()!.method_2719();
};

// 831 obf: bootstrap.re._sjd._bcq
ClientScriptOpCode._runweight_visible.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6923.field_2119.method_3569()!.method_2721();
};

// 831 obf: bootstrap.re._sji._bcq
ClientScriptOpCode._comlevel_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (field_6923.method_1810() as { method_1690: () => { method_1855: () => number } })
        .method_1690()
        .method_1855();
};

// 831 obf: bootstrap.re._sjj._bcq
ClientScriptOpCode._gender.execute = (arg0: ClientScriptState) => {
    let var1: unknown;

    const var2 = field_6923.method_1810();
    if (var2 !== undefined) {
        const var3 = (var2 as typeof var2 & { method_1690: () => unknown }).method_1690();
        if (var3 !== undefined) {
            const var4 = (var3 as typeof var3 & { method_1852: () => unknown }).method_1852();
            if (var4 !== null) {
                var1 = (var4 as typeof var4 & { method_1840: (arg0: unknown) => unknown }).method_1840(var1);
                arg0.field_639[arg0.field_640++] = var1 as number;
                return;
            }
        } else {
            arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_2935: () => number }).method_2935();
            return;
        }
    }
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._siy._bcq
ClientScriptOpCode._staffmodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_1870: () => number }).method_1870();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._sje._bcq
ClientScriptOpCode._playermod.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_3127: () => unknown }).method_3127()) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._sjg._bcq
ClientScriptOpCode._playermodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_3127: () => unknown }).method_3127()) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3125: () => number }).method_3125();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};
{
    ClientScriptOpCode.field_562.execute = (arg0: ClientScriptState) => {
        arg0.field_640 -= 2;
        const var1 = arg0.field_639[arg0.field_640];
        const var2 = arg0.field_639[arg0.field_640 + 1];
        const var3 = field_6923.method_1810();
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { method_1690: () => unknown }).method_1690();
        const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1852: () => unknown }).method_1852();
        if (var5 === null) {
            return;
        }
        for (let var6 = 0; var6 < IDKType.field_2110.length; var6++) {
            if (IDKType.field_2110[var6] === var1) {
                (var5 as typeof var5 & { method_1837: (arg0: number, arg1: number) => void }).method_1837(var6, var2);
                return;
            }
        }
        for (let var7 = 0; var7 < IDKType.field_2111.length; var7++) {
            if (IDKType.field_2111[var7] === var1) {
                (var5 as typeof var5 & { method_1837: (arg0: number, arg1: number) => void }).method_1837(var7, var2);
                return;
            }
        }
    };
}

// 831 obf: bootstrap.re._qyv._bcq
ClientScriptOpCode.field_563.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6923.method_1810();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1690: () => unknown }).method_1690();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1852: () => unknown }).method_1852();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_1838: (arg0: number, arg1: number) => void }).method_1838(var1, var2);
};

// 831 obf: bootstrap.re._qyx._bcq
ClientScriptOpCode._setgender.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_639[--arg0.field_640];
    var1 = var1 === 1 ? 1 : 0;
    const var2 = field_6923.method_1810();
    if (var2 === undefined) {
        return;
    }
    const var3 = (var2 as typeof var2 & { method_1690: () => unknown }).method_1690();
    const var4 = var3 === undefined ? null : (var3 as typeof var3 & { method_1852: () => unknown }).method_1852();
    if (var4 === null) {
        return;
    }
    (var4 as typeof var4 & { method_1839: (arg0: number) => void }).method_1839(var1);
};

// 831 obf: bootstrap.re._qyy._bcq
ClientScriptOpCode._setobj.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6923.method_1810();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { method_1690: () => unknown }).method_1690();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1852: () => unknown }).method_1852();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_1841: (arg0: number, arg1: number) => void }).method_1841(var1, var2);
};

// 831 obf: bootstrap.re._sht._bcq
ClientScriptOpCode._facing_fine.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = AngleConversion.method_1632(
            (var1 as typeof var1 & { method_1690: () => { method_1685: () => number } }).method_1690().method_1685()
        );
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._skk._bcq
ClientScriptOpCode._get_selfyangle.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6923.method_1810();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = AngleConversion.method_1632(
            (var1 as typeof var1 & { method_1690: () => { method_1685: () => number } }).method_1690().method_1685() >>
                AngleUtils_.field_2154
        );
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._sjv._bcq
ClientScriptOpCode._playerdemo.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tld._bcq
ClientScriptOpCode._map_build_complete.execute = (arg0: ClientScriptState) => {
    const var1 = field_6923.sceneManager.method_1811();
    if (var1 !== null) {
        arg0.field_639[arg0.field_640++] = var1.method_3480() ? 1 : 0;
        return;
    }
    arg0.field_639[arg0.field_640++] = 0;
};
