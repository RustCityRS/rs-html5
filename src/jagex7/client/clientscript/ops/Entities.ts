import type { ComponentPool } from '../../interface/ComponentPool';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { InterfaceManager } from '../../interface/InterfaceManager';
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

// 831 obf: bootstrap.bly.k
let field_6058: {
    // 831 obf: bootstrap._cpq
    interfaceManager: typeof InterfaceManager;

    // 831 obf: bootstrap._clb
    method_1810: () => unknown;
    // 831 obf: bootstrap._whd
    field_2257: {
        getStaticComponent: (arg0: number) => {
            method_2335: unknown;
            method_2321: unknown;
            method_2336: (arg0: typeof ComponentPool) => void;
        };
    };
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () => ServerConnection;
    };
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;
};
// 831 obf: bootstrap.bly.i
const field_6059 = new Float32Array(3);
// 831 obf: bootstrap.bly.h
const field_6060 = new Float32Array(4);
// 831 obf: bootstrap.bly.c
const field_6061 = vec3.create();
// 831 obf: bootstrap.bly.a
const field_6062 = new CoordGrid();
// 831 obf: bootstrap.bly.j
const field_6063 = CoordFine();
// 831 obf: bootstrap.bly.b
const method_4798 = InterfaceCore.method_2331;
// 831 obf: bootstrap.bly.e
// 831 obf: bootstrap.bly
export class Entities {
    private constructor() {}

    // 831 obf: bootstrap.bly._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cpq
        interfaceManager: typeof InterfaceManager;

        // 831 obf: bootstrap._clb
        method_1810: () => unknown;
        // 831 obf: bootstrap._whd
        field_2257: {
            getStaticComponent: (arg0: number) => {
                method_2335: unknown;
                method_2321: unknown;
                method_2336: (arg0: typeof ComponentPool) => void;
            };
        };
        // 831 obf: bootstrap._cms
        field_3318: {
            method_2754: () => ServerConnection;
        };
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;
    }): void {
        field_6058 = arg0;
    }
}

// 831 obf: bootstrap.bly.g
const method_4799 = (arg0: ClientScriptState, arg1: { method_1641: () => unknown }, arg2: Float32Array): void => {
    arg2[1] += arg0.field_639[--arg0.field_640];
    (
        ScreenSpace.method_2419 as ((arg0: typeof arg2, arg1: unknown, arg2_2: boolean) => ReturnType<typeof ScreenSpace.method_2419>) &
            typeof ScreenSpace.method_2419
    )(arg2, arg1.method_1641(), true);
    const var1 = field_6058.interfaceManager.method_2807();
    arg0.field_639[arg0.field_640++] = var1.x + Math.floor(((arg2[0] + 1) * var1.w) / 2);
    arg0.field_639[arg0.field_640++] = var1.y + Math.floor(((arg2[1] + 1) * var1.field_1253) / 2);
    arg0.field_639[arg0.field_640++] = Math.floor(arg2[2]);
};

// 831 obf: bootstrap.bly.m
const method_4800 = (
    arg0: ClientScriptState,
    arg1: {
        // 831 obf: bootstrap._fxz
        method_1651: () => { method_1703: (arg0: Float32Array) => void };

        // 831 obf: bootstrap._fyb
        method_1653: () => boolean;
    }
): void => {
    const var1 = arg1.method_1651();
    let var2 = false;
    field_6060[0] = field_6060[1] = field_6060[2] = field_6060[3] = 0;
    if (var1 !== null) {
        var2 = arg1.method_1653();
        if (var2) {
            var1.method_1703(field_6060);
        }
    }
    arg0.field_639[arg0.field_640++] = var2 ? 1 : 0;
    arg0.field_639[arg0.field_640++] = field_6060[0];
    arg0.field_639[arg0.field_640++] = field_6060[1];
    arg0.field_639[arg0.field_640++] = field_6060[2];
    arg0.field_639[arg0.field_640++] = field_6060[3];
};

// 831 obf: bootstrap.re._tix._bcq
ClientScriptOpCode._get_entity_screen_position.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_1290: () => { method_1678: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_3417.method_1290().method_1678(), field_6059);
    (
        method_4799 as ((
            arg0_2: typeof arg0,
            arg1: { method_1290: () => { method_1678: () => unknown } },
            arg2: typeof field_6059
        ) => void) &
            typeof method_4799
    )(arg0, arg0.field_3417, field_6059);
};

// 831 obf: bootstrap.re._tjl._bcq
ClientScriptOpCode._get_loc_screen_position.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._tj
        field_3418: { method_1290: () => { method_1678: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_3418.method_1290().method_1678(), field_6059);
    (
        method_4799 as ((
            arg0_2: typeof arg0,
            arg1: { method_1290: () => { method_1678: () => unknown } },
            arg2: typeof field_6059
        ) => void) &
            typeof method_4799
    )(arg0, arg0.field_3418, field_6059);
};

