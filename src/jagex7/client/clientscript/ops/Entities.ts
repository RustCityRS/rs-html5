import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceManager } from '../../interface/InterfaceManager';
import { MapConstants } from '../../../constants/MapConstants';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { vec3 } from '../../../glMatrix/vec3';
import { InterfaceCore } from './InterfaceCore';

// 789 obf: bootstrap.rr.f
let field_6512: {
    // 789 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;

    // 789 obf: bootstrap._ckb
    method_1784: () => { method_2193: () => unknown };
    // 789 obf: bootstrap._vhw
    field_1708: {
        getStaticComponent: (arg0: number) => {
            method_2638: unknown;
            method_2640: unknown;
            method_2643: (arg0: typeof ComponentPool) => void;
        };
    };
};
// 789 obf: bootstrap.rr.e
const field_6513 = new Float32Array(3);
// 789 obf: bootstrap.rr.d
const field_6514 = new Float32Array(4);
// 789 obf: bootstrap.rr.b
const method_5152 = InterfaceCore.method_3630;
// 789 obf: bootstrap.rr.g
// 789 obf: bootstrap.rr
export class Entities {
    private constructor() {}

    // 789 obf: bootstrap.rr._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;

        // 789 obf: bootstrap._ckb
        method_1784: () => { method_2193: () => unknown };
        // 789 obf: bootstrap._vhw
        field_1708: {
            getStaticComponent: (arg0: number) => {
                method_2638: unknown;
                method_2640: unknown;
                method_2643: (arg0: typeof ComponentPool) => void;
            };
        };
    }): void {
        field_6512 = arg0;
    }
}

// 789 obf: bootstrap.rr.a
const method_5153 = (arg0: ClientScriptState, arg1: { method_1397: () => unknown }, arg2: Float32Array): void => {
    arg2[1] += arg0.field_2153[--arg0.field_2154];
    (
        ScreenSpace.method_1835 as ((arg0: typeof arg2, arg1: unknown, arg2_2: boolean) => ReturnType<typeof ScreenSpace.method_1835>) &
            typeof ScreenSpace.method_1835
    )(arg2, arg1.method_1397(), true);
    const var1 = field_6512.interfaceManager.method_3409();
    arg0.field_2153[arg0.field_2154++] = var1.x + Math.floor(((arg2[0] + 1) * var1.w) / 2);
    arg0.field_2153[arg0.field_2154++] = var1.y + Math.floor(((arg2[1] + 1) * var1.field_218) / 2);
    arg0.field_2153[arg0.field_2154++] = Math.floor(arg2[2]);
};

// 789 obf: bootstrap.rr.c
const method_5154 = (
    arg0: ClientScriptState,
    arg1: {
        // 789 obf: bootstrap._ftw
        method_1407: () => { method_1684: (arg0: Float32Array) => void };

        // 789 obf: bootstrap._ftz
        method_1409: () => boolean;
    }
): void => {
    const var1 = arg1.method_1407();
    let var2 = false;
    field_6514[0] = field_6514[1] = field_6514[2] = field_6514[3] = 0;
    if (var1 !== null) {
        var2 = arg1.method_1409();
        if (var2) {
            var1.method_1684(field_6514);
        }
    }
    arg0.field_2153[arg0.field_2154++] = var2 ? 1 : 0;
    arg0.field_2153[arg0.field_2154++] = field_6514[0];
    arg0.field_2153[arg0.field_2154++] = field_6514[1];
    arg0.field_2153[arg0.field_2154++] = field_6514[2];
    arg0.field_2153[arg0.field_2154++] = field_6514[3];
};

// 789 obf: bootstrap.ww._spx._bbn
ClientScriptOpCode._get_entity_screen_position.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_1266: () => { method_1435: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_3814.method_1266().method_1435() as unknown[], field_6513);
    (
        method_5153 as ((
            arg0_2: typeof arg0,
            arg1: { method_1266: () => { method_1435: () => unknown } },
            arg2: typeof field_6513
        ) => void) &
            typeof method_5153
    )(arg0, arg0.field_3814, field_6513);
};

