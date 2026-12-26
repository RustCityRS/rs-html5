import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceManager } from '../../interface/InterfaceManager';
import { MapConstants } from '../../../constants/MapConstants';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { vec3 } from '../../../glMatrix/vec3';
import { InterfaceCore } from './InterfaceCore';

// 783 obf: bootstrap.qa.f
let field_6692: {
    // 783 obf: bootstrap._ckj
    field_1694: typeof InterfaceManager;

    // 783 obf: bootstrap._cjd
    method_1744: () => { method_2798: () => unknown };
    // 783 obf: bootstrap._uvj
    field_2841: {
        getStaticComponent: (arg0: number) => {
            method_288: unknown;
            method_290: unknown;
            method_293: (arg0: typeof ComponentPool) => void;
        };
    };
};
// 783 obf: bootstrap.qa.e
const field_6693 = new Float32Array(3);
// 783 obf: bootstrap.qa.d
const field_6694 = new Float32Array(4);
// 783 obf: bootstrap.qa.c
const method_5154 = InterfaceCore.method_2536;
// 783 obf: bootstrap.qa.g
// 783 obf: bootstrap.qa
export class Entities {
    private constructor() {}

    // 783 obf: bootstrap.qa._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ckj
        field_1694: typeof InterfaceManager;

        // 783 obf: bootstrap._cjd
        method_1744: () => { method_2798: () => unknown };
        // 783 obf: bootstrap._uvj
        field_2841: {
            getStaticComponent: (arg0: number) => {
                method_288: unknown;
                method_290: unknown;
                method_293: (arg0: typeof ComponentPool) => void;
            };
        };
    }): void {
        field_6692 = arg0;
    }
}

// 783 obf: bootstrap.qa.a
const method_5155 = (arg0: ClientScriptState, arg1: { method_1632: () => unknown }, arg2: Float32Array): void => {
    arg2[1] += arg0.field_822[--arg0.field_823];
    (
        ScreenSpace.method_2271 as ((arg0: typeof arg2, arg1: unknown, arg2_2: boolean) => ReturnType<typeof ScreenSpace.method_2271>) &
            typeof ScreenSpace.method_2271
    )(arg2, arg1.method_1632(), true);
    const var1 = field_6692.field_1694.method_3501();
    arg0.field_822[arg0.field_823++] = var1.x + Math.floor(((arg2[0] + 1) * var1.w) / 2);
    arg0.field_822[arg0.field_823++] = var1.y + Math.floor(((arg2[1] + 1) * var1.field_428) / 2);
    arg0.field_822[arg0.field_823++] = Math.floor(arg2[2]);
};

// 783 obf: bootstrap.qa.b
const method_5156 = (
    arg0: ClientScriptState,
    arg1: {
        // 783 obf: bootstrap._frh
        method_1641: () => { method_1953: (arg0: Float32Array) => void };

        // 783 obf: bootstrap._frk
        method_1643: () => boolean;
    }
): void => {
    const var1 = arg1.method_1641();
    let var2 = false;
    field_6694[0] = field_6694[1] = field_6694[2] = field_6694[3] = 0;
    if (var1 !== null) {
        var2 = arg1.method_1643();
        if (var2) {
            var1.method_1953(field_6694);
        }
    }
    arg0.field_822[arg0.field_823++] = var2 ? 1 : 0;
    arg0.field_822[arg0.field_823++] = field_6694[0];
    arg0.field_822[arg0.field_823++] = field_6694[1];
    arg0.field_822[arg0.field_823++] = field_6694[2];
    arg0.field_822[arg0.field_823++] = field_6694[3];
};

// 783 obf: bootstrap.bfl._sgp._bbq
ClientScriptOpCode._get_entity_screen_position.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_1337: () => { method_1432: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_1695.method_1337().method_1432() as unknown[], field_6693);
    (
        method_5155 as ((
            arg0_2: typeof arg0,
            arg1: { method_1337: () => { method_1432: () => unknown } },
            arg2: typeof field_6693
        ) => void) &
            typeof method_5155
    )(arg0, arg0.field_1695, field_6693);
};

