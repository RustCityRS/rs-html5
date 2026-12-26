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

// 854 obf: bootstrap.gv.j
let field_5997: {
    // 854 obf: bootstrap._cpi
    interfaceManager: { method_2752: () => { x: number; w: number; y: number; field_686: number } };

    // 854 obf: bootstrap._ckq
    method_2311: () => unknown;
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => ServerConnection;
    };
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;
};
// 854 obf: bootstrap.gv.i
const field_5998 = new Float32Array(3);
// 854 obf: bootstrap.gv.h
const field_5999 = new Float32Array(4);
// 854 obf: bootstrap.gv.c
const field_6000 = vec3.create();
// 854 obf: bootstrap.gv.a
const field_6001 = new CoordGrid();
// 854 obf: bootstrap.gv.k
const field_6002 = CoordFine();
// 854 obf: bootstrap.gv.e
// 854 obf: bootstrap.gv
export class Entities {
    // 854 obf: bootstrap.gv.b
    static readonly #method_4795 = InterfaceCore.method_2747;

    private constructor() {}

    // 854 obf: bootstrap.gv._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cpi
        interfaceManager: { method_2752: () => { x: number; w: number; y: number; field_686: number } };

        // 854 obf: bootstrap._ckq
        method_2311: () => unknown;
        // 854 obf: bootstrap._cmn
        field_3052: {
            getConnection: () => ServerConnection;
        };
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;
    }): void {
        field_5997 = arg0;
    }
}

// 854 obf: bootstrap.gv.g
const method_4796 = (arg0: ClientScriptState, arg1: { method_1450: () => unknown }, arg2: Float32Array): void => {
    arg2[1] += arg0.field_2643[--arg0.field_2644];
    (
        ScreenSpace.method_2089 as ((arg0: typeof arg2, arg1: unknown, arg2_2: boolean) => ReturnType<typeof ScreenSpace.method_2089>) &
            typeof ScreenSpace.method_2089
    )(arg2, arg1.method_1450(), true);
    const var1 = field_5997.interfaceManager.method_2752();
    arg0.field_2643[arg0.field_2644++] = var1.x + Math.floor(((arg2[0] + 1) * var1.w) / 2);
    arg0.field_2643[arg0.field_2644++] = var1.y + Math.floor(((arg2[1] + 1) * var1.field_686) / 2);
    arg0.field_2643[arg0.field_2644++] = Math.floor(arg2[2]);
};

// 854 obf: bootstrap.gv.m
const method_4797 = (
    arg0: ClientScriptState,
    arg1: {
        // 854 obf: bootstrap._fvh
        method_1460: () => { method_1542: (arg0: Float32Array) => void };

        // 854 obf: bootstrap._fvl
        method_1462: () => boolean;
    }
): void => {
    const var1 = arg1.method_1460();
    let var2 = false;
    field_5999[0] = field_5999[1] = field_5999[2] = field_5999[3] = 0;
    if (var1 !== null) {
        var2 = arg1.method_1462();
        if (var2) {
            var1.method_1542(field_5999);
        }
    }
    arg0.field_2643[arg0.field_2644++] = var2 ? 1 : 0;
    arg0.field_2643[arg0.field_2644++] = field_5999[0];
    arg0.field_2643[arg0.field_2644++] = field_5999[1];
    arg0.field_2643[arg0.field_2644++] = field_5999[2];
    arg0.field_2643[arg0.field_2644++] = field_5999[3];
};

// 854 obf: bootstrap.zv._tkb._bcb
ClientScriptOpCode._get_entity_screen_position.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: { method_1079: () => { method_1488: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_2930.method_1079().method_1488(), field_5998);
    (
        method_4796 as ((
            arg0_2: typeof arg0,
            arg1: { method_1079: () => { method_1488: () => unknown } },
            arg2: typeof field_5998
        ) => void) &
            typeof method_4796
    )(arg0, arg0.field_2930, field_5998);
};

// 854 obf: bootstrap.zv._tkn._bcb
ClientScriptOpCode._get_loc_screen_position.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sz
        field_3307: { method_1079: () => { method_1488: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_3307.method_1079().method_1488(), field_5998);
    (
        method_4796 as ((
            arg0_2: typeof arg0,
            arg1: { method_1079: () => { method_1488: () => unknown } },
            arg2: typeof field_5998
        ) => void) &
            typeof method_4796
    )(arg0, arg0.field_3307, field_5998);
};

// 854 obf: bootstrap.zv._tko._bcb
ClientScriptOpCode._get_obj_screen_position.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._te
        field_3308: { method_1079: () => { method_1488: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_3308.method_1079().method_1488(), field_5998);
    field_5998[0] += MapConstants.field_982 / 2;
    field_5998[2] += MapConstants.field_982 / 2;
    (
        method_4796 as ((
            arg0_2: typeof arg0,
            arg1: { method_1079: () => { method_1488: () => unknown } },
            arg2: typeof field_5998
        ) => void) &
            typeof method_4796
    )(arg0, arg0.field_3308, field_5998);
};

// 854 obf: bootstrap.zv._tkf._bcb
ClientScriptOpCode._get_entity_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._sv
        field_2930: { method_1482: () => number };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.field_2930.method_1482();
};

// 854 obf: bootstrap.zv._tkp._bcb
ClientScriptOpCode._get_loc_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._sz
        field_3307: { method_1482: () => number };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.field_3307.method_1482();
};