// 789 obf: bootstrap.ww._sql._bbn
ClientScriptOpCode._get_loc_screen_position.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sn
        field_4119: { method_1266: () => { method_1435: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_4119.method_1266().method_1435() as unknown[], field_6513);
    (
        method_5153 as ((
            arg0_2: typeof arg0,
            arg1: { method_1266: () => { method_1435: () => unknown } },
            arg2: typeof field_6513
        ) => void) &
            typeof method_5153
    )(arg0, arg0.field_4119, field_6513);
};

// 789 obf: bootstrap.ww._sqn._bbn
ClientScriptOpCode._get_obj_screen_position.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sr
        field_4121: { method_1266: () => { method_1435: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_4121.method_1266().method_1435() as unknown[], field_6513);
    field_6513[0] += MapConstants.field_101 / 2;
    field_6513[2] += MapConstants.field_101 / 2;
    (
        method_5153 as ((
            arg0_2: typeof arg0,
            arg1: { method_1266: () => { method_1435: () => unknown } },
            arg2: typeof field_6513
        ) => void) &
            typeof method_5153
    )(arg0, arg0.field_4121, field_6513);
};

// 789 obf: bootstrap.ww._sqb._bbn
ClientScriptOpCode._get_entity_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._sk
        field_3814: { method_1429: () => number };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.field_3814.method_1429();
};

// 789 obf: bootstrap.ww._sqp._bbn
ClientScriptOpCode._get_loc_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._sn
        field_4119: { method_1429: () => number };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.field_4119.method_1429();
};

// 789 obf: bootstrap.ww._sqr._bbn
ClientScriptOpCode._get_obj_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._sr
        field_4121: { method_1429: () => number };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.field_4121.method_1429();
};

// 789 obf: bootstrap.ww._squ._bbn
ClientScriptOpCode._get_entity_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: unknown;
    }
): void => {
    method_5154(
        arg0,
        arg0.field_3814 as {
            // 789 obf: bootstrap._ftw
            method_1407: () => { method_1684: (arg0: Float32Array) => void };

            // 789 obf: bootstrap._ftz
            method_1409: () => boolean;
        }
    );
};

// 789 obf: bootstrap.ww._sqs._bbn
ClientScriptOpCode._get_loc_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sn
        field_4119: unknown;
    }
): void => {
    method_5154(
        arg0,
        arg0.field_4119 as {
            // 789 obf: bootstrap._ftw
            method_1407: () => { method_1684: (arg0: Float32Array) => void };

            // 789 obf: bootstrap._ftz
            method_1409: () => boolean;
        }
    );
};

// 789 obf: bootstrap.ww._sqt._bbn
ClientScriptOpCode._get_obj_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sr
        field_4121: unknown;
    }
): void => {
    method_5154(
        arg0,
        arg0.field_4121 as {
            // 789 obf: bootstrap._ftw
            method_1407: () => { method_1684: (arg0: Float32Array) => void };

            // 789 obf: bootstrap._ftz
            method_1409: () => boolean;
        }
    );
};

// 789 obf: bootstrap.ww._sqi._bbn
ClientScriptOpCode._is_targeted_entity.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_1713: () => unknown };
    }
): void => {
    let var1 = 0;
    const var2 = field_6512.method_1784();
    if (var2 !== undefined) {
        var1 = var2.method_2193() === arg0.field_3814.method_1713() ? 1 : 0;
    }
    arg0.field_2153[arg0.field_2154++] = var1;
};

// 789 obf: bootstrap.ww._spo._bbn
ClientScriptOpCode._get_entity_say.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_1736: () => { method_931: () => string } };
    }
): void => {
    const var1 = arg0.field_3814.method_1736();
    if (var1 === undefined) {
        arg0.field_2155[arg0.field_2156++] = '';
    } else {
        arg0.field_2155[arg0.field_2156++] = var1.method_931();
    }
};