// 783 obf: bootstrap.bfl._shc._bbq
ClientScriptOpCode._get_loc_screen_position.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sr
        field_4069: { method_1337: () => { method_1432: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_4069.method_1337().method_1432() as unknown[], field_6693);
    (
        method_5155 as ((
            arg0_2: typeof arg0,
            arg1: { method_1337: () => { method_1432: () => unknown } },
            arg2: typeof field_6693
        ) => void) &
            typeof method_5155
    )(arg0, arg0.field_4069, field_6693);
};

// 783 obf: bootstrap.bfl._shd._bbq
ClientScriptOpCode._get_obj_screen_position.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sy
        field_4071: { method_1337: () => { method_1432: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_4071.method_1337().method_1432() as unknown[], field_6693);
    field_6693[0] += MapConstants.field_1586 / 2;
    field_6693[2] += MapConstants.field_1586 / 2;
    (
        method_5155 as ((
            arg0_2: typeof arg0,
            arg1: { method_1337: () => { method_1432: () => unknown } },
            arg2: typeof field_6693
        ) => void) &
            typeof method_5155
    )(arg0, arg0.field_4071, field_6693);
};

// 783 obf: bootstrap.bfl._sgu._bbq
ClientScriptOpCode._get_entity_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._sn
        field_1695: { method_1663: () => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_1695.method_1663();
};

// 783 obf: bootstrap.bfl._she._bbq
ClientScriptOpCode._get_loc_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._sr
        field_4069: { method_1663: () => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4069.method_1663();
};

// 783 obf: bootstrap.bfl._shg._bbq
ClientScriptOpCode._get_obj_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._sy
        field_4071: { method_1663: () => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4071.method_1663();
};

// 783 obf: bootstrap.bfl._shj._bbq
ClientScriptOpCode._get_entity_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: unknown;
    }
): void => {
    method_5156(
        arg0,
        arg0.field_1695 as {
            // 783 obf: bootstrap._frh
            method_1641: () => { method_1953: (arg0: Float32Array) => void };

            // 783 obf: bootstrap._frk
            method_1643: () => boolean;
        }
    );
};

// 783 obf: bootstrap.bfl._shh._bbq
ClientScriptOpCode._get_loc_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sr
        field_4069: unknown;
    }
): void => {
    method_5156(
        arg0,
        arg0.field_4069 as {
            // 783 obf: bootstrap._frh
            method_1641: () => { method_1953: (arg0: Float32Array) => void };

            // 783 obf: bootstrap._frk
            method_1643: () => boolean;
        }
    );
};

// 783 obf: bootstrap.bfl._shi._bbq
ClientScriptOpCode._get_obj_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sy
        field_4071: unknown;
    }
): void => {
    method_5156(
        arg0,
        arg0.field_4071 as {
            // 783 obf: bootstrap._frh
            method_1641: () => { method_1953: (arg0: Float32Array) => void };

            // 783 obf: bootstrap._frk
            method_1643: () => boolean;
        }
    );
};

// 783 obf: bootstrap.bfl._sha._bbq
ClientScriptOpCode._is_targeted_entity.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_196: () => unknown };
    }
): void => {
    let var1 = 0;
    const var2 = field_6692.method_1744();
    if (var2 !== undefined) {
        var1 = var2.method_2798() === arg0.field_1695.method_196() ? 1 : 0;
    }
    arg0.field_822[arg0.field_823++] = var1;
};

// 783 obf: bootstrap.bfl._sgg._bbq
ClientScriptOpCode._get_entity_say.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2288: () => { method_1151: () => string } };
    }
): void => {
    const var1 = arg0.field_1695.method_2288();
    if (var1 === undefined) {
        arg0.field_824[arg0.field_825++] = '';
    } else {
        arg0.field_824[arg0.field_825++] = var1.method_1151();
    }
};

