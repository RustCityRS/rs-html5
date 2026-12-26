import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceManager } from '../../interface/InterfaceManager';
import { MapConstants } from '../../../constants/MapConstants';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { vec3 } from '../../../glMatrix/vec3';
import { InterfaceCore } from './InterfaceCore';

// 822 obf: bootstrap.bpc.d
let field_6701: {
    // 822 obf: bootstrap._coy
    interfaceManager: typeof InterfaceManager;

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1930: () => unknown };
    // 822 obf: bootstrap._vxe
    field_1655: {
        getStaticComponent: (arg0: number) => {
            method_3055: unknown;
            method_3057: unknown;
            method_3060: (arg0: typeof ComponentPool) => void;
        };
    };
};
// 822 obf: bootstrap.bpc.g
const field_6702 = new Float32Array(3);
// 822 obf: bootstrap.bpc.e
const field_6703 = new Float32Array(4);
// 822 obf: bootstrap.bpc.b
const method_5268 = InterfaceCore.method_3675;
// 822 obf: bootstrap.bpc.h
// 822 obf: bootstrap.bpc
export class Entities {
    private constructor() {}

    // 822 obf: bootstrap.bpc._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._coy
        interfaceManager: typeof InterfaceManager;

        // 822 obf: bootstrap._cke
        method_1809: () => { method_1930: () => unknown };
        // 822 obf: bootstrap._vxe
        field_1655: {
            getStaticComponent: (arg0: number) => {
                method_3055: unknown;
                method_3057: unknown;
                method_3060: (arg0: typeof ComponentPool) => void;
            };
        };
    }): void {
        field_6701 = arg0;
    }
}

// 822 obf: bootstrap.bpc.a
const method_5269 = (arg0: ClientScriptState, arg1: { method_1634: () => unknown }, arg2: Float32Array): void => {
    arg2[1] += arg0.field_2679[--arg0.field_2680];
    (
        ScreenSpace.method_2213 as ((arg0: typeof arg2, arg1: unknown, arg2_2: boolean) => ReturnType<typeof ScreenSpace.method_2213>) &
            typeof ScreenSpace.method_2213
    )(arg2, arg1.method_1634(), true);
    const var1 = field_6701.interfaceManager.method_3086();
    arg0.field_2679[arg0.field_2680++] = var1.x + Math.floor(((arg2[0] + 1) * var1.w) / 2);
    arg0.field_2679[arg0.field_2680++] = var1.y + Math.floor(((arg2[1] + 1) * var1.field_538) / 2);
    arg0.field_2679[arg0.field_2680++] = Math.floor(arg2[2]);
};

// 822 obf: bootstrap.bpc.c
const method_5270 = (
    arg0: ClientScriptState,
    arg1: {
        // 822 obf: bootstrap._fxf
        method_1644: () => { method_1602: (arg0: Float32Array) => void };

        // 822 obf: bootstrap._fxi
        method_1646: () => boolean;
    }
): void => {
    const var1 = arg1.method_1644();
    let var2 = false;
    field_6703[0] = field_6703[1] = field_6703[2] = field_6703[3] = 0;
    if (var1 !== null) {
        var2 = arg1.method_1646();
        if (var2) {
            var1.method_1602(field_6703);
        }
    }
    arg0.field_2679[arg0.field_2680++] = var2 ? 1 : 0;
    arg0.field_2679[arg0.field_2680++] = field_6703[0];
    arg0.field_2679[arg0.field_2680++] = field_6703[1];
    arg0.field_2679[arg0.field_2680++] = field_6703[2];
    arg0.field_2679[arg0.field_2680++] = field_6703[3];
};

// 822 obf: bootstrap.wt._szi._bcg
ClientScriptOpCode._get_entity_screen_position.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_1355: () => { method_1671: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_3723.method_1355().method_1671() as unknown[], field_6702);
    (
        method_5269 as ((
            arg0_2: typeof arg0,
            arg1: { method_1355: () => { method_1671: () => unknown } },
            arg2: typeof field_6702
        ) => void) &
            typeof method_5269
    )(arg0, arg0.field_3723, field_6702);
};