// 789 obf: bootstrap.ww._spp._bbn
ClientScriptOpCode._get_displayname_withextras.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_1720: (arg0: boolean) => string };
    }
): void => {
    arg0.field_2155[arg0.field_2156++] = arg0.field_3814.method_1720(true);
};

// 789 obf: bootstrap.ww._rjd._bbn
ClientScriptOpCode.field_2091.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_1779: () => unknown };
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
    }
) => {
    const var1 = arg0.field_3814.method_1779();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154];
    const var3 = arg0.field_2153[arg0.field_2154 + 1];
    const var4 = arg0.field_2153[arg0.field_2154 + 2];
    (
        method_5152 as ((
            arg0_2: {
                method_3111: () => { method_2637: unknown; method_2642: unknown; getParentLayerID: unknown; method_2641: unknown }[];
                getInterfaceID: () => unknown;
            },
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: unknown,
            arg5: typeof arg0
        ) => void) &
            typeof method_5152
    )(
        var1 as {
            method_3111: () => { method_2637: unknown; method_2642: unknown; getParentLayerID: unknown; method_2641: unknown }[];
            getInterfaceID: () => unknown;
        },
        var2 & 65535,
        var3,
        var4,
        arg0.dotCommand,
        arg0
    );
};

// 789 obf: bootstrap.ww._rje._bbn
ClientScriptOpCode.field_2092.execute = (arg0: ClientScriptState) => {
    const var1 = field_6512.field_1708.getStaticComponent(arg0.field_2153[--arg0.field_2154]);
    if (var1 === null) {
        arg0.field_2154++;
        return true;
    }
    if (var1.method_2638 === undefined || var1.method_2640 === undefined) {
        return;
    }
    var1.method_2643(field_6512.interfaceManager.method_3502());
};

// 789 obf: bootstrap.ww._spq._bbn
ClientScriptOpCode.field_2143.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_1779: () => unknown };
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_3814.method_1779();
    if (var1 === null) {
        return true;
    }
    arg0.field_2154 -= 2;
    const var2 = arg0.field_2153[arg0.field_2154];
    const var3 = arg0.field_2153[arg0.field_2154 + 1];
    let var4: {
        // 789 obf: bootstrap._old
        method_3117: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.dotCommand) {
        var4 = arg0.dotActiveComponent as {
            // 789 obf: bootstrap._old
            method_3117: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var4 = arg0.activeComponent as {
            // 789 obf: bootstrap._old
            method_3117: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var5 = var4.method_3117(var1, var2);
    arg0.field_2153[arg0.field_2154++] = var5 ? 1 : 0;
};

// 789 obf: bootstrap.ww._spv._bbn
ClientScriptOpCode.field_2144.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_1779: () => unknown };
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_3814.method_1779();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[--arg0.field_2154];
    let var3: {
        // 789 obf: bootstrap._old
        method_3117: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.dotCommand) {
        var3 = arg0.dotActiveComponent as {
            // 789 obf: bootstrap._old
            method_3117: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var3 = arg0.activeComponent as {
            // 789 obf: bootstrap._old
            method_3117: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var4 = var3.method_3117(var1, var2);
    arg0.field_2153[arg0.field_2154++] = var4 ? 1 : 0;
};

// 789 obf: bootstrap.ww._rjc._bbn
ClientScriptOpCode.field_2090.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_1776: (arg0: number) => void };
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg0.field_3814.method_1776(arg0.field_2153[--arg0.field_2154]);
};

// 789 obf: bootstrap.ww._spm._bbn
ClientScriptOpCode.field_2142.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_1780: () => number };
    }
): void => {
    let var1 = arg0.field_3814.method_1780();
    if (var1 === undefined) {
        var1 = -1;
    }
    arg0.field_2153[arg0.field_2154++] = var1;
};
