import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { MapConstants } from '../../../constants/MapConstants';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { InterfaceCore } from './InterfaceCore';

// 855 obf: bootstrap.xo.j
let field_6360: {
    // 855 obf: bootstrap._coj
    interfaceManager: { method_3251: () => { x: number; w: number; y: number; field_134: number } };

    // 855 obf: bootstrap._cka
    method_1149: () => unknown;
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => ServerConnection;
    };
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;
};
// 855 obf: bootstrap.xo.h
const field_6361 = new Float32Array(3);
// 855 obf: bootstrap.xo.g
const field_6362 = new Float32Array(4);
// 855 obf: bootstrap.xo.b
const field_6363 = vec3.create();
// 855 obf: bootstrap.xo.a
const field_6364 = new CoordGrid();
// 855 obf: bootstrap.xo.i
const field_6365 = CoordFine();
// 855 obf: bootstrap.xo.d
// 855 obf: bootstrap.xo
export class Entities {
    // 855 obf: bootstrap.xo.m
    static readonly #method_4964 = InterfaceCore.method_3670;

    private constructor() {}

    // 855 obf: bootstrap.xo._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._coj
        interfaceManager: { method_3251: () => { x: number; w: number; y: number; field_134: number } };

        // 855 obf: bootstrap._cka
        method_1149: () => unknown;
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1256: () => ServerConnection;
        };
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;
    }): void {
        field_6360 = arg0;
    }
}

// 855 obf: bootstrap.xo.e
const method_4965 = (arg0: ClientScriptState, arg1: { method_1814: () => unknown }, arg2: Float32Array): void => {
    arg2[1] += arg0.field_2758[--arg0.field_2759];
    (
        ScreenSpace.method_3662 as ((arg0: typeof arg2, arg1: unknown, arg2_2: boolean) => ReturnType<typeof ScreenSpace.method_3662>) &
            typeof ScreenSpace.method_3662
    )(arg2, arg1.method_1814(), true);
    const var1 = field_6360.interfaceManager.method_3251();
    arg0.field_2758[arg0.field_2759++] = var1.x + Math.floor(((arg2[0] + 1) * var1.w) / 2);
    arg0.field_2758[arg0.field_2759++] = var1.y + Math.floor(((arg2[1] + 1) * var1.field_134) / 2);
    arg0.field_2758[arg0.field_2759++] = Math.floor(arg2[2]);
};

// 855 obf: bootstrap.xo.k
const method_4966 = (
    arg0: ClientScriptState,
    arg1: {
        // 855 obf: bootstrap._fvj
        method_1824: () => { method_1800: (arg0: Float32Array) => void };

        // 855 obf: bootstrap._fvm
        method_1826: () => boolean;
    }
): void => {
    const var1 = arg1.method_1824();
    let var2 = false;
    field_6362[0] = field_6362[1] = field_6362[2] = field_6362[3] = 0;
    if (var1 !== null) {
        var2 = arg1.method_1826();
        if (var2) {
            var1.method_1800(field_6362);
        }
    }
    arg0.field_2758[arg0.field_2759++] = var2 ? 1 : 0;
    arg0.field_2758[arg0.field_2759++] = field_6362[0];
    arg0.field_2758[arg0.field_2759++] = field_6362[1];
    arg0.field_2758[arg0.field_2759++] = field_6362[2];
    arg0.field_2758[arg0.field_2759++] = field_6362[3];
};

// 855 obf: bootstrap.cbk._tjc._bbz
ClientScriptOpCode._get_entity_screen_position.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: { method_1336: () => { method_1335: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_3005.method_1336().method_1335(), field_6361);
    (
        method_4965 as ((
            arg0_2: typeof arg0,
            arg1: { method_1336: () => { method_1335: () => unknown } },
            arg2: typeof field_6361
        ) => void) &
            typeof method_4965
    )(arg0, arg0.field_3005, field_6361);
};

// 855 obf: bootstrap.cbk._tjp._bbz
ClientScriptOpCode._get_loc_screen_position.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ta
        field_3006: { method_1336: () => { method_1335: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_3006.method_1336().method_1335(), field_6361);
    (
        method_4965 as ((
            arg0_2: typeof arg0,
            arg1: { method_1336: () => { method_1335: () => unknown } },
            arg2: typeof field_6361
        ) => void) &
            typeof method_4965
    )(arg0, arg0.field_3006, field_6361);
};

// 855 obf: bootstrap.cbk._tjr._bbz
ClientScriptOpCode._get_obj_screen_position.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tg
        field_3008: { method_1336: () => { method_1335: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_3008.method_1336().method_1335(), field_6361);
    field_6361[0] += MapConstants.field_1418 / 2;
    field_6361[2] += MapConstants.field_1418 / 2;
    (
        method_4965 as ((
            arg0_2: typeof arg0,
            arg1: { method_1336: () => { method_1335: () => unknown } },
            arg2: typeof field_6361
        ) => void) &
            typeof method_4965
    )(arg0, arg0.field_3008, field_6361);
};

// 855 obf: bootstrap.cbk._tjh._bbz
ClientScriptOpCode._get_entity_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._sx
        field_3005: { method_1845: () => number };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.field_3005.method_1845();
};

// 855 obf: bootstrap.cbk._tjt._bbz
ClientScriptOpCode._get_loc_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ta
        field_3006: { method_1845: () => number };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.field_3006.method_1845();
};

// 855 obf: bootstrap.cbk._tju._bbz
ClientScriptOpCode._get_obj_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tg
        field_3008: { method_1845: () => number };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.field_3008.method_1845();
};