// 831 obf: bootstrap.re._tjm._bcq
ClientScriptOpCode._get_obj_screen_position.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._tp
        field_3419: { method_1290: () => { method_1678: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_3419.method_1290().method_1678(), field_6059);
    field_6059[0] += MapConstants.field_912 / 2;
    field_6059[2] += MapConstants.field_912 / 2;
    (
        method_4799 as ((
            arg0_2: typeof arg0,
            arg1: { method_1290: () => { method_1678: () => unknown } },
            arg2: typeof field_6059
        ) => void) &
            typeof method_4799
    )(arg0, arg0.field_3419, field_6059);
};

// 831 obf: bootstrap.re._tjb._bcq
ClientScriptOpCode._get_entity_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._th
        field_3417: { method_1672: () => number };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.field_3417.method_1672();
};

// 831 obf: bootstrap.re._tjo._bcq
ClientScriptOpCode._get_loc_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._tj
        field_3418: { method_1672: () => number };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.field_3418.method_1672();
};

// 831 obf: bootstrap.re._tjp._bcq
ClientScriptOpCode._get_obj_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._tp
        field_3419: { method_1672: () => number };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.field_3419.method_1672();
};

// 831 obf: bootstrap.re._tjs._bcq
ClientScriptOpCode._get_entity_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: unknown;
    }
): void => {
    method_4800(
        arg0,
        arg0.field_3417 as {
            // 831 obf: bootstrap._fxz
            method_1651: () => { method_1703: (arg0: Float32Array) => void };

            // 831 obf: bootstrap._fyb
            method_1653: () => boolean;
        }
    );
};

// 831 obf: bootstrap.re._tjq._bcq
ClientScriptOpCode._get_loc_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._tj
        field_3418: unknown;
    }
): void => {
    method_4800(
        arg0,
        arg0.field_3418 as {
            // 831 obf: bootstrap._fxz
            method_1651: () => { method_1703: (arg0: Float32Array) => void };

            // 831 obf: bootstrap._fyb
            method_1653: () => boolean;
        }
    );
};

// 831 obf: bootstrap.re._tjr._bcq
ClientScriptOpCode._get_obj_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._tp
        field_3419: unknown;
    }
): void => {
    method_4800(
        arg0,
        arg0.field_3419 as {
            // 831 obf: bootstrap._fxz
            method_1651: () => { method_1703: (arg0: Float32Array) => void };

            // 831 obf: bootstrap._fyb
            method_1653: () => boolean;
        }
    );
};

// 831 obf: bootstrap.re._tjj._bcq
ClientScriptOpCode._is_targeted_entity.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_1735: () => unknown };
    }
): void => {
    let var1 = 0;
    const var2 = field_6058.method_1810();
    if (var2 !== undefined) {
        var1 = (var2 as typeof var2 & { method_2810: () => unknown }).method_2810() === arg0.field_3417.method_1735() ? 1 : 0;
    }
    arg0.field_639[arg0.field_640++] = var1;
};

// 831 obf: bootstrap.re._tin._bcq
ClientScriptOpCode._get_entity_say.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_1762: () => { method_1409: () => string } };
    }
): void => {
    const var1 = arg0.field_3417.method_1762();
    if (var1 === undefined) {
        arg0.field_641[arg0.field_642++] = '';
    } else {
        arg0.field_641[arg0.field_642++] = var1.method_1409();
    }
};

// 831 obf: bootstrap.re._tip._bcq
ClientScriptOpCode._get_displayname_withextras.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_1746: (arg0: boolean) => string };
    }
): void => {
    arg0.field_641[arg0.field_642++] = arg0.field_3417.method_1746(true);
};

// 831 obf: bootstrap.re._sco._bcq
ClientScriptOpCode.field_594.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_1805: () => unknown };
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
    }
) => {
    const var1 = arg0.field_3417.method_1805();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640];
    const var3 = arg0.field_639[arg0.field_640 + 1];
    const var4 = arg0.field_639[arg0.field_640 + 2];
    (
        method_4798 as ((
            arg0_2: {
                method_2316: () => { method_2317: unknown; method_2318: unknown; getParentLayerID: unknown; method_2319: unknown }[];
                getInterfaceID: () => unknown;
            },
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: unknown,
            arg5: typeof arg0
        ) => void) &
            typeof method_4798
    )(
        var1 as {
            method_2316: () => { method_2317: unknown; method_2318: unknown; getParentLayerID: unknown; method_2319: unknown }[];
            getInterfaceID: () => unknown;
        },
        var2 & 65535,
        var3,
        var4,
        arg0.dotCommand,
        arg0
    );
};