// 822 obf: bootstrap.wt._szv._bcg
ClientScriptOpCode._get_loc_screen_position.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._su
        field_3852: { method_1355: () => { method_1671: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_3852.method_1355().method_1671() as unknown[], field_6702);
    (
        method_5269 as ((
            arg0_2: typeof arg0,
            arg1: { method_1355: () => { method_1671: () => unknown } },
            arg2: typeof field_6702
        ) => void) &
            typeof method_5269
    )(arg0, arg0.field_3852, field_6702);
};

// 822 obf: bootstrap.wt._szw._bcg
ClientScriptOpCode._get_obj_screen_position.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tc
        field_3854: { method_1355: () => { method_1671: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_3854.method_1355().method_1671() as unknown[], field_6702);
    field_6702[0] += MapConstants.field_1133 / 2;
    field_6702[2] += MapConstants.field_1133 / 2;
    (
        method_5269 as ((
            arg0_2: typeof arg0,
            arg1: { method_1355: () => { method_1671: () => unknown } },
            arg2: typeof field_6702
        ) => void) &
            typeof method_5269
    )(arg0, arg0.field_3854, field_6702);
};

// 822 obf: bootstrap.wt._szl._bcg
ClientScriptOpCode._get_entity_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._sm
        field_3723: { method_1665: () => number };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.field_3723.method_1665();
};

// 822 obf: bootstrap.wt._szx._bcg
ClientScriptOpCode._get_loc_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._su
        field_3852: { method_1665: () => number };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.field_3852.method_1665();
};

// 822 obf: bootstrap.wt._szz._bcg
ClientScriptOpCode._get_obj_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tc
        field_3854: { method_1665: () => number };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.field_3854.method_1665();
};

// 822 obf: bootstrap.wt._tae._bcg
ClientScriptOpCode._get_entity_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: unknown;
    }
): void => {
    method_5270(
        arg0,
        arg0.field_3723 as {
            // 822 obf: bootstrap._fxf
            method_1644: () => { method_1602: (arg0: Float32Array) => void };

            // 822 obf: bootstrap._fxi
            method_1646: () => boolean;
        }
    );
};

// 822 obf: bootstrap.wt._taa._bcg
ClientScriptOpCode._get_loc_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._su
        field_3852: unknown;
    }
): void => {
    method_5270(
        arg0,
        arg0.field_3852 as {
            // 822 obf: bootstrap._fxf
            method_1644: () => { method_1602: (arg0: Float32Array) => void };

            // 822 obf: bootstrap._fxi
            method_1646: () => boolean;
        }
    );
};

// 822 obf: bootstrap.wt._tac._bcg
ClientScriptOpCode._get_obj_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tc
        field_3854: unknown;
    }
): void => {
    method_5270(
        arg0,
        arg0.field_3854 as {
            // 822 obf: bootstrap._fxf
            method_1644: () => { method_1602: (arg0: Float32Array) => void };

            // 822 obf: bootstrap._fxi
            method_1646: () => boolean;
        }
    );
};

// 822 obf: bootstrap.wt._szs._bcg
ClientScriptOpCode._is_targeted_entity.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_1738: () => unknown };
    }
): void => {
    let var1 = 0;
    const var2 = field_6701.method_1809();
    if (var2 !== undefined) {
        var1 = var2.method_1930() === arg0.field_3723.method_1738() ? 1 : 0;
    }
    arg0.field_2679[arg0.field_2680++] = var1;
};

// 822 obf: bootstrap.wt._syz._bcg
ClientScriptOpCode._get_entity_say.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_1761: () => { method_790: () => string } };
    }
): void => {
    const var1 = arg0.field_3723.method_1761();
    if (var1 === undefined) {
        arg0.field_2681[arg0.field_2682++] = '';
    } else {
        arg0.field_2681[arg0.field_2682++] = var1.method_790();
    }
};