// 855 obf: bootstrap.cbk._tjz._bbz
ClientScriptOpCode._get_entity_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: unknown;
    }
): void => {
    method_4966(
        arg0,
        arg0.field_3005 as {
            // 855 obf: bootstrap._fvj
            method_1824: () => { method_1800: (arg0: Float32Array) => void };

            // 855 obf: bootstrap._fvm
            method_1826: () => boolean;
        }
    );
};

// 855 obf: bootstrap.cbk._tjw._bbz
ClientScriptOpCode._get_loc_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ta
        field_3006: unknown;
    }
): void => {
    method_4966(
        arg0,
        arg0.field_3006 as {
            // 855 obf: bootstrap._fvj
            method_1824: () => { method_1800: (arg0: Float32Array) => void };

            // 855 obf: bootstrap._fvm
            method_1826: () => boolean;
        }
    );
};

// 855 obf: bootstrap.cbk._tjy._bbz
ClientScriptOpCode._get_obj_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tg
        field_3008: unknown;
    }
): void => {
    method_4966(
        arg0,
        arg0.field_3008 as {
            // 855 obf: bootstrap._fvj
            method_1824: () => { method_1800: (arg0: Float32Array) => void };

            // 855 obf: bootstrap._fvm
            method_1826: () => boolean;
        }
    );
};

// 855 obf: bootstrap.cbk._tjn._bbz
ClientScriptOpCode._is_targeted_entity.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: { method_1293: () => unknown };
    }
): void => {
    let var1 = 0;
    const var2 = field_6360.method_1149();
    if (var2 !== undefined) {
        var1 = (var2 as typeof var2 & { method_3088: () => unknown }).method_3088() === arg0.field_3005.method_1293() ? 1 : 0;
    }
    arg0.field_2758[arg0.field_2759++] = var1;
};

// 855 obf: bootstrap.cbk._tix._bbz
ClientScriptOpCode._get_entity_say.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: { method_3005: () => { method_1144: () => string } };
    }
): void => {
    const var1 = arg0.field_3005.method_3005();
    if (var1 === undefined) {
        arg0.field_2760[arg0.field_2761++] = '';
    } else {
        arg0.field_2760[arg0.field_2761++] = var1.method_1144();
    }
};

// 855 obf: bootstrap.cbk._tiz._bbz
ClientScriptOpCode._get_displayname_withextras.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: { method_1339: (arg0: boolean) => string };
    }
): void => {
    arg0.field_2760[arg0.field_2761++] = arg0.field_3005.method_1339(true);
};

// 855 obf: bootstrap.cbk._tqe._bbz
ClientScriptOpCode._movescripted.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    if (arg0.field_2758[arg0.field_2759 + 1] === -1) {
        throw new Error('902 ');
    }
    const var2 = new CoordGrid(arg0.field_2758[arg0.field_2759 + 1]);
    if (var1 !== MoveSpeed.field_2497 && var1 !== MoveSpeed.field_1360 && var1 !== MoveSpeed.field_2498) {
        throw new Error('903 ' + var1);
    }
    const var3 = field_6360.field_1579.method_1256();
    const var4 = var3.method_1157(ClientProt.field_1523);
    var4.packet.method_179(var1);
    var4.packet.method_683(var2.field_1636);
    var4.packet.method_178(var2.x);
    var3.method_1156(var4);
};
// 855 obf: bootstrap.xo.c
const field_6367 = 0.35;

// 855 obf: bootstrap.cbk._tqc._bbz
ClientScriptOpCode._getgridcoordrelativetocamera.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = var1 > 0;
    var1 = Math.abs(var1);
    const var3 = field_6360.field_2774.method_2394();
    if (var3.method_2308() === undefined) {
        arg0.field_2758[arg0.field_2759++] = -1;
        return;
    }
    if (field_6360.method_1149() !== undefined) {
        const var4 = (field_6360.method_1149() as { method_1150: () => unknown }).method_1150();
        if (var4 !== undefined) {
            (var4 as typeof var4 & { method_2215: (arg0: CoordFine) => void }).method_2215(field_6365);
            if (field_6365.field_1638[0] % MapConstants.field_1418 === 0 && field_6365.field_1638[2] % MapConstants.field_1418 === 0) {
                arg0.field_2758[arg0.field_2759++] = -1;
                return;
            }
            (var4 as typeof var4 & { method_2413: (arg0: CoordGrid) => void }).method_2413(field_6364);
            var3.getViewMatrix(field_6363);
            const var5 = field_6363[0];
            const var6 = field_6363[2];
            let var7 = Math.acos(var5 * Math.sqrt(var5 * var5 + var6 * var6));
            if (var6 < 0) {
                var7 = Math.PI - var7 + Math.PI;
            }
            let var8 = -Math.sin(var7) * var1;
            let var9 = Math.cos(var7) * var1;
            let var10 = Math.round(var8);
            let var11 = Math.round(var9);
            var8 = Math.abs(var8);
            var9 = Math.abs(var9);
            if (var8 > 0 && var9 > 0) {
                const var12 = var8 > var9 ? var9 / var8 : var8 / var9;
                if (var12 > field_6367) {
                    var10 = var10 > 0 ? var1 : -var1;
                    var11 = var11 > 0 ? var1 : -var1;
                } else if (var8 > var9) {
                    var11 = 0;
                } else if (var8 < var9) {
                    var10 = 0;
                }
            }
            if (var2) {
                field_6364.x += var10;
                field_6364.field_1636 += var11;
            } else {
                field_6364.x -= var10;
                field_6364.field_1636 -= var11;
            }
            arg0.field_2758[arg0.field_2759++] = field_6364.pack();
        }
    }
};