// 783 obf: bootstrap.bfl._sgh._bbq
ClientScriptOpCode._get_displayname_withextras.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2381: (arg0: boolean) => string };
    }
): void => {
    arg0.field_824[arg0.field_825++] = arg0.field_1695.method_2381(true);
};

// 783 obf: bootstrap.bfl._rbf._bbq
ClientScriptOpCode.field_750.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2433: () => unknown };
        // 783 obf: bootstrap._ud
        field_3043: unknown;
    }
) => {
    const var1 = arg0.field_1695.method_2433();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823];
    const var3 = arg0.field_822[arg0.field_823 + 1];
    const var4 = arg0.field_822[arg0.field_823 + 2];
    (
        method_5154 as ((
            arg0_2: {
                method_2528: () => { method_287: unknown; method_292: unknown; getParentLayerID: unknown; method_291: unknown }[];
                getInterfaceID: () => unknown;
            },
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: unknown,
            arg5: typeof arg0
        ) => void) &
            typeof method_5154
    )(
        var1 as {
            method_2528: () => { method_287: unknown; method_292: unknown; getParentLayerID: unknown; method_291: unknown }[];
            getInterfaceID: () => unknown;
        },
        var2 & 65535,
        var3,
        var4,
        arg0.field_3043,
        arg0
    );
};

// 783 obf: bootstrap.bfl._rbg._bbq
ClientScriptOpCode.field_751.execute = (arg0: ClientScriptState) => {
    const var1 = field_6692.field_2841.getStaticComponent(arg0.field_822[--arg0.field_823]);
    if (var1 === null) {
        arg0.field_823++;
        return true;
    }
    if (var1.method_288 === undefined || var1.method_290 === undefined) {
        return;
    }
    var1.method_293(field_6692.field_1694.method_2522());
};

// 783 obf: bootstrap.bfl._sgi._bbq
ClientScriptOpCode.field_813.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2433: () => unknown };
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
) => {
    const var1 = arg0.field_1695.method_2433();
    if (var1 === null) {
        return true;
    }
    arg0.field_823 -= 2;
    const var2 = arg0.field_822[arg0.field_823];
    const var3 = arg0.field_822[arg0.field_823 + 1];
    let var4: {
        // 783 obf: bootstrap._oeq
        method_3861: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.field_3043) {
        var4 = arg0.field_3044 as {
            // 783 obf: bootstrap._oeq
            method_3861: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var4 = arg0.field_3045 as {
            // 783 obf: bootstrap._oeq
            method_3861: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var5 = var4.method_3861(var1, var2);
    arg0.field_822[arg0.field_823++] = var5 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._sgn._bbq
ClientScriptOpCode.field_814.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2433: () => unknown };
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
) => {
    const var1 = arg0.field_1695.method_2433();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[--arg0.field_823];
    let var3: {
        // 783 obf: bootstrap._oeq
        method_3861: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.field_3043) {
        var3 = arg0.field_3044 as {
            // 783 obf: bootstrap._oeq
            method_3861: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var3 = arg0.field_3045 as {
            // 783 obf: bootstrap._oeq
            method_3861: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var4 = var3.method_3861(var1, var2);
    arg0.field_822[arg0.field_823++] = var4 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rbd._bbq
ClientScriptOpCode.field_749.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2430: (arg0: number) => void };
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg0.field_1695.method_2430(arg0.field_822[--arg0.field_823]);
};

// 783 obf: bootstrap.bfl._sge._bbq
ClientScriptOpCode.field_812.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2434: () => number };
    }
): void => {
    let var1 = arg0.field_1695.method_2434();
    if (var1 === undefined) {
        var1 = -1;
    }
    arg0.field_822[arg0.field_823++] = var1;
};