// 854 obf: bootstrap.zv._tkr._bcb
ClientScriptOpCode._get_obj_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._te
        field_3308: { method_1482: () => number };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.field_3308.method_1482();
};

// 854 obf: bootstrap.zv._tkv._bcb
ClientScriptOpCode._get_entity_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: unknown;
    }
): void => {
    method_4797(
        arg0,
        arg0.field_2930 as {
            // 854 obf: bootstrap._fvh
            method_1460: () => { method_1542: (arg0: Float32Array) => void };

            // 854 obf: bootstrap._fvl
            method_1462: () => boolean;
        }
    );
};

// 854 obf: bootstrap.zv._tks._bcb
ClientScriptOpCode._get_loc_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sz
        field_3307: unknown;
    }
): void => {
    method_4797(
        arg0,
        arg0.field_3307 as {
            // 854 obf: bootstrap._fvh
            method_1460: () => { method_1542: (arg0: Float32Array) => void };

            // 854 obf: bootstrap._fvl
            method_1462: () => boolean;
        }
    );
};

// 854 obf: bootstrap.zv._tkt._bcb
ClientScriptOpCode._get_obj_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._te
        field_3308: unknown;
    }
): void => {
    method_4797(
        arg0,
        arg0.field_3308 as {
            // 854 obf: bootstrap._fvh
            method_1460: () => { method_1542: (arg0: Float32Array) => void };

            // 854 obf: bootstrap._fvl
            method_1462: () => boolean;
        }
    );
};

// 854 obf: bootstrap.zv._tkl._bcb
ClientScriptOpCode._is_targeted_entity.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: { method_2624: () => unknown };
    }
): void => {
    let var1 = 0;
    const var2 = field_5997.method_2311();
    if (var2 !== undefined) {
        var1 = (var2 as typeof var2 & { method_2753: () => unknown }).method_2753() === arg0.field_2930.method_2624() ? 1 : 0;
    }
    arg0.field_2643[arg0.field_2644++] = var1;
};

// 854 obf: bootstrap.zv._tju._bcb
ClientScriptOpCode._get_entity_say.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: { method_2119: () => { method_1339: () => string } };
    }
): void => {
    const var1 = arg0.field_2930.method_2119();
    if (var1 === undefined) {
        arg0.field_2645[arg0.field_2646++] = '';
    } else {
        arg0.field_2645[arg0.field_2646++] = var1.method_1339();
    }
};

// 854 obf: bootstrap.zv._tjv._bcb
ClientScriptOpCode._get_displayname_withextras.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: { method_2333: (arg0: boolean) => string };
    }
): void => {
    arg0.field_2645[arg0.field_2646++] = arg0.field_2930.method_2333(true);
};

// 854 obf: bootstrap.zv._tqx._bcb
ClientScriptOpCode._movescripted.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    if (arg0.field_2643[arg0.field_2644 + 1] === -1) {
        throw new Error('1111 ');
    }
    const var2 = new CoordGrid(arg0.field_2643[arg0.field_2644 + 1]);
    if (var1 !== MoveSpeed.field_2203 && var1 !== MoveSpeed.field_2204 && var1 !== MoveSpeed.field_2205) {
        throw new Error('1112 ' + var1);
    }
    const var3 = field_5997.field_3052.getConnection();
    const var4 = var3.method_2435(ClientProt.field_3019);
    var4.packet.method_198(var2.field_948);
    var4.packet.method_188(var1);
    var4.packet.method_198(var2.x);
    var3.method_2436(var4);
};
// 854 obf: bootstrap.gv.d
const field_6004 = 0.35;

// 854 obf: bootstrap.zv._tqw._bcb
ClientScriptOpCode._getgridcoordrelativetocamera.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = var1 > 0;
    var1 = Math.abs(var1);
    const var3 = field_5997.field_2582.method_2357();
    if (var3.method_2414() === undefined) {
        arg0.field_2643[arg0.field_2644++] = -1;
        return;
    }
    if (field_5997.method_2311() !== undefined) {
        const var4 = (field_5997.method_2311() as { method_2315: () => unknown }).method_2315();
        if (var4 !== undefined) {
            (var4 as typeof var4 & { method_2402: (arg0: CoordFine) => void }).method_2402(field_6002);
            if (field_6002.field_1468[0] % MapConstants.field_982 === 0 && field_6002.field_1468[2] % MapConstants.field_982 === 0) {
                arg0.field_2643[arg0.field_2644++] = -1;
                return;
            }
            (var4 as typeof var4 & { method_2112: (arg0: CoordGrid) => void }).method_2112(field_6001);
            var3.getViewMatrix(field_6000);
            const var5 = field_6000[0];
            const var6 = field_6000[2];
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
                if (var12 > field_6004) {
                    var10 = var10 > 0 ? var1 : -var1;
                    var11 = var11 > 0 ? var1 : -var1;
                } else if (var8 > var9) {
                    var11 = 0;
                } else if (var8 < var9) {
                    var10 = 0;
                }
            }
            if (var2) {
                field_6001.x += var10;
                field_6001.field_948 += var11;
            } else {
                field_6001.x -= var10;
                field_6001.field_948 -= var11;
            }
            arg0.field_2643[arg0.field_2644++] = field_6001.pack();
        }
    }
};