// 822 obf: bootstrap.wt._sza._bcg
ClientScriptOpCode._get_displayname_withextras.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_1745: (arg0: boolean) => string };
    }
): void => {
    arg0.field_2681[arg0.field_2682++] = arg0.field_3723.method_1745(true);
};

// 822 obf: bootstrap.wt._rtk._bcg
ClientScriptOpCode.field_2627.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_1804: () => unknown };
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
    }
) => {
    const var1 = arg0.field_3723.method_1804();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680];
    const var3 = arg0.field_2679[arg0.field_2680 + 1];
    const var4 = arg0.field_2679[arg0.field_2680 + 2];
    (
        method_5268 as ((
            arg0_2: {
                method_3145: () => { method_3054: unknown; method_3059: unknown; getParentLayerID: unknown; method_3058: unknown }[];
                getInterfaceID: () => unknown;
            },
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: unknown,
            arg5: typeof arg0
        ) => void) &
            typeof method_5268
    )(
        var1 as {
            method_3145: () => { method_3054: unknown; method_3059: unknown; getParentLayerID: unknown; method_3058: unknown }[];
            getInterfaceID: () => unknown;
        },
        var2 & 65535,
        var3,
        var4,
        arg0.dotCommand,
        arg0
    );
};

// 822 obf: bootstrap.wt._rtl._bcg
ClientScriptOpCode.field_2628.execute = (arg0: ClientScriptState) => {
    const var1 = field_6701.field_1655.getStaticComponent(arg0.field_2679[--arg0.field_2680]);
    if (var1 === null) {
        arg0.field_2680++;
        return true;
    }
    if (var1.method_3055 === undefined || var1.method_3057 === undefined) {
        return;
    }
    var1.method_3060(field_6701.interfaceManager.method_3316());
};

// 822 obf: bootstrap.wt._szb._bcg
ClientScriptOpCode.field_2669.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_1804: () => unknown };
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_3723.method_1804();
    if (var1 === null) {
        return true;
    }
    arg0.field_2680 -= 2;
    const var2 = arg0.field_2679[arg0.field_2680];
    const var3 = arg0.field_2679[arg0.field_2680 + 1];
    let var4: {
        // 822 obf: bootstrap._osn
        method_3741: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.dotCommand) {
        var4 = arg0.dotActiveComponent as {
            // 822 obf: bootstrap._osn
            method_3741: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var4 = arg0.activeComponent as {
            // 822 obf: bootstrap._osn
            method_3741: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var5 = var4.method_3741(var1, var2);
    arg0.field_2679[arg0.field_2680++] = var5 ? 1 : 0;
};

// 822 obf: bootstrap.wt._szg._bcg
ClientScriptOpCode.field_2670.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_1804: () => unknown };
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_3723.method_1804();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[--arg0.field_2680];
    let var3: {
        // 822 obf: bootstrap._osn
        method_3741: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.dotCommand) {
        var3 = arg0.dotActiveComponent as {
            // 822 obf: bootstrap._osn
            method_3741: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var3 = arg0.activeComponent as {
            // 822 obf: bootstrap._osn
            method_3741: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var4 = var3.method_3741(var1, var2);
    arg0.field_2679[arg0.field_2680++] = var4 ? 1 : 0;
};

// 822 obf: bootstrap.wt._rtj._bcg
ClientScriptOpCode.field_2626.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_1801: (arg0: number) => void };
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg0.field_3723.method_1801(arg0.field_2679[--arg0.field_2680]);
};

// 822 obf: bootstrap.wt._syx._bcg
ClientScriptOpCode.field_2668.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_1805: () => number };
    }
): void => {
    let var1 = arg0.field_3723.method_1805();
    if (var1 === undefined) {
        var1 = -1;
    }
    arg0.field_2679[arg0.field_2680++] = var1;
};