// 831 obf: bootstrap.re._scq._bcq
ClientScriptOpCode.field_595.execute = (arg0: ClientScriptState) => {
    const var1 = field_6058.field_2257.getStaticComponent(arg0.field_639[--arg0.field_640]);
    if (var1 === null) {
        arg0.field_640++;
        return true;
    }
    if (var1.method_2335 === undefined || var1.method_2321 === undefined) {
        return;
    }
    var1.method_2336(field_6058.interfaceManager.method_2311());
};

// 831 obf: bootstrap.re._tir._bcq
ClientScriptOpCode.field_628.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_1805: () => unknown };
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_3417.method_1805();
    if (var1 === null) {
        return true;
    }
    arg0.field_640 -= 2;
    const var2 = arg0.field_639[arg0.field_640];
    const var3 = arg0.field_639[arg0.field_640 + 1];
    let var4: {
        // 831 obf: bootstrap._ozu
        method_2809: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.dotCommand) {
        var4 = arg0.dotActiveComponent as {
            // 831 obf: bootstrap._ozu
            method_2809: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var4 = arg0.activeComponent as {
            // 831 obf: bootstrap._ozu
            method_2809: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var5 = var4.method_2809(var1, var2);
    arg0.field_639[arg0.field_640++] = var5 ? 1 : 0;
};

// 831 obf: bootstrap.re._tiv._bcq
ClientScriptOpCode.field_629.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_1805: () => unknown };
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_3417.method_1805();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[--arg0.field_640];
    let var3: {
        // 831 obf: bootstrap._ozu
        method_2809: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.dotCommand) {
        var3 = arg0.dotActiveComponent as {
            // 831 obf: bootstrap._ozu
            method_2809: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var3 = arg0.activeComponent as {
            // 831 obf: bootstrap._ozu
            method_2809: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var4 = var3.method_2809(var1, var2);
    arg0.field_639[arg0.field_640++] = var4 ? 1 : 0;
};

// 831 obf: bootstrap.re._scn._bcq
ClientScriptOpCode.field_593.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_1802: (arg0: number) => void };
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg0.field_3417.method_1802(arg0.field_639[--arg0.field_640]);
};

// 831 obf: bootstrap.re._tim._bcq
ClientScriptOpCode.field_627.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_1806: () => number };
    }
): void => {
    let var1 = arg0.field_3417.method_1806();
    if (var1 === undefined) {
        var1 = -1;
    }
    arg0.field_639[arg0.field_640++] = var1;
};

// 831 obf: bootstrap.re._tpu._bcq
ClientScriptOpCode.field_637.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    if (arg0.field_639[arg0.field_640 + 1] === -1) {
        throw new Error('111 ');
    }
    const var2 = new CoordGrid(arg0.field_639[arg0.field_640 + 1]);
    if (var1 !== MoveSpeed.field_99 && var1 !== MoveSpeed.field_100 && var1 !== MoveSpeed.field_101) {
        throw new Error('112 ' + var1);
    }
    const var3 = field_6058.field_3318.method_2754();
    const var4 = var3.method_2384(ClientProt.field_3285);
    var4.packet.method_264(var2.x);
    var4.packet.method_256(var1);
    var4.packet.method_212(var2.field_1989);
    var3.method_2385(var4);
};
// 831 obf: bootstrap.bly.d
const field_6065 = 0.35;

// 831 obf: bootstrap.re._tpt._bcq
ClientScriptOpCode._getgridcoordrelativetocamera.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.field_639[--arg0.field_640];
    const var2 = var1 > 0;
    var1 = Math.abs(var1);
    const var3 = field_6058.field_2255.method_2740();
    if (var3.method_2808() === undefined) {
        arg0.field_639[arg0.field_640++] = -1;
        return;
    }
    if (field_6058.method_1810() !== undefined) {
        const var4 = (field_6058.method_1810() as { method_1690: () => unknown }).method_1690();
        if (var4 !== undefined) {
            (var4 as typeof var4 & { method_1784: (arg0: CoordFine) => void }).method_1784(field_6063);
            if (field_6063.field_1920[0] % MapConstants.field_912 === 0 && field_6063.field_1920[2] % MapConstants.field_912 === 0) {
                arg0.field_639[arg0.field_640++] = -1;
                return;
            }
            (var4 as typeof var4 & { method_1782: (arg0: CoordGrid) => void }).method_1782(field_6062);
            var3.getViewMatrix(field_6061);
            const var5 = field_6061[0];
            const var6 = field_6061[2];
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
                if (var12 > field_6065) {
                    var10 = var10 > 0 ? var1 : -var1;
                    var11 = var11 > 0 ? var1 : -var1;
                } else if (var8 > var9) {
                    var11 = 0;
                } else if (var8 < var9) {
                    var10 = 0;
                }
            }
            if (var2) {
                field_6062.x += var10;
                field_6062.field_1989 += var11;
            } else {
                field_6062.x -= var10;
                field_6062.field_1989 -= var11;
            }
            arg0.field_639[arg0.field_640++] = field_6062.pack();
        }
    }
};
